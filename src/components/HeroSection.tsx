import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Phone,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';

const QUICK_SERVICES = [
  { label: 'Root Canals', price: '₹3,250+', href: '#treatments' },
  { label: 'Dental Implants', price: '₹27,500+', href: '#treatments' },
  { label: 'Teeth Whitening', price: '₹7,500', href: '#pricing' },
];

export const HeroSection: React.FC = () => {
  return (
    <section
      id="home"
      className="relative pt-20 pb-10 sm:pt-24 sm:pb-12 lg:pt-24 lg:pb-14 overflow-hidden bg-gradient-to-b from-ivory-100 via-ivory-50 to-ivory-100 flex items-center"
    >
      {/* Background Architectural Curves & Ambient Warm Glow */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <div className="absolute -top-32 -right-24 w-[420px] sm:w-[620px] h-[420px] sm:h-[620px] rounded-full bg-[#EAE2D6]/75 blur-3xl" />
        <div className="absolute bottom-0 -left-24 w-[320px] sm:w-[460px] h-[320px] sm:h-[460px] rounded-full bg-taupe-200/35 blur-3xl" />

        <svg
          viewBox="0 0 1440 700"
          fill="none"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full"
        >
          <motion.path
            d="M-80 540 C 260 660, 540 310, 920 430 C 1200 520, 1340 300, 1520 350"
            stroke="#B59E82"
            strokeOpacity="0.38"
            strokeWidth="1.5"
            pathLength={1}
            strokeDasharray="1"
            initial={{ strokeDashoffset: 1 }}
            animate={{ strokeDashoffset: 0 }}
            transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
          />
          <motion.path
            d="M-60 585 C 290 695, 580 355, 960 475 C 1240 560, 1370 355, 1540 395"
            stroke="#C9BCA9"
            strokeOpacity="0.3"
            strokeWidth="1.1"
            pathLength={1}
            strokeDasharray="1"
            initial={{ strokeDashoffset: 1 }}
            animate={{ strokeDashoffset: 0 }}
            transition={{ duration: 2.1, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          />
        </svg>
      </div>

      <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-8 lg:px-12 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Editorial Value Proposition */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2 rounded-2xl sm:rounded-pill border border-taupe-300/80 bg-white/95 px-3 py-1 mb-4 shadow-sm max-w-full"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-taupe-500 shrink-0" />
              <span className="text-[9.5px] sm:text-[10px] uppercase tracking-[0.1em] sm:tracking-[0.15em] font-semibold text-taupe-700 leading-snug">
                {CLINIC_INFO.name}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="font-editorial text-[1.85rem] sm:text-[2.35rem] lg:text-[2.65rem] leading-[1.12] font-semibold text-clinic-navy tracking-[-0.02em] text-balance"
            >
              Thoughtful Dentistry,{' '}
              <span className="italic font-medium text-taupe-700">Crafted</span> Around Your
              Comfort.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="mt-3.5 text-[13.5px] sm:text-[14.5px] leading-[1.68] text-stone-700 max-w-lg font-normal"
            >
              Led by{' '}
              <strong className="font-semibold text-clinic-navy">
                {CLINIC_INFO.doctor.name} ({CLINIC_INFO.doctor.qualifications})
              </strong>
              , our multi-speciality clinic delivers calm root canal care, lifelike dental
              implants, and natural smile design with transparent diagnosis and pricing.
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 sm:mt-7 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3"
            >
              <a
                href="#appointment"
                className="group inline-flex items-center justify-center gap-2.5 rounded-pill bg-clinic-navy px-6 py-3.5 text-[11.5px] uppercase tracking-[0.16em] font-semibold text-white hover:bg-taupe-600 transition-all duration-300 shadow-soft"
              >
                <Calendar className="w-4 h-4 text-taupe-300 group-hover:text-white transition-colors" />
                <span>Book Appointment</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href="#pricing"
                className="inline-flex items-center justify-center gap-2 rounded-pill border border-taupe-400 bg-white/95 px-5 py-3.5 text-[11.5px] uppercase tracking-[0.16em] font-semibold text-clinic-navy hover:bg-ivory-200 hover:border-taupe-600 transition-colors"
              >
                <span>View Price List</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-taupe-700" />
              </a>

              <a
                href={CLINIC_INFO.contact.phoneHref}
                className="inline-flex items-center justify-center sm:justify-start gap-2 px-2 py-2.5 text-xs tracking-[0.06em] font-semibold text-clinic-navy hover:text-taupe-700 transition-colors"
              >
                <Phone className="w-4 h-4 text-taupe-600 shrink-0" />
                <span>{CLINIC_INFO.contact.phoneDisplay}</span>
              </a>
            </motion.div>

            {/* Verified Clinical Credentials Strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.75, delay: 0.36 }}
              className="mt-6 pt-5 border-t border-taupe-300/60 grid grid-cols-3 gap-3 sm:gap-5 max-w-md"
            >
              <div>
                <p className="text-[10px] uppercase tracking-[0.14em] text-taupe-700 font-semibold">
                  Consultation
                </p>
                <p className="font-editorial text-lg sm:text-xl font-semibold text-clinic-navy mt-0.5">
                  ₹350
                </p>
                <p className="text-[11px] text-stone-600">Transparent fees</p>
              </div>
              <div className="border-l border-taupe-300/60 pl-3 sm:pl-4">
                <p className="text-[10px] uppercase tracking-[0.14em] text-taupe-700 font-semibold">
                  Experience
                </p>
                <p className="font-editorial text-lg sm:text-xl font-semibold text-clinic-navy mt-0.5">
                  3+ Years
                </p>
                <p className="text-[11px] text-stone-600">Endodontics &amp; Care</p>
              </div>
              <div className="border-l border-taupe-300/60 pl-3 sm:pl-4">
                <p className="text-[10px] uppercase tracking-[0.14em] text-taupe-700 font-semibold">
                  Regd. No.
                </p>
                <p className="font-editorial text-lg sm:text-xl font-semibold text-clinic-navy mt-0.5 flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-taupe-600 shrink-0 hidden sm:inline" />
                  <span>{CLINIC_INFO.doctor.registrationNumber}</span>
                </p>
                <p className="text-[11px] text-stone-600">Verified Surgeon</p>
              </div>
            </motion.div>
          </div>

          {/* Right Layered Editorial Clinic & Doctor Showcase */}
          <div className="lg:col-span-6 relative flex justify-center lg:justify-end">
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-[380px] sm:max-w-[460px] mx-auto lg:mx-0"
            >
              {/* Soft champagne-taupe rounded arch behind portrait */}
              <div
                aria-hidden="true"
                className="hidden sm:block absolute -top-5 -right-5 w-52 h-64 rounded-tl-[72px] rounded-br-[72px] bg-taupe-400/25 -z-10"
              />

              {/* Main Patient Smile Frame */}
              <div className="relative overflow-hidden rounded-tl-[56px] sm:rounded-tl-[84px] rounded-br-[56px] sm:rounded-br-[84px] rounded-tr-2xl rounded-bl-2xl shadow-[0_24px_60px_-18px_rgba(27,45,69,0.2)] bg-ivory-200 aspect-[4/4.3]">
                <img
                  src="/images/triptych-smile.jpg"
                  alt="Healthy natural patient smile at Aseervadam's Multi Speciality Dental Care"
                  className="w-full h-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-clinic-navy/55 via-transparent to-clinic-navy/10" />

                {/* Top-right Care Badge */}
                <div className="absolute top-4 right-4 inline-flex items-center gap-1.5 rounded-pill bg-white/95 backdrop-blur-md px-3 py-1.5 text-[10px] uppercase tracking-[0.15em] font-semibold text-clinic-navy shadow-sm">
                  <Sparkles className="w-3 h-3 text-taupe-600" />
                  <span>Pain-Conscious Care</span>
                </div>
              </div>

              {/* Floating Lead Doctor Pill (stacked cleanly on < sm, overlapping top-left on sm+) */}
              <motion.a
                href="#doctor"
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, delay: 0.32 }}
                className="mt-3 sm:mt-0 sm:absolute sm:top-6 sm:-left-10 flex items-center gap-3 rounded-2xl bg-white/95 backdrop-blur-md border border-taupe-200/95 p-3 pr-4 shadow-[0_14px_34px_-12px_rgba(27,45,69,0.18)] hover:border-taupe-500 transition-colors"
              >
                <img
                  src="/images/dr-tharun-tej.jpg"
                  alt={CLINIC_INFO.doctor.name}
                  className="w-11 h-11 rounded-full object-cover object-top border-2 border-taupe-300 shrink-0"
                />
                <div className="min-w-0">
                  <p className="text-[10px] uppercase tracking-[0.15em] font-semibold text-taupe-700">
                    Lead Specialist
                  </p>
                  <p className="font-editorial text-base font-semibold text-clinic-navy leading-tight truncate">
                    {CLINIC_INFO.doctor.name}
                  </p>
                  <p className="text-[11px] text-stone-600 truncate">
                    {CLINIC_INFO.doctor.qualifications} · Root Canal &amp; Cosmetic
                  </p>
                </div>
              </motion.a>

              {/* Floating Quick Rates & Treatments Navy Card */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.42 }}
                className="mt-3 sm:mt-0 sm:absolute sm:-bottom-5 sm:-left-8 sm:w-[270px] rounded-2xl bg-clinic-navy/95 backdrop-blur-md border border-white/15 p-4 text-white shadow-[0_20px_45px_-16px_rgba(15,28,46,0.55)]"
              >
                <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-white/15">
                  <span className="text-[10px] uppercase tracking-[0.18em] font-semibold text-taupe-300">
                    Popular Care
                  </span>
                  <a
                    href="#pricing"
                    className="inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.14em] font-semibold text-ivory-100 hover:text-taupe-300 transition-colors"
                  >
                    <span>All Fees</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                </div>
                <ul className="mt-2.5 space-y-1.5">
                  {QUICK_SERVICES.map((item) => (
                    <li key={item.label}>
                      <a
                        href={item.href}
                        className="flex items-center justify-between text-xs hover:text-taupe-300 transition-colors"
                      >
                        <span className="text-ivory-100/95">{item.label}</span>
                        <span className="font-semibold text-taupe-300 tabular-nums">
                          {item.price}
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
