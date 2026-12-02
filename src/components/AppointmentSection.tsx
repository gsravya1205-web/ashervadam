import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, CheckCircle2, Mail, MessageCircle, Phone, Send } from 'lucide-react';
import { CLINIC_INFO, TREATMENTS } from '../data/clinicData';
import { EditorialReveal, OrganicStoneBackdropSvg } from './MotionPrimitives';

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
    treatment: TREATMENTS[0].title,
    date: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  return (
    <section id="appointment" className="relative py-20 lg:py-28 bg-white overflow-hidden">
      <OrganicStoneBackdropSvg className="absolute -bottom-24 -left-32 w-[680px] opacity-60" />

      <div className="relative z-10 max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Context & Direct Booking Channels */}
          <EditorialReveal className="lg:col-span-5">
            <span className="text-[11px] uppercase tracking-[0.22em] text-taupe-600 font-semibold">
              Appointment Enquiry
            </span>
            <h2 className="mt-2 font-editorial text-4xl sm:text-5xl text-clinic-navy font-normal leading-[1.12]">
              Schedule Your Dental Consultation
            </h2>
            <p className="mt-5 text-[15.5px] leading-[1.8] text-stone-600 font-light">
              Request an appointment with{' '}
              <strong className="font-medium text-clinic-navy">{CLINIC_INFO.doctor.name}</strong>{' '}
              ({CLINIC_INFO.doctor.qualifications}) by completing the enquiry form—or connect
              directly via phone or WhatsApp for immediate slot confirmation.
            </p>

            <div className="mt-9 space-y-4">
              <a
                href={CLINIC_INFO.contact.phoneHref}
                className="flex items-center gap-4 rounded-2xl bg-ivory-100 border border-taupe-200/80 p-5 hover:border-taupe-400 transition-colors"
              >
                <div className="w-11 h-11 rounded-full bg-taupe-500 text-white flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-taupe-600 font-semibold">
                    Call Clinic Directly
                  </p>
                  <p className="text-base font-medium text-clinic-navy mt-0.5">
                    {CLINIC_INFO.contact.phoneDisplay}
                  </p>
                </div>
              </a>

              <a
                href={CLINIC_INFO.contact.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 rounded-2xl bg-ivory-100 border border-taupe-200/80 p-5 hover:border-taupe-400 transition-colors"
              >
                <div className="w-11 h-11 rounded-full bg-clinic-navy text-white flex items-center justify-center shrink-0">
                  <MessageCircle className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-taupe-600 font-semibold">
                    WhatsApp Appointment Desk
                  </p>
                  <p className="text-base font-medium text-clinic-navy mt-0.5">
                    Message on {CLINIC_INFO.contact.phoneRaw}
                  </p>
                </div>
              </a>

              <a
                href={CLINIC_INFO.contact.emailHref}
                className="flex items-center gap-4 rounded-2xl bg-ivory-100 border border-taupe-200/80 p-5 hover:border-taupe-400 transition-colors"
              >
                <div className="w-11 h-11 rounded-full bg-ivory-200 border border-taupe-300 text-clinic-navy flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4 text-taupe-600" />
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-taupe-600 font-semibold">
                    Email Enquiry
                  </p>
                  <p className="text-sm sm:text-base font-medium text-clinic-navy mt-0.5 break-all">
                    {CLINIC_INFO.contact.email}
                  </p>
                </div>
              </a>
            </div>
          </EditorialReveal>

          {/* Right Form Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7"
          >
            <div className="rounded-[28px] bg-ivory-100 border border-taupe-200/90 p-7 sm:p-10 shadow-soft">
              {submitted ? (
                <div className="py-6 text-center max-w-md mx-auto">
                  <div className="w-14 h-14 rounded-full bg-taupe-500 text-white flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h3 className="mt-5 font-editorial text-3xl text-clinic-navy">
                    Appointment Request Prepared
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-stone-600 font-light">
                    Thank you, <strong className="font-medium text-clinic-navy">{form.name}</strong>
                    . Your request for <strong className="font-medium">{form.treatment}</strong> on{' '}
                    <strong className="font-medium">{form.date}</strong> is ready. Send it directly
                    via WhatsApp or Email for immediate confirmation with Dr. A. Tharun Tej&apos;s
                    desk.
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
                      setSubmitted(false);
                      setForm({
                        name: '',
                        phone: '',
                        treatment: TREATMENTS[0].title,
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
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="patient-name"
                        className="block text-[11px] uppercase tracking-[0.18em] font-semibold text-stone-600 mb-2"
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
                        className="w-full rounded-xl border border-taupe-300 bg-white px-4 py-3 text-sm text-clinic-navy placeholder:text-stone-400 focus:border-taupe-600 focus:outline-none focus:ring-2 focus:ring-taupe-400/20"
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs text-red-700">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="patient-phone"
                        className="block text-[11px] uppercase tracking-[0.18em] font-semibold text-stone-600 mb-2"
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
                        className="w-full rounded-xl border border-taupe-300 bg-white px-4 py-3 text-sm text-clinic-navy placeholder:text-stone-400 focus:border-taupe-600 focus:outline-none focus:ring-2 focus:ring-taupe-400/20"
                      />
                      {errors.phone && (
                        <p className="mt-1.5 text-xs text-red-700">{errors.phone}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="preferred-treatment"
                        className="block text-[11px] uppercase tracking-[0.18em] font-semibold text-stone-600 mb-2"
                      >
                        Preferred Treatment
                      </label>
                      <select
                        id="preferred-treatment"
                        value={form.treatment}
                        onChange={(e) => setForm({ ...form, treatment: e.target.value })}
                        className="w-full rounded-xl border border-taupe-300 bg-white px-4 py-3 text-sm text-clinic-navy focus:border-taupe-600 focus:outline-none focus:ring-2 focus:ring-taupe-400/20"
                      >
                        {TREATMENTS.map((t) => (
                          <option key={t.id} value={t.title}>
                            {t.title}
                          </option>
                        ))}
                        <option value="General Check-up / Other">General Check-up / Other</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="preferred-date"
                        className="block text-[11px] uppercase tracking-[0.18em] font-semibold text-stone-600 mb-2"
                      >
                        Preferred Date *
                      </label>
                      <div className="relative">
                        <input
                          id="preferred-date"
                          type="date"
                          min={todayStr}
                          value={form.date}
                          onChange={(e) => {
                            setForm({ ...form, date: e.target.value });
                            if (errors.date) setErrors({ ...errors, date: undefined });
                          }}
                          className="w-full rounded-xl border border-taupe-300 bg-white px-4 py-3 text-sm text-clinic-navy focus:border-taupe-600 focus:outline-none focus:ring-2 focus:ring-taupe-400/20"
                        />
                      </div>
                      {errors.date && (
                        <p className="mt-1.5 text-xs text-red-700">{errors.date}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="patient-message"
                      className="block text-[11px] uppercase tracking-[0.18em] font-semibold text-stone-600 mb-2"
                    >
                      Symptoms or Notes (Optional)
                    </label>
                    <textarea
                      id="patient-message"
                      rows={4}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Briefly describe your dental concern, preferred time slot, or questions..."
                      className="w-full rounded-xl border border-taupe-300 bg-white px-4 py-3 text-sm text-clinic-navy placeholder:text-stone-400 focus:border-taupe-600 focus:outline-none focus:ring-2 focus:ring-taupe-400/20 resize-none"
                    />
                  </div>

                  <div className="pt-2 flex flex-wrap items-center gap-3.5">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-pill bg-clinic-navy px-7 py-3.5 text-xs uppercase tracking-[0.16em] font-semibold text-white hover:bg-taupe-600 transition-all duration-300 shadow-soft"
                    >
                      <Send className="w-3.5 h-3.5 shrink-0" />
                      <span>Submit Request</span>
                    </button>

                    <a
                      href={whatsappPrefillUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-pill border border-taupe-400 bg-white px-6 py-3.5 text-xs uppercase tracking-[0.16em] font-semibold text-clinic-navy hover:border-taupe-600 transition-colors"
                    >
                      <Calendar className="w-3.5 h-3.5 text-taupe-600 shrink-0" />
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
