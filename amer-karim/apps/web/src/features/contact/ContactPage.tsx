import { useState, type ChangeEvent, type FormEvent } from 'react';
import { useLocale } from '../../locales';
import { Button } from '../../components/Button';
import { config } from '../../services/config';
import { request } from '../../services/api';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
  company: string;
}

type Status = 'idle' | 'sending' | 'stored' | 'storedNoMail' | 'error';

const initial: FormState = { name: '', email: '', subject: '', message: '', company: '' };

function validate(form: FormState, t: (key: string) => string) {
  const errors: Partial<Record<keyof FormState, string>> = {};
  if (!form.name.trim()) errors.name = t('contact.required');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email)) errors.email = t('contact.invalidEmail');
  if (!form.subject.trim()) errors.subject = t('contact.required');
  if (form.message.trim().length < 20) errors.message = t('contact.tooShort');
  return errors;
}

export function ContactPage() {
  const { t } = useLocale();
  const [form, setForm] = useState<FormState>(initial);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [status, setStatus] = useState<Status>('idle');

  const update = (key: keyof FormState) => (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [key]: event.target.value }));
  };

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    const found = validate(form, t);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    if (!config.isApiConfigured) {
      setStatus('storedNoMail');
      return;
    }

    setStatus('sending');
    const result = await request<{ id: string; notified: boolean }>('/api/messages', {
      method: 'POST',
      body: { name: form.name, email: form.email, subject: form.subject, message: form.message, company: form.company },
    });

    if (result.state === 'ok') {
      setStatus(result.data.notified ? 'stored' : 'storedNoMail');
      setForm(initial);
    } else {
      setStatus('error');
    }
  };

  return (
    <div className="page">
      <div className="container contact-page">
        <header className="page__head">
          <p className="eyebrow">{t('nav.contact')}</p>
          <h1>{t('contact.title')}</h1>
          <p className="muted">{t('contact.intro')}</p>
        </header>

        <form className="card contact-form" onSubmit={submit} noValidate>
          <div className="grid grid--2">
            <label className="field">
              <span className="field__label">{t('contact.name')}</span>
              <input className="field__input" value={form.name} onChange={update('name')} autoComplete="name" aria-invalid={Boolean(errors.name)} />
              {errors.name ? <span className="field__error">{errors.name}</span> : null}
            </label>
            <label className="field">
              <span className="field__label">{t('contact.email')}</span>
              <input className="field__input" type="email" value={form.email} onChange={update('email')} autoComplete="email" aria-invalid={Boolean(errors.email)} />
              {errors.email ? <span className="field__error">{errors.email}</span> : null}
            </label>
          </div>

          <label className="field">
            <span className="field__label">{t('contact.subject')}</span>
            <input className="field__input" value={form.subject} onChange={update('subject')} aria-invalid={Boolean(errors.subject)} />
            {errors.subject ? <span className="field__error">{errors.subject}</span> : null}
          </label>

          <label className="field">
            <span className="field__label">{t('contact.message')}</span>
            <textarea className="field__textarea" value={form.message} onChange={update('message')} aria-invalid={Boolean(errors.message)} />
            {errors.message ? <span className="field__error">{errors.message}</span> : null}
          </label>

          <label className="honeypot" aria-hidden="true">
            Company
            <input tabIndex={-1} autoComplete="off" value={form.company} onChange={update('company')} />
          </label>

          <div className="row" style={{ justifyContent: 'space-between' }}>
            <Button type="submit" loading={status === 'sending'}>{status === 'sending' ? t('contact.sending') : t('contact.submit')}</Button>
            <span className="field__hint">{config.isApiConfigured ? '' : t('contact.offline')}</span>
          </div>

          <p aria-live="polite" className={status === 'error' ? 'form-status form-status--bad' : 'form-status'}>
            {status === 'stored' ? t('contact.success') : null}
            {status === 'storedNoMail' ? t('contact.successNoMail') : null}
            {status === 'error' ? t('contact.error') : null}
          </p>
        </form>
      </div>
    </div>
  );
}
