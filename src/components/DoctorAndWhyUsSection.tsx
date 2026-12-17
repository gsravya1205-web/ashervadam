import React from 'react';
import { motion } from 'framer-motion';
import { Award, CheckCircle2, Mail, MessageCircle, Phone, ShieldCheck, Sparkles } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';
import { EditorialReveal } from './MotionPrimitives';

const WHY_US_ITEMS = [
  {
    number: '01',
    title: 'Specialist-Led Endodontics & Aesthetics',
    body: 'Treatments are led directly by Dr. A. Tharun Tej, BDS, FAGE—a Root Canal Specialist & Cosmetic Dental Surgeon.',
  },
  {
    number: '02',
    title: '3+ Years of Hands-On Clinical Experience',
    body: 'Grounded clinical judgment across restorative care, single-tooth preservation, implant planning, and cosmetic smiles.',
  },
  {
    number: '03',
    title: 'Transparent, Ethical Recommendations',
    body: 'Clear discussion of clinical findings and treatment alternatives with zero unnecessary procedures.',
  },
  {
    number: '04',
    title: 'Direct Access & Responsive Follow-Up',
    body: 'Reach our clinic directly via phone or WhatsApp for pre-visit questions, scheduling, and post-treatment support.',
  },
];

export const DoctorAndWhyUsSection: React.FC = () => {
  return (
    <section
      id="doctor"
      className="relative py-12 sm:py-14 lg:py-16 bg-ivory-100 border-t border-taupe-200/70 overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* Doctor Profile Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Left Visual Frame */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 relative"
          >
            <div className="relative max-w-[360px] sm:max-w-[440px] mx-auto">
              {/* Warm taupe layered offset backdrop */}
              <div
                aria-hidden="true"
                className="absolute -bottom-3 -right-3 sm:-bottom-5 sm:-right-5 w-full h-full rounded-tl-[56px] rounded-br-[56px] sm:rounded-tl-[90px] sm:rounded-br-[90px] bg-taupe-400/35 -z-10"
              />

              <div className="relative overflow-hidden rounded-tl-[56px] rounded-br-[56px] sm:rounded-tl-[90px] sm:rounded-br-[90px] rounded-tr-2xl rounded-bl-2xl bg-clinic-navy shadow-soft aspect-[4/4.5] sm:aspect-[4/4.8]">
                <img
                  src="/images/dr-tharun-tej.jpg"
                  alt="Dr. A. Tharun Tej (BDS, FAGE), Root Canal Specialist & Cosmetic Dental Surgeon"
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-clinic-navy/95 via-clinic-navy/60 to-transparent" />

                {/* Clean Monogram & Verified Registration Overlay */}
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7 text-white">
                  <div className="inline-flex items-center gap-2 rounded-pill bg-white/15 backdrop-blur-md border border-white/25 px-3 py-1 text-[10px] sm:text-[11px] uppercase tracking-[0.16em]">
                    <ShieldCheck className="w-3.5 h-3.5 text-taupe-200" />
                    <span>Regd. No: {CLINIC_INFO.doctor.registrationNumber}</span>
                  </div>
                  <h3 className="mt-2.5 sm:mt-3 font-editorial text-2xl sm:text-3xl font-semibold">
                    {CLINIC_INFO.doctor.name}
                  </h3>
                  <p className="text-[11px] sm:text-xs uppercase tracking-[0.16em] font-medium text-taupe-200 mt-1">
                    {CLINIC_INFO.doctor.qualifications} · {CLINIC_INFO.doctor.experience}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Doctor Biography & Credentials */}
          <div className="lg:col-span-7">
            <EditorialReveal>
              <span className="text-[11px] uppercase tracking-[0.22em] text-taupe-700 font-semibold">
                Meet Your Specialist
              </span>
              <h2 className="mt-2 font-editorial text-2xl sm:text-3xl lg:text-[2.2rem] text-clinic-navy font-semibold">
                {CLINIC_INFO.doctor.name}
              </h2>
              <p className="mt-1.5 text-sm font-semibold text-taupe-700 tracking-wide">
                {CLINIC_INFO.doctor.qualifications} — {CLINIC_INFO.doctor.role}
              </p>

              <p className="mt-4 text-sm sm:text-[15px] leading-[1.75] text-stone-700 font-normal">
                With <strong className="font-semibold text-clinic-navy">3+ years</strong> of dedicated
                clinical experience, {CLINIC_INFO.doctor.name} leads{' '}
                <strong className="font-semibold text-clinic-navy">{CLINIC_INFO.name}</strong> with a
                focus on conservative tooth preservation, precise root canal therapy, implant
                restorations, and refined cosmetic smile work.
              </p>

              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-2xl bg-white border border-taupe-200/80 p-5">
                  <div className="flex items-center gap-2.5 text-clinic-navy font-semibold text-sm">
                    <Award className="w-4 h-4 text-taupe-600" />
                    <span>Qualifications</span>
                  </div>
                  <p className="mt-2 text-sm text-stone-700 font-normal">
                    BDS, FAGE (Fellowship of the Academy of General Education)
                  </p>
                </div>

                <div className="rounded-2xl bg-white border border-taupe-200/80 p-5">
                  <div className="flex items-center gap-2.5 text-clinic-navy font-semibold text-sm">
                    <Sparkles className="w-4 h-4 text-taupe-600" />
                    <span>Core Focus</span>
                  </div>
                  <p className="mt-2 text-sm text-stone-700 font-normal">
                    Root Canal Specialist &amp; Cosmetic Dental Surgeon
                  </p>
                </div>
              </div>

              <div className="mt-7 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
                <a
                  href="#appointment"
                  className="inline-flex items-center justify-center gap-2.5 rounded-pill bg-clinic-navy px-7 py-3.5 text-xs uppercase tracking-[0.16em] font-semibold text-white hover:bg-taupe-600 transition-colors"
                >
                  <span>Consult Dr. Tharun Tej</span>
                </a>
                <a
                  href={CLINIC_INFO.contact.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-pill border border-taupe-400 bg-white px-6 py-3.5 text-xs uppercase tracking-[0.16em] font-semibold text-clinic-navy hover:border-taupe-600 transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-taupe-600" />
                  <span>Message Clinic</span>
                </a>
                <a
                  href={CLINIC_INFO.contact.emailHref}
                  className="inline-flex items-center justify-center sm:justify-start gap-2 text-xs text-stone-600 hover:text-clinic-navy transition-colors px-2 py-1 break-all"
                >
                  <Mail className="w-4 h-4 text-taupe-500 shrink-0" />
                  <span>{CLINIC_INFO.contact.email}</span>
                </a>
              </div>
            </EditorialReveal>
          </div>
        </div>

        {/* Why Choose Us Band */}
        <div id="why-us" className="mt-12 sm:mt-16 pt-10 sm:pt-12 border-t border-taupe-300/60">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 items-start">
            <EditorialReveal className="lg:col-span-4">
              <span className="text-[11px] uppercase tracking-[0.22em] text-taupe-700 font-semibold">
                Why Choose Us
              </span>
              <h2 className="mt-2 font-editorial text-2xl sm:text-3xl lg:text-[2.1rem] text-clinic-navy font-semibold">
                Built on Trust, Precision &amp; Calm Care
              </h2>
              <p className="mt-3.5 text-sm sm:text-[14.5px] leading-[1.7] text-stone-700 font-normal">
                Every detail at Aseervadam&apos;s is thoughtfully organised around clinical hygiene,
                unhurried explanations, and long-term oral health.
              </p>

              <div className="mt-6 flex items-center gap-3 text-sm text-clinic-navy font-medium">
                <CheckCircle2 className="w-4 h-4 text-taupe-600 shrink-0" />
                <span>Direct consultation: {CLINIC_INFO.contact.phoneDisplay}</span>
              </div>
              <a
                href={CLINIC_INFO.contact.phoneHref}
                className="mt-5 inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-semibold text-taupe-700 hover:text-clinic-navy transition-colors"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Call Clinic Desk</span>
              </a>
            </EditorialReveal>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              {WHY_US_ITEMS.map((item, idx) => (
                <motion.div
                  key={item.number}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.65, delay: idx * 0.08 }}
                  className="rounded-2xl sm:rounded-3xl bg-white border border-taupe-200/80 p-5 sm:p-7 hover:border-taupe-400 transition-colors"
                >
                  <span className="font-editorial text-3xl font-semibold text-taupe-500">{item.number}</span>
                  <h3 className="mt-3 font-editorial text-2xl text-clinic-navy font-semibold">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-[1.75] text-stone-700 font-normal">
                    {item.body}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
