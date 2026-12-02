import { FormEvent, useRef, useState } from 'react';
import { COMPANY_FACTS, Lang, SITE_COPY } from '../data/content';

interface ContactSectionProps {
  lang: Lang;
}

export function ContactSection({ lang }: ContactSectionProps) {
  const t = SITE_COPY[lang].contact;
  const facts = COMPANY_FACTS[lang];

  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [serverError, setServerError] = useState<string>('');
  const [topic, setTopic] = useState<string>(t.fields.topics[0].value);
  const [invalidFields, setInvalidFields] = useState<Record<string, boolean>>({});

  const syncFieldAria = (el: HTMLInputElement | HTMLTextAreaElement) => {
    const valid = el.checkValidity();
    setInvalidFields((prev) => ({ ...prev, [el.name]: !valid }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;

    if (!form.checkValidity()) {
      const nextInvalid: Record<string, boolean> = {};
      const controls = Array.from(form.elements) as Array<HTMLInputElement | HTMLTextAreaElement>;
      let firstInvalid: HTMLElement | null = null;
      for (const control of controls) {
        if (control.name && typeof control.checkValidity === 'function' && !control.checkValidity()) {
          nextInvalid[control.name] = true;
          if (!firstInvalid) firstInvalid = control;
        }
      }
      setInvalidFields(nextInvalid);
      form.reportValidity();
      firstInvalid?.focus();
      return;
    }

    setStatus('submitting');
    setServerError('');

    const formData = new FormData(form);
    const payload = {
      name: String(formData.get('name') || ''),
      organization: String(formData.get('organization') || ''),
      email: String(formData.get('email') || ''),
      topic: String(formData.get('topic') || topic),
      message: String(formData.get('message') || ''),
      website: String(formData.get('website') || ''),
      lang,
    };

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = (await response.json()) as { ok?: boolean; error?: string };

      if (!response.ok || !data.ok) {
        setStatus('error');
        setServerError(data.error || t.errors.message);
        return;
      }

      setStatus('success');
      setInvalidFields({});
      form.reset();
    } catch {
      setStatus('error');
      setServerError(
        lang === 'ja'
          ? '通信エラーが発生しました。info@hayfordinternational.com まで直接ご連絡ください。'
          : 'Network error. Please email info@hayfordinternational.com directly.'
      );
    }
  };

  return (
    <section className="page-section container">
      <h1>{t.title}</h1>
      <p className="lead">{t.lead}</p>

      <div className="contact-layout">
        <aside className="contact-info-box" aria-label={t.directLabel}>
          <h2>{t.directLabel}</h2>
          <p>
            <a href={`mailto:${COMPANY_FACTS.email}`}>{COMPANY_FACTS.email}</a>
          </p>

          <h2>{t.officeLabel}</h2>
          <p>{facts.address}</p>

          <h2>{SITE_COPY[lang].company.labels.companyName}</h2>
          <p>{facts.name}</p>
        </aside>

        <div className="contact-form">
          <h2 id="contact-form-heading">{t.formHeading}</h2>

          {status === 'success' ? (
            <div className="status-banner status-banner--success" role="status" aria-live="polite">
              <strong>{t.successTitle}</strong>
              <p style={{ margin: '0.4rem 0 1rem' }}>{t.successBody}</p>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => setStatus('idle')}
              >
                {t.sendAnother}
              </button>
            </div>
          ) : (
            <form
              ref={formRef}
              method="POST"
              action="/api/contact"
              aria-labelledby="contact-form-heading"
              onSubmit={handleSubmit}
              noValidate
            >
              {status === 'error' && serverError && (
                <div className="status-banner status-banner--error" role="status" aria-live="polite">
                  {serverError}
                </div>
              )}

              {/* Honeypot field hidden from keyboard & assistive technology */}
              <div className="visually-hidden" aria-hidden="true">
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                />
              </div>

              <div className="form-field">
                <label htmlFor="contact-name">
                  {t.fields.name} <span aria-hidden="true">*</span>
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  maxLength={120}
                  autoComplete="name"
                  enterKeyHint="next"
                  aria-invalid={invalidFields.name ? 'true' : 'false'}
                  aria-describedby={invalidFields.name ? 'contact-name-error' : undefined}
                  onBlur={(e) => syncFieldAria(e.currentTarget)}
                  onInput={(e) => {
                    if (invalidFields.name && e.currentTarget.checkValidity()) {
                      syncFieldAria(e.currentTarget);
                    }
                  }}
                />
                <span id="contact-name-error" className="field-error">
                  <span role="img" aria-label="Error">
                    !
                  </span>{' '}
                  {t.errors.name}
                </span>
              </div>

              <div className="form-field">
                <label htmlFor="contact-org">{t.fields.organization}</label>
                <input
                  id="contact-org"
                  name="organization"
                  type="text"
                  maxLength={160}
                  autoComplete="organization"
                  enterKeyHint="next"
                />
              </div>

              <div className="form-field">
                <label htmlFor="contact-email">
                  {t.fields.email} <span aria-hidden="true">*</span>
                </label>
                <span id="contact-email-hint" className="field-hint">
                  {t.fields.emailHint}
                </span>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  inputMode="email"
                  required
                  maxLength={254}
                  autoComplete="email"
                  autoCorrect="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  enterKeyHint="next"
                  aria-invalid={invalidFields.email ? 'true' : 'false'}
                  aria-describedby={
                    invalidFields.email ? 'contact-email-hint contact-email-error' : 'contact-email-hint'
                  }
                  onBlur={(e) => syncFieldAria(e.currentTarget)}
                  onInput={(e) => {
                    if (invalidFields.email && e.currentTarget.checkValidity()) {
                      syncFieldAria(e.currentTarget);
                    }
                  }}
                />
                <span id="contact-email-error" className="field-error">
                  <span role="img" aria-label="Error">
                    !
                  </span>{' '}
                  {t.errors.email}
                </span>
              </div>

              <div className="form-field">
                <label htmlFor="contact-topic">{t.fields.topic}</label>
                <select
                  id="contact-topic"
                  name="topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                >
                  {t.fields.topics.map((item) => (
                    <option key={item.value} value={item.value}>
                      {item.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-field">
                <label htmlFor="contact-message">
                  {t.fields.message} <span aria-hidden="true">*</span>
                </label>
                <span id="contact-message-hint" className="field-hint">
                  {t.fields.messageHint}
                </span>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  minLength={10}
                  maxLength={5000}
                  aria-invalid={invalidFields.message ? 'true' : 'false'}
                  aria-describedby={
                    invalidFields.message
                      ? 'contact-message-hint contact-message-error'
                      : 'contact-message-hint'
                  }
                  onBlur={(e) => syncFieldAria(e.currentTarget)}
                  onInput={(e) => {
                    if (invalidFields.message && e.currentTarget.checkValidity()) {
                      syncFieldAria(e.currentTarget);
                    }
                  }}
                />
                <span id="contact-message-error" className="field-error">
                  <span role="img" aria-label="Error">
                    !
                  </span>{' '}
                  {t.errors.message}
                </span>
              </div>

              <button
                type="submit"
                className="btn-primary"
                disabled={status === 'submitting'}
              >
                {status === 'submitting' ? t.fields.submitting : t.fields.submit}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
