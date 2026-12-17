import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  Clock,
  Loader2,
  Mail,
  MessageCircle,
  Phone,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { BOOKABLE_SERVICES, CLINIC_INFO } from '../data/clinicData';
import { EditorialReveal, OrganicStoneBackdropSvg } from './MotionPrimitives';

const GOOGLE_APPS_SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbx31ymK59wKngW-tYdskgNedvFlL4mngt2ACq8pG0zF2AVYMFQKdieKP10a5R6SeMb60g/exec';

type SubmissionStatus = 'idle' | 'verified' | 'unverified' | 'error';

interface FormState {
  name: string;
  phone: string;
  treatment: string;
  date: string;
  message: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  date?: string;
}

export const AppointmentSection: React.FC = () => {
  const todayStr = useMemo(() => new Date().toISOString().split('T')[0], []);

  const [form, setForm] = useState<FormState>({
    name: '',
    phone: '',
    treatment: BOOKABLE_SERVICES[0],
    date: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionStatus, setSubmissionStatus] = useState<SubmissionStatus>('idle');
  const [submitError, setSubmitError] = useState<string | null>(null);

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Please enter the patient’s full name.';
    }
    const digits = form.phone.replace(/\D/g, '');
    if (digits.length < 10) {
      nextErrors.phone = 'Please enter a valid 10-digit contact number.';
    }
    if (!form.date) {
      nextErrors.date = 'Please choose your preferred consultation date.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const whatsappPrefillUrl = useMemo(() => {
    const summary = [
      `Hello Dr. A. Tharun Tej, I would like to request an appointment at ${CLINIC_INFO.name}.`,
      `Patient Name: ${form.name || 'Not provided'}`,
      `Phone: ${form.phone || 'Not provided'}`,
      `Preferred Treatment: ${form.treatment}`,
      `Preferred Date: ${form.date || 'Flexible'}`,
      form.message ? `Notes: ${form.message}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    return `https://wa.me/91${CLINIC_INFO.contact.phoneRaw}?text=${encodeURIComponent(summary)}`;
  }, [form]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    if (!validate()) return;

    setIsSubmitting(true);
    setSubmitError(null);

    const payload = {
      patientName: form.name.trim(),
      phoneNumber: form.phone.trim(),
      preferredTreatment: form.treatment,
      preferredDate: form.date,
      symptomsOrNotes: form.message.trim(),
    };

    try {
      const response = await fetch(GOOGLE_APPS_SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'text/plain;charset=utf-8',
        },
        body: JSON.stringify(payload),
      });

      if (response.type === 'opaque') {
        // Under no-cors the browser hides status/body, so saving cannot be verified client-side.
        setSubmissionStatus('unverified');
        return;
      }

      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }

      try {
        const result = (await response.json()) as {
          status?: string;
          result?: string;
          success?: boolean;
        };
        const isConfirmed =
          result?.success === true ||
          result?.status === 'success' ||
          result?.result === 'success';
        setSubmissionStatus(isConfirmed ? 'verified' : 'unverified');
      } catch {
        setSubmissionStatus('unverified');
      }
    } catch {
      setSubmissionStatus('error');
      setSubmitError(
        'Unable to send your request right now. Please try again or use Instant WhatsApp / Call directly.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="appointment"
      className="relative py-12 sm:py-14 lg:py-16 bg-gradient-to-b from-white via-ivory-50 to-ivory-100/80 border-t border-taupe-200/70 overflow-hidden"
    >
      <OrganicStoneBackdropSvg className="absolute -bottom-24 -left-32 w-[640px] opacity-55" />

      <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Context & Direct Booking Channels */}
          <EditorialReveal className="lg:col-span-5">
            <span className="inline-flex items-center gap-2 rounded-pill bg-ivory-200/90 border border-taupe-300/70 px-3.5 py-1 text-[10.5px] uppercase tracking-[0.2em] text-taupe-700 font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-taupe-500" />
              Appointment Concierge
            </span>
            <h2 className="mt-3.5 font-editorial text-2xl sm:text-3xl lg:text-[2.15rem] text-clinic-navy font-semibold leading-[1.14]">
              Schedule Your{' '}
              <span className="italic font-medium text-taupe-700">Dental Consultation</span>
            </h2>
            <p className="mt-3.5 text-sm sm:text-[15px] leading-[1.7] text-stone-700 font-normal">
              Request an appointment with{' '}
              <strong className="font-semibold text-clinic-navy">{CLINIC_INFO.doctor.name}</strong>{' '}
              ({CLINIC_INFO.doctor.qualifications}) using the enquiry card—or reach our clinic
              desk directly for immediate slot confirmation.
            </p>

            <div className="mt-7 space-y-3">
              <a
                href={CLINIC_INFO.contact.phoneHref}
                className="group flex items-center justify-between gap-4 rounded-2xl bg-white border border-taupe-200/90 px-4 py-3.5 shadow-[0_4px_18px_-10px_rgba(27,45,69,0.12)] hover:-translate-y-0.5 hover:border-taupe-400 hover:shadow-md transition-all duration-300"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-full bg-taupe-500 text-white flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10.5px] uppercase tracking-[0.18em] text-taupe-700 font-semibold">
                      Call Clinic Directly
                    </p>
                    <p className="text-[15px] font-semibold text-clinic-navy mt-0.5">
                      {CLINIC_INFO.contact.phoneDisplay}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-taupe-400 group-hover:text-clinic-navy group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
              </a>

              <a
                href={CLINIC_INFO.contact.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between gap-4 rounded-2xl bg-white border border-taupe-200/90 px-4 py-3.5 shadow-[0_4px_18px_-10px_rgba(27,45,69,0.12)] hover:-translate-y-0.5 hover:border-taupe-400 hover:shadow-md transition-all duration-300"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-full bg-clinic-navy text-white flex items-center justify-center shrink-0">
                    <MessageCircle className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10.5px] uppercase tracking-[0.18em] text-taupe-700 font-semibold">
                      WhatsApp Appointment Desk
                    </p>
                    <p className="text-[15px] font-semibold text-clinic-navy mt-0.5">
                      Message on {CLINIC_INFO.contact.phoneRaw}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-taupe-400 group-hover:text-clinic-navy group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
              </a>

              <a
                href={CLINIC_INFO.contact.emailHref}
                className="group flex items-center justify-between gap-4 rounded-2xl bg-white border border-taupe-200/90 px-4 py-3.5 shadow-[0_4px_18px_-10px_rgba(27,45,69,0.12)] hover:-translate-y-0.5 hover:border-taupe-400 hover:shadow-md transition-all duration-300"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-full bg-ivory-200 border border-taupe-300 text-clinic-navy flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4 text-taupe-700" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10.5px] uppercase tracking-[0.18em] text-taupe-700 font-semibold">
                      Email Enquiry
                    </p>
                    <p className="text-sm font-semibold text-clinic-navy mt-0.5 break-all">
                      {CLINIC_INFO.contact.email}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-taupe-400 group-hover:text-clinic-navy group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
              </a>
            </div>

            <div className="mt-5 flex items-center gap-2 text-xs text-stone-600 font-medium">
              <ShieldCheck className="w-4 h-4 text-taupe-600 shrink-0" />
              <span>Direct clinic desk confirmation · Regd. No. {CLINIC_INFO.doctor.registrationNumber}</span>
            </div>
          </EditorialReveal>

          {/* Right Elevated Luxury Booking Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7"
          >
            <div className="rounded-2xl sm:rounded-[26px] bg-white border border-taupe-200/90 border-t-[3px] border-t-taupe-500 p-5 sm:p-8 lg:p-9 shadow-[0_24px_60px_-18px_rgba(27,45,69,0.13)]">
              {submissionStatus === 'verified' || submissionStatus === 'unverified' ? (
                <div className="py-6 text-center max-w-md mx-auto">
                  <div
                    className={`w-14 h-14 rounded-full text-white flex items-center justify-center mx-auto ${
                      submissionStatus === 'verified' ? 'bg-taupe-500' : 'bg-clinic-navy'
                    }`}
                  >
                    {submissionStatus === 'verified' ? (
                      <CheckCircle2 className="w-7 h-7" />
                    ) : (
                      <Clock className="w-7 h-7 text-taupe-300" />
                    )}
                  </div>
                  <h3 className="mt-5 font-editorial text-3xl font-semibold text-clinic-navy">
                    {submissionStatus === 'verified'
                      ? 'Enquiry Recorded — Pending Slot Confirmation'
                      : 'Request Transmitted — Confirmation Pending'}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-stone-700 font-normal">
                    {submissionStatus === 'verified' ? (
                      <>
                        Thank you, <strong className="font-medium text-clinic-navy">{form.name}</strong>
                        . Your enquiry for <strong className="font-medium">{form.treatment}</strong>{' '}
                        on <strong className="font-medium">{form.date}</strong> has been received.
                        Our clinic desk will call you to confirm your slot, or you can confirm
                        immediately via WhatsApp or Email below.
                      </>
                    ) : (
                      <>
                        Thank you, <strong className="font-medium text-clinic-navy">{form.name}</strong>
                        . Your request for <strong className="font-medium">{form.treatment}</strong>{' '}
                        on <strong className="font-medium">{form.date}</strong> was submitted, but
                        browser security prevents verifying whether it was recorded. Please tap
                        WhatsApp or Email below to ensure immediate confirmation with Dr. A. Tharun
                        Tej&apos;s desk.
                      </>
                    )}
                  </p>

                  <div className="mt-7 flex flex-col sm:flex-row justify-center gap-3">
                    <a
                      href={whatsappPrefillUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-pill bg-clinic-navy px-6 py-3.5 text-xs uppercase tracking-[0.16em] font-semibold text-white hover:bg-taupe-600 transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Confirm via WhatsApp</span>
                    </a>
                    <a
                      href={`mailto:${CLINIC_INFO.contact.email}?subject=${encodeURIComponent(
                        `Appointment Request - ${form.name}`
                      )}&body=${encodeURIComponent(
                        `Patient Name: ${form.name}\nPhone: ${form.phone}\nTreatment: ${form.treatment}\nPreferred Date: ${form.date}\nNotes: ${form.message}`
                      )}`}
                      className="inline-flex items-center justify-center gap-2 rounded-pill border border-taupe-400 bg-white px-6 py-3.5 text-xs uppercase tracking-[0.16em] font-semibold text-clinic-navy"
                    >
                      <Mail className="w-4 h-4 text-taupe-600" />
                      <span>Send via Email</span>
                    </a>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setSubmissionStatus('idle');
                      setSubmitError(null);
                      setErrors({});
                      setForm({
                        name: '',
                        phone: '',
                        treatment: BOOKABLE_SERVICES[0],
                        date: '',
                        message: '',
                      });
                    }}
                    className="mt-6 text-xs uppercase tracking-[0.16em] text-taupe-700 hover:text-clinic-navy underline underline-offset-4"
                  >
                    Submit another enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-taupe-200/80">
                    <div>
                      <h3 className="font-editorial text-2xl font-semibold text-clinic-navy">
                        Consultation Request Form
                      </h3>
                      <p className="text-xs text-stone-600 mt-0.5">
                        Share your preferred date and treatment for prompt scheduling.
                      </p>
                    </div>
                    <span className="rounded-pill bg-ivory-100 border border-taupe-300/70 px-3 py-1 text-[10px] uppercase tracking-[0.16em] font-semibold text-taupe-700">
                      Priority Desk
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="patient-name"
                        className="block text-[10.5px] uppercase tracking-[0.18em] font-semibold text-stone-700 mb-1.5"
                      >
                        Patient Name *
                      </label>
                      <input
                        id="patient-name"
                        type="text"
                        value={form.name}
                        onChange={(e) => {
                          setForm({ ...form, name: e.target.value });
                          if (errors.name) setErrors({ ...errors, name: undefined });
                        }}
                        placeholder="Enter your full name"
                        className="w-full rounded-xl border border-taupe-300/90 bg-ivory-50/70 px-3.5 py-2.5 text-[13.5px] text-clinic-navy placeholder:text-stone-400 focus:bg-white focus:border-taupe-600 focus:outline-none focus:ring-2 focus:ring-taupe-400/20 transition-colors"
                      />
                      {errors.name && (
                        <p className="mt-1 text-xs text-red-700">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="patient-phone"
                        className="block text-[10.5px] uppercase tracking-[0.18em] font-semibold text-stone-700 mb-1.5"
                      >
                        Phone / WhatsApp Number *
                      </label>
                      <input
                        id="patient-phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => {
                          setForm({ ...form, phone: e.target.value });
                          if (errors.phone) setErrors({ ...errors, phone: undefined });
                        }}
                        placeholder="10-digit mobile number"
                        className="w-full rounded-xl border border-taupe-300/90 bg-ivory-50/70 px-3.5 py-2.5 text-[13.5px] text-clinic-navy placeholder:text-stone-400 focus:bg-white focus:border-taupe-600 focus:outline-none focus:ring-2 focus:ring-taupe-400/20 transition-colors"
                      />
                      {errors.phone && (
                        <p className="mt-1 text-xs text-red-700">{errors.phone}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="preferred-treatment"
                        className="block text-[10.5px] uppercase tracking-[0.18em] font-semibold text-stone-700 mb-1.5"
                      >
                        Preferred Treatment
                      </label>
                      <div className="relative">
                        <select
                          id="preferred-treatment"
                          value={form.treatment}
                          onChange={(e) => setForm({ ...form, treatment: e.target.value })}
                          className="w-full appearance-none rounded-xl border border-taupe-300/90 bg-ivory-50/70 pl-3.5 pr-9 py-2.5 text-[13.5px] font-medium text-clinic-navy focus:bg-white focus:border-taupe-600 focus:outline-none focus:ring-2 focus:ring-taupe-400/20 transition-colors"
                        >
                          {BOOKABLE_SERVICES.map((service) => (
                            <option key={service} value={service}>
                              {service}
                            </option>
                          ))}
                          <option value="General Check-up / Other">General Check-up / Other</option>
                        </select>
                        <ChevronDown className="w-4 h-4 text-taupe-600 pointer-events-none absolute right-3 top-1/2 -translate-y-1/2" />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="preferred-date"
                        className="block text-[10.5px] uppercase tracking-[0.18em] font-semibold text-stone-700 mb-1.5"
                      >
                        Preferred Date *
                      </label>
                      <input
                        id="preferred-date"
                        type="date"
                        min={todayStr}
                        value={form.date}
                        onChange={(e) => {
                          setForm({ ...form, date: e.target.value });
                          if (errors.date) setErrors({ ...errors, date: undefined });
                        }}
                        className="min-w-0 w-full rounded-xl border border-taupe-300/90 bg-ivory-50/70 px-3.5 py-2.5 text-[13.5px] font-medium text-clinic-navy focus:bg-white focus:border-taupe-600 focus:outline-none focus:ring-2 focus:ring-taupe-400/20 transition-colors"
                      />
                      {errors.date && (
                        <p className="mt-1 text-xs text-red-700">{errors.date}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="patient-message"
                      className="block text-[10.5px] uppercase tracking-[0.18em] font-semibold text-stone-700 mb-1.5"
                    >
                      Symptoms or Notes (Optional)
                    </label>
                    <textarea
                      id="patient-message"
                      rows={3}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Briefly describe your dental concern, preferred time slot, or questions..."
                      className="w-full rounded-xl border border-taupe-300/90 bg-ivory-50/70 px-3.5 py-2.5 text-[13.5px] text-clinic-navy placeholder:text-stone-400 focus:bg-white focus:border-taupe-600 focus:outline-none focus:ring-2 focus:ring-taupe-400/20 resize-none transition-colors"
                    />
                  </div>

                  {submitError && (
                    <div
                      role="alert"
                      className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50/90 px-3.5 py-2.5 text-xs text-red-800"
                    >
                      <AlertCircle className="w-4 h-4 text-red-700 shrink-0 mt-0.5" />
                      <span>{submitError}</span>
                    </div>
                  )}

                  <div className="pt-2 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-pill bg-clinic-navy px-6 py-3 text-[11.5px] uppercase tracking-[0.16em] font-semibold text-white hover:bg-taupe-600 transition-all duration-300 shadow-sm disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-3.5 h-3.5 shrink-0 animate-spin" />
                          <span>Sending Request...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-3.5 h-3.5 shrink-0" />
                          <span>Submit Request</span>
                        </>
                      )}
                    </button>

                    <a
                      href={whatsappPrefillUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-pill border border-taupe-400 bg-ivory-50 px-5 py-3 text-[11.5px] uppercase tracking-[0.16em] font-semibold text-clinic-navy hover:bg-taupe-500 hover:text-white hover:border-taupe-500 transition-all duration-300"
                    >
                      <MessageCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>Instant WhatsApp</span>
                    </a>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
