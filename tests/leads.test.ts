import {afterEach, describe, expect, it, vi} from 'vitest';
import {handleLead, processLead, quoteRecipient, type LeadDependencies, type Store} from '../lib/leads';
import {contactSchema} from '../lib/validation';

const ip = '203.0.113.42';
const validInquiry = {
  locale: 'en',
  name: 'Test Client',
  email: 'client@example.com',
  company: 'Example Inc.',
  message: 'We would like to connect our Odoo inventory to electronic shelf labels.',
  privacy: true,
  submissionId: 'ad010253-8531-498d-b90b-c463fc3cb46e',
};
const validContact = {
  locale: 'fr',
  name: 'Test Client',
  email: 'client@example.com',
  message: 'Nous voulons former notre équipe à l’IA.',
  privacy: true,
  submissionId: 'a5bbfbd4-cb5f-4ef5-83db-bb95228b406a',
};

function fixtures() {
  const records = new Map<string, {status: string; reference: string}>();
  const store: Store = {
    get: vi.fn(async (key: string) => records.get(key) ?? null),
    set: vi.fn(async (key: string, value: unknown, options: {nx?: boolean; ex: number}) => {
      if (options.nx && records.has(key)) return null;
      records.set(key, value as {status: string; reference: string});
      return 'OK';
    }),
    del: vi.fn(async (key: string) => Number(records.delete(key))),
  };
  const deps: LeadDependencies = {
    store,
    limit: vi.fn(async () => true),
    send: vi.fn(async () => true),
    salt: 'test-only-random-salt',
  };
  return {deps, records, store};
}

afterEach(() => vi.unstubAllEnvs());

describe('inquiry validation', () => {
  it('accepts an inquiry and defaults optional fields', () => {
    const result = contactSchema.parse(validInquiry);
    expect(result.phone).toBe('');
    expect(result.marketingConsent).toBe(false);
  });

  it('defaults to French when no language is given', () => {
    const {locale, ...rest} = validContact;
    void locale;
    expect(contactSchema.parse(rest).locale).toBe('fr');
  });

  it.each([
    ['invalid email', {email: 'not-an-email'}],
    ['missing privacy acknowledgement', {privacy: false}],
    ['short message', {message: 'short'}],
    ['oversized message', {message: 'x'.repeat(3001)}],
    ['unknown language', {locale: 'de'}],
  ])('rejects %s before accessing services', async (_, change) => {
    const {deps} = fixtures();
    const response = await processLead('contact', {...validInquiry, ...change}, ip, deps);
    expect(response.status).toBe(400);
    expect(response.body).toMatchObject({ok: false, code: 'validation'});
    expect(deps.store.get).not.toHaveBeenCalled();
    expect(deps.limit).not.toHaveBeenCalled();
    expect(deps.send).not.toHaveBeenCalled();
  });

  it('accepts a French contact inquiry', async () => {
    expect(contactSchema.safeParse(validContact).success).toBe(true);
    const {deps} = fixtures();
    const response = await processLead('contact', validContact, ip, deps);
    expect(response.status).toBe(200);
    expect(response.body).toMatchObject({ok: true, reference: expect.stringMatching(/^CI-[A-F0-9]+$/)});
    expect(deps.send).toHaveBeenCalledWith(expect.objectContaining({
      replyTo: validContact.email,
      subject: expect.stringContaining('Contact inquiry'),
      text: expect.stringContaining('locale: fr'),
    }), expect.any(String));
  });

  it('rejects an empty contact message', async () => {
    const {deps} = fixtures();
    const response = await processLead('contact', {...validContact, message: ''}, ip, deps);
    expect(response.status).toBe(400);
    expect(response.body.fieldErrors).toHaveProperty('message');
    expect(deps.send).not.toHaveBeenCalled();
  });

  it('rejects honeypot submissions without sending or consuming rate limits', async () => {
    const {deps} = fixtures();
    const response = await processLead('contact', {...validInquiry, website: 'https://spam.example'}, ip, deps);
    expect(response).toMatchObject({status: 400, body: {ok: false, code: 'invalid'}});
    expect(deps.store.get).not.toHaveBeenCalled();
    expect(deps.limit).not.toHaveBeenCalled();
    expect(deps.send).not.toHaveBeenCalled();
  });
});

