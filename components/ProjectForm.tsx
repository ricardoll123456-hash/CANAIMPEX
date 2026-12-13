'use client';
import { useEffect, useId, useRef, useState, useSyncExternalStore, type FormEvent } from 'react';
import styles from './ProjectForm.module.css';

type Locale = 'fr' | 'en';
type Division = 'automobile' | 'digital';
type Props = { locale: Locale; division: Division; recipient: string; vehicle?: string };

// Mail clients may truncate long mailto links: past this length the body is copied by hand.
const MAX_MAILTO_LENGTH = 1800;

const copy = {
  fr: {
    title: 'Décrivez votre projet',
    topic: 'Sujet',
    topics: { automobile: 'Automobile', digital: 'Numérique' },
    name: 'Nom',
    email: 'Courriel',
    message: 'Message',
    required: 'obligatoire',
    hint: {
      automobile:
        'Indiquez le véhicule recherché, l’année, l’état, la quantité et le pays de destination.',
      vehicle: (v: string) =>
        `Précisez vos attentes pour ${v} : année, état, quantité et pays de destination.`,
      digital:
        'Décrivez le processus à automatiser, le tableau de bord ou la formation souhaitée, et vos délais.',
    },
    note: 'Vous pourrez modifier votre message avant l’envoi.',
    prepare: 'Relire ma demande',
    reviewTitle: 'Relisez votre demande',
    reviewNote:
      'Votre demande n’est pas encore envoyée. Ouvrez votre messagerie pour la vérifier et l’envoyer.',
    to: 'Destinataire',
    subjectLabel: 'Objet',
    longNote:
      'Votre message est long. Copiez le texte ci-dessous et collez-le dans le courriel avant l’envoi.',
    text: 'Texte de la demande',
    open: 'Ouvrir ma messagerie',
    copy: 'Copier le texte',
    copied: 'Texte copié',
    copyFailed: 'Copie impossible : le texte est sélectionné, copiez-le manuellement.',
    edit: 'Modifier ma demande',
    subject: { automobile: 'Projet automobile', digital: 'Projet numérique' },
    vehicle: 'Véhicule',
  },
  en: {
    title: 'Describe your project',
    topic: 'Topic',
    topics: { automobile: 'Automotive', digital: 'Digital' },
    name: 'Name',
    email: 'Email',
    message: 'Message',
    required: 'required',
    hint: {
      automobile:
        'Tell us the vehicle you are looking for, year, condition, quantity and destination country.',
      vehicle: (v: string) =>
        `Tell us what you expect for ${v}: year, condition, quantity and destination country.`,
      digital:
        'Describe the process to automate, the dashboard or the training you need, and your timeline.',
    },
    note: 'You can edit your message before sending it.',
    prepare: 'Review my request',
    reviewTitle: 'Review your request',
    reviewNote: 'Your request has not been sent yet. Open your mail app to check and send it.',
    to: 'To',
    subjectLabel: 'Subject',
    longNote: 'Your message is long. Copy the text below and paste it into the email before sending.',
    text: 'Request text',
    open: 'Open my mail app',
    copy: 'Copy text',
    copied: 'Text copied',
    copyFailed: 'Copy failed: the text is selected, please copy it manually.',
    edit: 'Edit my request',
    subject: { automobile: 'Automotive project', digital: 'Digital project' },
    vehicle: 'Vehicle',
  },
} as const;

const subscribe = () => () => {};
const draftKey = 'cana-language-draft';

export function ProjectForm(props: Props) {
  // A native submission before hydration would send the visitor's fields to the server.
  const ready = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  return ready ? <DraftForm {...props} /> : null;
}

function readDraft(locale: Locale) {
  try {
    const data = JSON.parse(sessionStorage.getItem(draftKey) || 'null');
    if (
      data?.language === locale &&
      data.expires > Date.now() &&
      ['automobile', 'digital'].includes(data.topic) &&
      ['name', 'email', 'message'].every((key) => typeof data.fields?.[key] === 'string')
    ) {
      return data as {
        topic: Division;
        fields: { name: string; email: string; message: string };
        review: boolean;
      };
    }
  } catch {
    // Private browsing may restrict storage.
  }
}

