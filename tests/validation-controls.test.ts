import {describe, expect, it} from 'vitest';
import {contactSchema} from '../lib/validation';

const valid = {
  locale: 'fr',
  name: 'Client Fictif',
  email: 'client@example.com',
  message: 'Message de test assez long pour passer la validation.',
  privacy: true,
};

// The server path copies name, company and phone verbatim into the plain-text body of the
// notification email. These are single-line fields: control characters (CR/LF, tabs, etc.) have no
// legitimate use there and could add forged lines to that body. The multi-line message keeps newlines.
describe('single-line contact fields reject control characters', () => {
  it.each([
    ['name', {name: 'A\r\nContent-Type: text/html'}],
    ['company', {company: 'ACME\r\nBcc: x@example.org'}],
    ['phone', {phone: '555\n000'}],
    ['name with a tab', {name: 'A\tB'}],
  ])('rejects %s', (_, change) => {
    expect(contactSchema.safeParse({...valid, ...change}).success).toBe(false);
  });

  it('still accepts newlines inside the message', () => {
    expect(contactSchema.safeParse({...valid, message: 'Ligne un.\nLigne deux, assez longue.'}).success).toBe(true);
  });

  it('still accepts an ordinary accented name', () => {
    const parsed = contactSchema.safeParse({...valid, name: 'Évelyne Côté-Léger', company: 'Café & Cie'});
    expect(parsed.success).toBe(true);
  });
});
