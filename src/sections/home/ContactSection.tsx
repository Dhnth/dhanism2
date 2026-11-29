import { useState, type FormEvent } from 'react';
import { Reveal } from '../../components/ui/Reveal';
import { SectionLabel } from '../../components/ui/SectionLabel';
import { SendHorizontal, Spinner } from '../../components/ui/icons';
import { sendContactMessage, type ContactPayload } from '../../lib/contact';
import { SOCIALS, LOCATION, HOME_SECTIONS } from '../../data/profile';

type FormStatus = 'idle' | 'loading' | 'success' | 'error';

const FIELD_CLASS =
  'border border-paper/20 bg-transparent px-4 py-3 text-base text-paper transition-colors sm:text-sm duration-150 placeholder:text-paper/35 focus:border-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-paper';

const isValidEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());

const EMPTY_FORM: ContactPayload = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export function ContactSection() {
  const [status, setStatus] = useState<FormStatus>('idle');
  const [statusMsg, setStatusMsg] = useState('');
  const [fieldError, setFieldError] = useState(false);
  const [form, setForm] = useState<ContactPayload>(EMPTY_FORM);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (fieldError) setFieldError(false);
    if (status === 'error') {
      setStatus('idle');
      setStatusMsg('');
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const missing = (['name', 'email', 'subject', 'message'] as const).find(
      (key) => !form[key].trim(),
    );
    const emailValid = isValidEmail(form.email);

    if (missing || !emailValid) {
      setStatus('error');
      setFieldError(true);
      setStatusMsg(
        missing
          ? 'Please fill in your name, email, subject, and message.'
          : 'Please enter a valid email address.',
      );
      document.getElementById(missing ? `cf-${missing}` : 'cf-email')?.focus();
      return;
    }

    setFieldError(false);
    setStatus('loading');
    setStatusMsg('');

    const payload: ContactPayload = {
      name: form.name.trim(),
      email: form.email.trim(),
      subject: form.subject.trim(),
      message: form.message.trim(),
    };

    const result = await sendContactMessage(payload);
    if (result.status === 'success') {
      setStatus('success');
      setStatusMsg(result.message);
      setForm(EMPTY_FORM);
    } else {
      setStatus('error');
      setStatusMsg(result.message);
    }
  };

  const describedBy = statusMsg ? 'contact-status' : undefined;

  return (
    <section className="bg-black" aria-labelledby="contact-title">
      <div className="hairline-dark" />
      <div className="container-page py-16 md:py-24">
        <div className="grid gap-10 md:grid-cols-2 md:gap-20">
          {/* Kiri */}
          <Reveal stagger className="md:sticky md:top-28 md:self-start">
            <SectionLabel index="06" label={HOME_SECTIONS.contactLabel} tone="paper" />
            <h2
              id="contact-title"
              className="mt-3 font-serif leading-tight tracking-tight text-paper"
              style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 400 }}
            >
              {HOME_SECTIONS.contactTitle}
            </h2>
            <div className="hairline-dark mt-6" />

            <div className="mt-6 flex flex-col gap-4">
              <div>
                <p className="label-mono-sm text-paper/55 mb-1">Email</p>
                <a
                  href={`mailto:${SOCIALS.email}`}
                  className="cursor-pointer text-sm text-paper/70 transition-colors duration-150 hover:text-paper break-all"
                >
                  {SOCIALS.email}
                </a>
              </div>
              <div>
                <p className="label-mono-sm text-paper/55 mb-1">Location</p>
                <p className="text-sm text-paper/60">{LOCATION}</p>
              </div>
              <div>
                <p className="label-mono-sm text-paper/55 mb-2">Social</p>
                <div className="flex gap-4">
                  {[
                    { label: 'Instagram', href: SOCIALS.instagram },
                    { label: 'GitHub', href: SOCIALS.github },
                    { label: 'LinkedIn', href: SOCIALS.linkedin },
                  ].map(({ label, href }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="me noopener noreferrer"
                      className="label-mono-sm cursor-pointer text-paper/60 transition-colors duration-150 hover:text-paper"
                    >
                      {label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          {/* Kanan: form */}
          <form onSubmit={handleSubmit} noValidate aria-label="Contact form">
            <input
              type="text"
              name="botcheck"
              tabIndex={-1}
              aria-hidden="true"
              className="sr-only"
              autoComplete="off"
            />

            <Reveal stagger className="flex flex-col gap-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="cf-name" className="label-mono text-paper/60">
                    Name *
                  </label>
                  <input
                    id="cf-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    value={form.name}
                    onChange={handleChange}
                    aria-invalid={fieldError && !form.name.trim() ? true : undefined}
                    aria-describedby={describedBy}
                    className={FIELD_CLASS}
                    placeholder="Your name"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="cf-email" className="label-mono text-paper/60">
                    Email *
                  </label>
                  <input
                    id="cf-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    inputMode="email"
                    value={form.email}
                    onChange={handleChange}
                    aria-invalid={fieldError && !isValidEmail(form.email) ? true : undefined}
                    aria-describedby={describedBy}
                    className={FIELD_CLASS}
                    placeholder="your@email.com"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="cf-subject" className="label-mono text-paper/60">
                  Subject *
                </label>
                <input
                  id="cf-subject"
                  name="subject"
                  type="text"
                  required
                  value={form.subject}
                  onChange={handleChange}
                  aria-invalid={fieldError && !form.subject.trim() ? true : undefined}
                  aria-describedby={describedBy}
                  className={FIELD_CLASS}
                  placeholder="What's this about?"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="cf-message" className="label-mono text-paper/60">
                  Message *
                </label>
                <textarea
                  id="cf-message"
                  name="message"
                  required
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  aria-invalid={fieldError && !form.message.trim() ? true : undefined}
                  aria-describedby={describedBy}
                  className={`${FIELD_CLASS} resize-none`}
                  placeholder="Tell me about your project or just say hello."
                />
              </div>

              {statusMsg && (
                <div
                  id="contact-status"
                  role="status"
                  aria-live="polite"
                  className={`text-sm ${
                    status === 'error'
                      ? 'border-l-2 border-paper/40 pl-3 text-paper/70'
                      : 'text-paper'
                  }`}
                >
                  {statusMsg}
                </div>
              )}

              <button
                type="submit"
                disabled={status === 'loading'}
                className="btn-light mt-1 cursor-pointer justify-center disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status === 'loading' ? (
                  <>
                    <Spinner /> SENDING…
                  </>
                ) : (
                  <>
                    SEND MESSAGE <SendHorizontal className="btn-arrow h-4 w-4" />
                  </>
                )}
              </button>
            </Reveal>
          </form>
        </div>
      </div>
    </section>
  );
}