function DraftForm({ locale, division, recipient, vehicle }: Props) {
  const t = copy[locale];
  const id = useId();
  const [saved] = useState(() => readDraft(locale));
  const [topic, setTopic] = useState<Division>(saved?.topic ?? division);
  const [fields, setFields] = useState(saved?.fields ?? { name: '', email: '', message: '' });
  const [reviewing, setReviewing] = useState(saved?.review ?? false);

  useEffect(() => {
    try {
      sessionStorage.removeItem(draftKey);
    } catch {
      return;
    }
    function transfer() {
      try {
        sessionStorage.setItem(
          draftKey,
          JSON.stringify({
            language: locale === 'fr' ? 'en' : 'fr',
            topic,
            fields,
            review: reviewing,
            expires: Date.now() + 60000,
          }),
        );
      } catch {
        // The language link remains usable when storage is unavailable.
      }
    }
    window.addEventListener('cana-language-change', transfer);
    return () => window.removeEventListener('cana-language-change', transfer);
  }, [locale, fields, topic, reviewing]);
  const [copyState, setCopyState] = useState<'' | 'copied' | 'failed'>('');
  const reviewHeading = useRef<HTMLHeadingElement>(null);
  const messageField = useRef<HTMLTextAreaElement>(null);
  const draftField = useRef<HTMLTextAreaElement>(null);
  const returning = useRef(false);

  useEffect(() => {
    if (reviewing) reviewHeading.current?.focus();
    else if (returning.current) messageField.current?.focus();
  }, [reviewing]);

  const car = topic === 'automobile' ? vehicle?.trim() : undefined;
  const hint = topic === 'digital' ? t.hint.digital : car ? t.hint.vehicle(car) : t.hint.automobile;
  const subject = `${t.subject[topic]}${car ? ` — ${car}` : ''} · ${fields.name.trim()}`;
  const sep = locale === 'fr' ? ' : ' : ': ';
  const body = [
    `${t.topic}${sep}${t.topics[topic]}`,
    car ? `${t.vehicle}${sep}${car}` : null,
    `${t.name}${sep}${fields.name.trim()}`,
    `${t.email}${sep}${fields.email.trim()}`,
    '',
    fields.message.trim(),
  ]
    .filter((line) => line !== null)
    .join('\n');
  const base = `mailto:${encodeURIComponent(recipient).replace('%40', '@')}?subject=${encodeURIComponent(subject)}`;
  const full = `${base}&body=${encodeURIComponent(body)}`;
  const tooLong = full.length > MAX_MAILTO_LENGTH;
  const mailto = tooLong ? base : full;

  function update(key: keyof typeof fields, value: string) {
    setFields((current) => ({ ...current, [key]: value }));
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const name = event.currentTarget.elements.namedItem('name') as HTMLInputElement;
    name.setCustomValidity(
      fields.name.trim() ? '' : locale === 'fr' ? 'Indiquez votre nom.' : 'Enter your name.',
    );
    messageField.current?.setCustomValidity(
      fields.message.trim().length >= 10
        ? ''
        : locale === 'fr'
          ? 'Précisez votre projet en au moins 10 caractères.'
          : 'Describe your project in at least 10 characters.',
    );
    if (!event.currentTarget.reportValidity()) return;
    setCopyState('');
    setReviewing(true);
  }

  function edit() {
    returning.current = true;
    setReviewing(false);
  }

  async function copyText() {
    try {
      await navigator.clipboard.writeText(body);
      setCopyState('copied');
    } catch {
      draftField.current?.focus();
      draftField.current?.select();
      setCopyState('failed');
    }
  }

  if (reviewing) {
    return (
      <section className={styles.panel} aria-labelledby={`${id}-review`}>
        <h2 className={styles.title} id={`${id}-review`} ref={reviewHeading} tabIndex={-1}>
          {t.reviewTitle}
        </h2>
        <p className={styles.note}>{t.reviewNote}</p>
        <dl className={styles.summary}>
          <dt>{t.to}</dt>
          <dd>{recipient}</dd>
          <dt>{t.subjectLabel}</dt>
          <dd>{subject}</dd>
        </dl>
        {tooLong && (
          <p className={styles.warning} role="status">
            {t.longNote}
          </p>
        )}
        <label className={styles.label} htmlFor={`${id}-draft`}>
          {t.text}
        </label>
        <textarea
          className={styles.draft}
          id={`${id}-draft`}
          ref={draftField}
          readOnly
          value={body}
          rows={8}
        />
        <div className={styles.actions}>
          <a className={styles.button} href={mailto}>
            {t.open}
          </a>
          <button className={styles.secondary} type="button" onClick={copyText}>
            {t.copy}
          </button>
          <button className={styles.secondary} type="button" onClick={edit}>
            {t.edit}
          </button>
        </div>
        <p className={styles.status} role="status" aria-live="polite">
          {copyState === 'copied' ? t.copied : copyState === 'failed' ? t.copyFailed : ''}
        </p>
      </section>
    );
  }

  return (
    <form method="post" className={styles.panel} onSubmit={submit} aria-labelledby={`${id}-title`}>
      <h2 className={styles.title} id={`${id}-title`}>
        {t.title}
      </h2>
      <p className={styles.note}>{t.note}</p>
      <fieldset className={styles.topics}>
        <legend className={styles.label}>{t.topic}</legend>
        {(['automobile', 'digital'] as const).map((value) => (
          <label className={styles.topic} key={value}>
            <input
              type="radio"
              name="topic"
              value={value}
              checked={topic === value}
              onChange={() => setTopic(value)}
            />
            <span>{t.topics[value]}</span>
          </label>
        ))}
      </fieldset>
      <div className={styles.field}>
        <label className={styles.label} htmlFor={`${id}-name`}>
          {t.name} <span className={styles.required}>({t.required})</span>
        </label>
        <input
          className={styles.input}
          id={`${id}-name`}
          name="name"
          autoComplete="name"
          required
          maxLength={120}
          value={fields.name}
          onChange={(e) => {
            e.target.setCustomValidity('');
            update('name', e.target.value);
          }}
        />
      </div>
      <div className={styles.field}>
        <label className={styles.label} htmlFor={`${id}-email`}>
          {t.email} <span className={styles.required}>({t.required})</span>
        </label>
        <input
          className={styles.input}
          id={`${id}-email`}
          name="email"
          type="email"
          autoComplete="email"
          required
          maxLength={254}
          value={fields.email}
          onChange={(e) => update('email', e.target.value)}
        />
      </div>
      <div className={styles.field}>
        <label className={styles.label} htmlFor={`${id}-message`}>
          {t.message} <span className={styles.required}>({t.required})</span>
        </label>
        <p className={styles.hint} id={`${id}-hint`}>
          {hint}
        </p>
        <textarea
          className={styles.input}
          id={`${id}-message`}
          name="message"
          ref={messageField}
          required
          minLength={10}
          maxLength={5000}
          rows={6}
          aria-describedby={`${id}-hint`}
          value={fields.message}
          onChange={(e) => {
            e.target.setCustomValidity('');
            update('message', e.target.value);
          }}
        />
      </div>
      <button className={styles.button} type="submit">
        {t.prepare}
      </button>
    </form>
  );
}
