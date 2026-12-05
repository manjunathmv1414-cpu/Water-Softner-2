import { useEffect, useState, type FormEvent } from 'react';
import { AlertCircle, ArrowRight, CheckCircle2, Lock } from 'lucide-react';
import { SERVICE_OPTIONS, type ServiceOption } from '../data/siteContent';

interface ServiceEnquiryFormProps {
  preselectedService?: ServiceOption;
  preselectedLocation?: string;
  preselectedNote?: string;
  source?: string;
  variant?: 'hero' | 'compact';
  idPrefix?: string;
}

interface FormValues {
  fullName: string;
  mobile: string;
  email: string;
  serviceRequired: ServiceOption;
  location: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  mobile?: string;
  email?: string;
  serviceRequired?: string;
  location?: string;
  general?: string;
}

export function ServiceEnquiryForm({
  preselectedService,
  preselectedLocation,
  preselectedNote,
  source = 'hero-form',
  variant = 'hero',
  idPrefix = 'hero',
}: ServiceEnquiryFormProps) {
  const [values, setValues] = useState<FormValues>({
    fullName: '',
    mobile: '',
    email: '',
    serviceRequired: preselectedService || 'Water Softener Installation',
    location: preselectedLocation || '',
    message: preselectedNote || '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [submittedSummary, setSubmittedSummary] = useState<{
    service: string;
    location: string;
  } | null>(null);

  useEffect(() => {
    if (preselectedService) {
      setValues((prev) => ({ ...prev, serviceRequired: preselectedService }));
      setSubmittedRef(null);
    }
  }, [preselectedService]);

  useEffect(() => {
    if (preselectedLocation) {
      setValues((prev) => ({ ...prev, location: preselectedLocation }));
      setSubmittedRef(null);
    }
  }, [preselectedLocation]);

  useEffect(() => {
    if (preselectedNote) {
      setValues((prev) => ({ ...prev, message: preselectedNote }));
      setSubmittedRef(null);
    }
  }, [preselectedNote]);

  function validate(data: FormValues): FormErrors {
    const next: FormErrors = {};
    if (data.fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.';
    }
    const digits = data.mobile.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 13) {
      next.mobile = 'Enter a valid 10-digit mobile number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
      next.email = 'Enter a valid email address.';
    }
    if (!SERVICE_OPTIONS.includes(data.serviceRequired)) {
      next.serviceRequired = 'Select the service you need.';
    }
    if (data.location.trim().length < 2) {
      next.location = 'Enter your locality in Bangalore.';
    }
    return next;
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: values.fullName.trim(),
          mobile: values.mobile.trim(),
          email: values.email.trim(),
          serviceRequired: values.serviceRequired,
          location: values.location.trim(),
          message: values.message.trim(),
          source,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.ok) {
        setErrors({
          ...(data.errors || {}),
          general: data.message || 'Unable to submit your enquiry right now. Please try again.',
        });
        return;
      }

      setSubmittedRef(data.referenceId || 'HL-REQUEST');
      setSubmittedSummary({
        service: values.serviceRequired,
        location: values.location.trim(),
      });
      setValues({
        fullName: '',
        mobile: '',
        email: '',
        serviceRequired: values.serviceRequired,
        location: '',
        message: '',
      });
    } catch {
      setErrors({
        general: 'Network error while sending your request. Please check your connection and retry.',
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  const inputBaseClass =
    'w-full rounded-md bg-white border px-3.5 py-2.5 text-sm text-[#000814] placeholder:text-[#003566]/45 transition-colors focus:outline-none focus:ring-2 focus:ring-[#FFC300] focus:border-[#003566]';

  if (submittedRef) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-xl bg-[#FDFCDC] text-[#000814] p-6 sm:p-7 border border-[#003566]/15 shadow-2xl shadow-[#000814]/35"
      >
        <div className="flex items-start gap-3.5">
          <CheckCircle2 className="w-6 h-6 text-[#003566] shrink-0 mt-0.5" />
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#003566]">
              Request Received
            </p>
            <h3 className="font-display text-xl font-bold text-[#000814] mt-1">
              Callback Request Confirmed
            </h3>
            <p className="text-sm text-[#001D3D]/80 mt-2 leading-relaxed">
              Thank you. Our Bangalore water softener service team has logged your request for{' '}
              <strong className="font-semibold text-[#000814]">
                {submittedSummary?.service}
              </strong>{' '}
              in <strong className="font-semibold text-[#000814]">{submittedSummary?.location}</strong>.
            </p>
            <div className="mt-4 pt-4 border-t border-[#003566]/15 flex items-center justify-between text-xs text-[#003566]">
              <span>Reference Number</span>
              <span className="font-display font-bold tabular-nums text-[#000814]">
                {submittedRef}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setSubmittedRef(null)}
              className="mt-5 inline-flex items-center gap-2 text-sm font-display font-semibold text-[#003566] hover:text-[#000814] underline underline-offset-4 cursor-pointer"
            >
              Submit another service enquiry
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`rounded-xl bg-[#FDFCDC] text-[#000814] border border-[#003566]/15 ${
        variant === 'hero'
          ? 'p-5 sm:p-7 shadow-2xl shadow-[#000814]/45'
          : 'p-5 sm:p-6 shadow-xl shadow-[#000814]/25'
      }`}
    >
      <div className="mb-4 pb-3.5 border-b border-[#003566]/12">
        <h2 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#003566]">
          Request a Service
        </h2>
        <p className="text-xs sm:text-sm text-[#001D3D]/75 mt-1">
          Share your water softener requirement and Bangalore locality for a callback.
        </p>
      </div>

      {errors.general && (
        <div
          role="alert"
          className="mb-4 rounded-md bg-[#001D3D] text-[#FDFCDC] px-3.5 py-2.5 text-xs flex items-start gap-2.5"
        >
          <AlertCircle className="w-4 h-4 text-[#FFD60A] shrink-0 mt-0.5" />
          <span>{errors.general}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div>
            <label
              htmlFor={`${idPrefix}-fullName`}
              className="block text-xs font-semibold text-[#003566] mb-1"
            >
              Full Name <span className="text-[#003566]/60">*</span>
            </label>
            <input
              id={`${idPrefix}-fullName`}
              name="fullName"
              type="text"
              autoComplete="name"
              placeholder="Your name"
              value={values.fullName}
              onChange={(e) => {
                setValues((prev) => ({ ...prev, fullName: e.target.value }));
                if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
              }}
              aria-invalid={Boolean(errors.fullName)}
              className={`${inputBaseClass} ${
                errors.fullName ? 'border-red-700' : 'border-[#003566]/20'
              }`}
            />
            {errors.fullName && (
              <p className="mt-1 text-xs text-red-800 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{errors.fullName}</span>
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor={`${idPrefix}-mobile`}
              className="block text-xs font-semibold text-[#003566] mb-1"
            >
              Mobile Number <span className="text-[#003566]/60">*</span>
            </label>
            <input
              id={`${idPrefix}-mobile`}
              name="mobile"
              type="tel"
              autoComplete="tel"
              placeholder="+91 98XXX XXXXX"
              value={values.mobile}
              onChange={(e) => {
                setValues((prev) => ({ ...prev, mobile: e.target.value }));
                if (errors.mobile) setErrors((prev) => ({ ...prev, mobile: undefined }));
              }}
              aria-invalid={Boolean(errors.mobile)}
              className={`${inputBaseClass} tabular-nums ${
                errors.mobile ? 'border-red-700' : 'border-[#003566]/20'
              }`}
            />
            {errors.mobile && (
              <p className="mt-1 text-xs text-red-800 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{errors.mobile}</span>
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div>
            <label
              htmlFor={`${idPrefix}-email`}
              className="block text-xs font-semibold text-[#003566] mb-1"
            >
              Email Address <span className="text-[#003566]/60">*</span>
            </label>
            <input
              id={`${idPrefix}-email`}
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={values.email}
              onChange={(e) => {
                setValues((prev) => ({ ...prev, email: e.target.value }));
                if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
              }}
              aria-invalid={Boolean(errors.email)}
              className={`${inputBaseClass} ${
                errors.email ? 'border-red-700' : 'border-[#003566]/20'
              }`}
            />
            {errors.email && (
              <p className="mt-1 text-xs text-red-800 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{errors.email}</span>
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor={`${idPrefix}-location`}
              className="block text-xs font-semibold text-[#003566] mb-1"
            >
              Location in Bangalore <span className="text-[#003566]/60">*</span>
            </label>
            <input
              id={`${idPrefix}-location`}
              name="location"
              type="text"
              placeholder="e.g. Indiranagar, Whitefield"
              value={values.location}
              onChange={(e) => {
                setValues((prev) => ({ ...prev, location: e.target.value }));
                if (errors.location) setErrors((prev) => ({ ...prev, location: undefined }));
              }}
              aria-invalid={Boolean(errors.location)}
              className={`${inputBaseClass} ${
                errors.location ? 'border-red-700' : 'border-[#003566]/20'
              }`}
            />
            {errors.location && (
              <p className="mt-1 text-xs text-red-800 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{errors.location}</span>
              </p>
            )}
          </div>
        </div>

        <div>
          <label
            htmlFor={`${idPrefix}-serviceRequired`}
            className="block text-xs font-semibold text-[#003566] mb-1"
          >
            Service Required <span className="text-[#003566]/60">*</span>
          </label>
          <select
            id={`${idPrefix}-serviceRequired`}
            name="serviceRequired"
            value={values.serviceRequired}
            onChange={(e) =>
              setValues((prev) => ({
                ...prev,
                serviceRequired: e.target.value as ServiceOption,
              }))
            }
            className={`${inputBaseClass} border-[#003566]/20 cursor-pointer`}
          >
            {SERVICE_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor={`${idPrefix}-message`}
            className="block text-xs font-semibold text-[#003566] mb-1"
          >
            Additional Message <span className="font-normal text-[#003566]/60">(Optional)</span>
          </label>
          <textarea
            id={`${idPrefix}-message`}
            name="message"
            rows={variant === 'hero' ? 2 : 2}
            placeholder="System brand, capacity, residential/commercial property, or issue noticed..."
            value={values.message}
            onChange={(e) => setValues((prev) => ({ ...prev, message: e.target.value }))}
            className={`${inputBaseClass} border-[#003566]/20 resize-none`}
          />
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-[#FFD60A] hover:bg-[#FFC300] disabled:opacity-65 text-[#000814] font-display font-bold text-sm rounded-md transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#003566]"
        >
          <span>{isSubmitting ? 'Sending Request...' : 'Request a Callback'}</span>
          <ArrowRight className="w-4 h-4" />
        </button>

        <p className="text-[11px] text-[#001D3D]/70 flex items-center gap-1.5 pt-0.5 leading-snug">
          <Lock className="w-3.5 h-3.5 text-[#003566] shrink-0" />
          <span>
            Your contact details are used strictly to respond to your service enquiry in Bangalore.
          </span>
        </p>
      </form>
    </div>
  );
}