describe('rate limiting, idempotency, and provider acceptance', () => {
  it('rejects over-limit requests before a lock or mail delivery', async () => {
    const {deps} = fixtures();
    vi.mocked(deps.limit).mockResolvedValue(false);
    const response = await processLead('contact', validInquiry, ip, deps);
    expect(response).toMatchObject({status: 429, body: {ok: false, code: 'rate_limit'}});
    expect(response.body).not.toHaveProperty('reference');
    expect(deps.store.set).not.toHaveBeenCalled();
    expect(deps.send).not.toHaveBeenCalled();
  });

  it('hashes the rate-limit identity and retains no personal inquiry fields in Redis', async () => {
    const {deps, records} = fixtures();
    await processLead('contact', validInquiry, ip, deps);
    const limiterIdentity = vi.mocked(deps.limit).mock.calls[0][0];
    expect(limiterIdentity).toMatch(/^[a-f0-9]{64}$/);
    const stored = JSON.stringify([...records.entries()]);
    for (const value of [ip, validInquiry.name, validInquiry.email, validInquiry.message]) {
      expect(stored).not.toContain(value);
    }
  });

  it('returns the same accepted reference for retries without delivering twice', async () => {
    const {deps} = fixtures();
    const first = await processLead('contact', validInquiry, ip, deps);
    vi.mocked(deps.limit).mockResolvedValue(false);
    const retry = await processLead('contact', validInquiry, ip, deps);
    expect(first.status).toBe(200);
    expect(retry).toEqual(first);
    expect(deps.send).toHaveBeenCalledTimes(1);
    expect(deps.limit).toHaveBeenCalledTimes(1);
  });

  it('blocks a retry while the same submission is awaiting provider acceptance', async () => {
    const {deps} = fixtures();
    let acknowledge!: (accepted: boolean) => void;
    let notifyStarted!: () => void;
    const started = new Promise<void>(resolve => { notifyStarted = resolve; });
    vi.mocked(deps.send).mockImplementation(() => {
      notifyStarted();
      return new Promise<boolean>(resolve => { acknowledge = resolve; });
    });
    const pending = processLead('contact', validInquiry, ip, deps);
    await started;
    const retry = await processLead('contact', validInquiry, ip, deps);
    expect(retry).toMatchObject({status: 409, body: {ok: false, code: 'pending'}});
    expect(retry.body).not.toHaveProperty('reference');
    expect(deps.send).toHaveBeenCalledTimes(1);
    acknowledge(true);
    expect((await pending).status).toBe(200);
  });

  it('uses an atomic lock for simultaneous submissions that both miss the initial cache', async () => {
    const {deps} = fixtures();
    const results = await Promise.all([
      processLead('contact', validInquiry, ip, deps),
      processLead('contact', validInquiry, ip, deps),
    ]);
    expect(results.map(result => result.status).sort()).toEqual([200, 409]);
    expect(deps.send).toHaveBeenCalledTimes(1);
  });

  it('releases a rejected delivery for a retry and never reports a premature reference', async () => {
    const {deps, records} = fixtures();
    vi.mocked(deps.send).mockResolvedValueOnce(false).mockResolvedValueOnce(true);
    const failed = await processLead('contact', validInquiry, ip, deps);
    expect(failed).toMatchObject({status: 502, body: {ok: false, code: 'delivery'}});
    expect(failed.body).not.toHaveProperty('reference');
    expect(records.size).toBe(0);
    const retry = await processLead('contact', validInquiry, ip, deps);
    expect(retry.status).toBe(200);
    expect(deps.send).toHaveBeenCalledTimes(2);
  });

  it('handles a provider exception and allows recovery with the original submission', async () => {
    const {deps, records} = fixtures();
    vi.mocked(deps.send).mockRejectedValueOnce(new Error('Temporary provider outage')).mockResolvedValueOnce(true);
    const failed = await processLead('contact', validInquiry, ip, deps);
    expect(failed).toMatchObject({status: 503, body: {ok: false, code: 'unavailable'}});
    expect(failed.body).not.toHaveProperty('reference');
    expect(records.size).toBe(0);
    expect((await processLead('contact', validInquiry, ip, deps)).status).toBe(200);
  });

  it('preserves the emailed reference when Redis fails after mail acceptance and the client retries', async () => {
    const {deps, store, records} = fixtures();
    const delivered = new Map<string, {subject: string; text: string}>();
    vi.mocked(deps.send).mockImplementation(async (message, key) => {
      // The provider accepts a repeat idempotency key without sending a second email.
      if (!delivered.has(key)) delivered.set(key, message);
      return true;
    });
    const normalSet = store.set;
    let failPersistence = true;
    store.set = vi.fn(async (key, value, options) => {
      if ((value as {status: string}).status === 'sent' && failPersistence) {
        failPersistence = false;
        throw new Error('Redis unavailable after email acceptance');
      }
      return normalSet(key, value, options);
    });
    const failed = await processLead('contact', validInquiry, ip, deps);
    expect(failed).toMatchObject({status: 503, body: {ok: false}});
    expect(failed.body).not.toHaveProperty('reference');
    expect(delivered.size).toBe(1);
    expect(records.size).toBe(0);

    const retry = await processLead('contact', validInquiry, ip, deps);
    expect(retry.status).toBe(200);
    expect(retry.body.reference).toBeTruthy();
    const originalEmail = [...delivered.values()][0];
    expect(originalEmail.subject).toContain(retry.body.reference);
    expect(originalEmail.text).toContain(`Reference: ${retry.body.reference}`);
    expect(delivered.size).toBe(1);
    expect(deps.send).toHaveBeenCalledTimes(2);
    expect(await processLead('contact', validInquiry, ip, deps)).toEqual(retry);
    expect(deps.send).toHaveBeenCalledTimes(2);
  });
});

