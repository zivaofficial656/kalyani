import { useState, type FormEvent } from 'react';
import { CheckCircle2, Loader2, AlertCircle } from 'lucide-react';
import { spaServices } from '../data/services';
import { WhatsAppButton } from './ContactButtons';

interface ContactFormProps {
  preselectedService?: string;
}

interface FormState {
  name: string;
  phone: string;
  service: string;
  preferredDate: string;
  message: string;
}

type SubmitStatus = 'idle' | 'submitting' | 'success' | 'error';

export function ContactForm({ preselectedService = '' }: ContactFormProps) {
  const [form, setForm] = useState<FormState>({
    name: '',
    phone: '',
    service: preselectedService || '',
    preferredDate: '',
    message: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [status, setStatus] = useState<SubmitStatus>('idle');
  const [submittedRef, setSubmittedRef] = useState<string>('');
  const [errorMessage, setErrorMessage] = useState<string>('');

  const validate = () => {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (form.name.trim().length < 2) {
      next.name = 'Please enter your full name.';
    }
    const digits = form.phone.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 13) {
      next.phone = 'Please enter a valid 10-digit mobile number.';
    }
    if (!form.service) {
      next.service = 'Please choose a treatment or enquiry option.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus('submitting');
    setErrorMessage('');

    try {
      await new Promise((resolve) => setTimeout(resolve, 600));

      const ref = `KLY-${Math.floor(1000 + Math.random() * 9000)}`;
      setSubmittedRef(ref);

      try {
        const stored = JSON.parse(localStorage.getItem('kalyani_spa_enquiries') || '[]');
        stored.unshift({ ...form, ref, createdAt: new Date().toISOString() });
        localStorage.setItem('kalyani_spa_enquiries', JSON.stringify(stored.slice(0, 10)));
      } catch {
        // Ignore storage errors
      }

      setStatus('success');
    } catch {
      setStatus('error');
      setErrorMessage('We could not save your enquiry right now. Please try again.');
    }
  };

  const whatsappMessage = `Hello Kalyani Spa, I would like to know more about your spa services and booking availability.\nRef: ${submittedRef}\nName: ${form.name}\nPhone: ${form.phone}\nTreatment: ${form.service}${form.preferredDate ? `\nPreferred Date: ${form.preferredDate}` : ''}${form.message ? `\nNote: ${form.message}` : ''}`;

  if (status === 'success') {
    return (
      <div className="rounded-2xl border border-champagne-200 bg-white p-8 text-center shadow-card sm:p-10">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-champagne-50 text-champagne-600">
          <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
        </div>
        <h3 className="mt-5 font-serif text-3xl text-stone-ink">Enquiry Ready</h3>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-stone-muted">
          Thank you, <strong className="text-stone-ink">{form.name}</strong>. Your request for{' '}
          <strong className="text-stone-ink">{form.service}</strong> has been prepared with
          reference <strong className="text-champagne-700">{submittedRef}</strong>. Tap below to
          send it directly on WhatsApp for the fastest confirmation.
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <WhatsAppButton label="Send on WhatsApp" message={whatsappMessage} size="lg" />
          <button
            type="button"
            onClick={() => {
              setForm({ name: '', phone: '', service: '', preferredDate: '', message: '' });
              setStatus('idle');
            }}
            className="btn-ivory-outline"
          >
            New Enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-champagne-200/80 bg-white p-6 shadow-card sm:p-9"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="enquiry-name"
            className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.16em] text-stone-body"
          >
            Full Name *
          </label>
          <input
            id="enquiry-name"
            type="text"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Your full name"
            autoComplete="name"
            className={`w-full rounded-lg border bg-ivory-soft px-4 py-3 text-sm text-stone-ink transition placeholder:text-stone-muted/70 focus:border-champagne-500 focus:bg-white focus:outline-none ${
              errors.name ? 'border-red-400' : 'border-stone-line'
            }`}
          />
          {errors.name && (
            <p className="mt-1 text-xs text-red-700" role="alert">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="enquiry-phone"
            className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.16em] text-stone-body"
          >
            Phone / WhatsApp *
          </label>
          <input
            id="enquiry-phone"
            type="tel"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="10-digit mobile number"
            autoComplete="tel"
            className={`w-full rounded-lg border bg-ivory-soft px-4 py-3 text-sm text-stone-ink transition placeholder:text-stone-muted/70 focus:border-champagne-500 focus:bg-white focus:outline-none ${
              errors.phone ? 'border-red-400' : 'border-stone-line'
            }`}
          />
          {errors.phone && (
            <p className="mt-1 text-xs text-red-700" role="alert">
              {errors.phone}
            </p>
          )}
        </div>
      </div>

      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="enquiry-service"
            className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.16em] text-stone-body"
          >
            Treatment Interest *
          </label>
          <select
            id="enquiry-service"
            value={form.service}
            onChange={(e) => setForm({ ...form, service: e.target.value })}
            className={`w-full rounded-lg border bg-ivory-soft px-4 py-3 text-sm text-stone-ink transition focus:border-champagne-500 focus:bg-white focus:outline-none ${
              errors.service ? 'border-red-400' : 'border-stone-line'
            }`}
          >
            <option value="">Select a treatment</option>
            {spaServices.map((s) => (
              <option key={s.slug} value={s.name}>
                {s.name}
              </option>
            ))}
            <option value="General Enquiry">General Enquiry / Pricing</option>
          </select>
          {errors.service && (
            <p className="mt-1 text-xs text-red-700" role="alert">
              {errors.service}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="enquiry-date"
            className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.16em] text-stone-body"
          >
            Preferred Date <span className="font-normal normal-case text-stone-muted">(Optional)</span>
          </label>
          <input
            id="enquiry-date"
            type="date"
            value={form.preferredDate}
            min={new Date().toISOString().split('T')[0]}
            onChange={(e) => setForm({ ...form, preferredDate: e.target.value })}
            className="w-full rounded-lg border border-stone-line bg-ivory-soft px-4 py-3 text-sm text-stone-ink transition focus:border-champagne-500 focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      <div className="mt-5">
        <label
          htmlFor="enquiry-message"
          className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.16em] text-stone-body"
        >
          Message or Preferences{' '}
          <span className="font-normal normal-case text-stone-muted">(Optional)</span>
        </label>
        <textarea
          id="enquiry-message"
          rows={4}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          placeholder="Preferred timing, pressure preference, couple request, or any question..."
          className="w-full resize-y rounded-lg border border-stone-line bg-ivory-soft px-4 py-3 text-sm text-stone-ink transition placeholder:text-stone-muted/70 focus:border-champagne-500 focus:bg-white focus:outline-none"
        />
      </div>

      {status === 'error' && (
        <div
          className="mt-5 flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-800"
          role="alert"
        >
          <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{errorMessage}</span>
        </div>
      )}

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={status === 'submitting'}
          className="btn-gold disabled:cursor-not-allowed disabled:opacity-70"
        >
          {status === 'submitting' ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Preparing...
            </>
          ) : (
            'Submit Enquiry'
          )}
        </button>
        <p className="text-xs text-stone-muted">
          No payment required online. Confirm availability directly via Call or WhatsApp.
        </p>
      </div>
    </form>
  );
}