describe('public lead endpoint safeguards', () => {
  const request = (body: unknown, headers: Record<string, string> = {}) => new Request('https://example.test/api/contact', {
    method: 'POST',
    headers: {'content-type': 'application/json', ...headers},
    body: JSON.stringify(body),
  });

  it('declines server delivery when the site prepares email drafts', async () => {
    vi.stubEnv('INQUIRY_DELIVERY_MODE', 'email');
    for (const body of [validInquiry, validContact]) {
      const response = await handleLead(request(body), 'contact');
      expect(response.status).toBe(409);
      expect(await response.json()).toEqual({ok: false, code: 'email_required'});
    }
  });

  it('fails closed when delivery services are not configured', async () => {
    vi.stubEnv('RESEND_API_KEY', '');
    const response = await handleLead(request(validInquiry), 'contact');
    expect(response.status).toBe(503);
    expect(await response.json()).toEqual({ok: false, code: 'unavailable'});
  });

  it('rejects a cross-origin browser submission', async () => {
    const response = await handleLead(request(validInquiry, {origin: 'https://untrusted.example'}), 'contact');
    expect(response.status).toBe(403);
    expect(await response.json()).toEqual({ok: false, code: 'origin'});
  });

  it.each([
    ['http://localhost:3010', 400, 'validation'],
    ['https://foreign.example', 403, 'origin'],
  ])('validates Origin %s against the public Host behind an internal server address', async (origin, status, code) => {
    const response = await handleLead(new Request('http://0.0.0.0:3010/api/contact', {
      method: 'POST',
      headers: {'content-type': 'application/json', host: 'localhost:3010', 'x-forwarded-proto': 'http', origin},
      body: '{}',
    }), 'contact');
    expect(response.status).toBe(status);
    expect(await response.json()).toMatchObject({ok: false, code});
  });

  it('rejects oversized content regardless of content-length', async () => {
    const response = await handleLead(request({...validInquiry, message: 'x'.repeat(17000)}), 'contact');
    expect(response.status).toBe(413);
    expect(await response.json()).toEqual({ok: false, code: 'size'});
  });

  it('rejects malformed JSON with a controlled response', async () => {
    const response = await handleLead(new Request('https://example.test/api/contact', {
      method: 'POST', headers: {'content-type': 'application/json'}, body: '{broken',
    }), 'contact');
    expect(response.status).toBe(400);
    expect(await response.json()).toEqual({ok: false, code: 'invalid'});
  });

  it('provides field-specific errors for an incomplete no-JavaScript form post', async () => {
    const response = await handleLead(new Request('https://example.test/api/contact', {
      method: 'POST',
      headers: {'content-type': 'application/x-www-form-urlencoded'},
      body: new URLSearchParams({name: validInquiry.name, email: validInquiry.email, locale: 'fr', privacy: 'on'}).toString(),
    }), 'contact');
    const result = await response.json();
    expect(response.status).toBe(400);
    expect(result).toMatchObject({ok: false, code: 'validation'});
    expect(result.fieldErrors).toHaveProperty('message');
  });
});

describe('quote recipient', () => {
  it('uses QUOTE_TO_EMAIL when it is set', () => {
    expect(quoteRecipient({QUOTE_TO_EMAIL: ' sales@example.com '})).toBe('sales@example.com');
  });
  it('falls back to the public contact address', () => {
    expect(quoteRecipient({})).toBe('info@canaimpex.com');
    expect(quoteRecipient({QUOTE_TO_EMAIL: '  '})).toBe('info@canaimpex.com');
  });
});
