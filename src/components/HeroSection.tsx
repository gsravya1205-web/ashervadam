import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Calendar, MessageCircle, Phone, ShieldCheck } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';

export const HeroSection: React.FC = () => {
  return (
    <section
      id="home"
      className="relative min-h-[92vh] pt-28 pb-16 lg:pt-32 lg:pb-24 overflow-hidden bg-ivory-100 flex items-center"
    >
      {/* Background Organic Architecture inspired by reference video */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        {/* Soft warm stone organic shape top-right */}
        <svg
          viewBox="0 0 900 820"
          fill="none"
          className="absolute -top-24 -right-28 w-[680px] lg:w-[880px] h-auto opacity-85"
        >
          <path
            d="M210 40 C 420 -40, 740 40, 860 240 C 970 430, 880 710, 620 780 C 370 845, 90 710, 35 490 C -15 290, 20 110, 210 40 Z"
            fill="#EAE5DC"
          />
        </svg>

        {/* Sweeping signature champagne-taupe contour curves */}
        <svg
          viewBox="0 0 1440 700"
          fill="none"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full"
        >
          <motion.path
            d="M-80 540 C 260 660, 540 310, 920 430 C 1200 520, 1340 300, 1520 350"
            stroke="#B59E82"
            strokeOpacity="0.45"
            strokeWidth="1.5"
            pathLength={1}
            strokeDasharray="1"
            initial={{ strokeDashoffset: 1 }}
            animate={{ strokeDashoffset: 0 }}
            transition={{ duration: 1.9, ease: [0.22, 1, 0.36, 1] }}
          />
          <motion.path
            d="M-60 585 C 290 695, 580 355, 960 475 C 1240 560, 1370 355, 1540 395"
            stroke="#C9BCA9"
            strokeOpacity="0.38"
            strokeWidth="1.1"
            pathLength={1}
            strokeDasharray="1"
            initial={{ strokeDashoffset: 1 }}
            animate={{ strokeDashoffset: 0 }}
            transition={{ duration: 2.2, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          />
        </svg>
      </div>

      <div className="relative z-10 max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Editorial Typography Column */}
          <div className="lg:col-span-6 xl:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2.5 rounded-pill border border-taupe-300/80 bg-ivory-50/90 px-4 py-1.5 mb-7"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-taupe-500" />
              <span className="text-[11px] uppercase tracking-[0.2em] font-medium text-taupe-700">
                Multi Speciality Dental Care &amp; Implant Center
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="font-editorial text-[2.65rem] sm:text-5xl lg:text-[3.7rem] xl:text-[4.15rem] leading-[1.06] font-normal text-clinic-navy tracking-[-0.015em] text-balance"
            >
              Precision Dentistry,{' '}
              <span className="italic font-normal text-taupe-600">Thoughtfully</span>{' '}
              Crafted Around Your Comfort.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 text-base sm:text-[17px] leading-[1.75] text-stone-600 max-w-xl font-light"
            >
              At <strong className="font-medium text-clinic-navy">{CLINIC_INFO.name}</strong>,{' '}
              <strong className="font-medium text-clinic-navy">{CLINIC_INFO.doctor.name}</strong>{' '}
              ({CLINIC_INFO.doctor.qualifications}) combines calm, unhurried care with focused
              expertise in root canal therapy, cosmetic dentistry, and dental implants.
            </motion.p>

            {/* Primary & Direct Contact CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
              className="mt-9 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#appointment"
                className="group inline-flex items-center gap-3 rounded-pill bg-clinic-navy px-7 py-4 text-xs uppercase tracking-[0.18em] font-semibold text-white hover:bg-taupe-600 transition-all duration-300 shadow-soft"
              >
                <Calendar className="w-4 h-4 text-taupe-300 group-hover:text-white transition-colors" />
                <span>Book Appointment</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href={CLINIC_INFO.contact.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2.5 rounded-pill border border-taupe-400 bg-ivory-50/90 px-6 py-4 text-xs uppercase tracking-[0.16em] font-semibold text-clinic-navy hover:bg-taupe-500 hover:text-white hover:border-taupe-500 transition-all duration-300"
              >
                <MessageCircle className="w-4 h-4 text-taupe-600" />
                <span>WhatsApp</span>
              </a>

              <a
                href={CLINIC_INFO.contact.phoneHref}
                className="inline-flex items-center gap-2 px-3 py-3 text-xs uppercase tracking-[0.14em] font-semibold text-stone-600 hover:text-clinic-navy transition-colors"
              >
                <Phone className="w-4 h-4 text-taupe-500" />
                <span>{CLINIC_INFO.contact.phoneRaw}</span>
              </a>
            </motion.div>

            {/* Verified Clinical Credentials Strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.85, delay: 0.48 }}
              className="mt-12 pt-7 border-t border-taupe-300/60 grid grid-cols-1 sm:grid-cols-3 gap-5 max-w-xl"
            >
              <div>
                <p className="text-[11px] uppercase tracking-[0.18em] text-taupe-600 font-medium">
                  Lead Clinician
                </p>
                <p className="text-sm font-medium text-clinic-navy mt-1">
                  {CLINIC_INFO.doctor.name}
                </p>
                <p className="text-xs text-stone-500 mt-0.5">{CLINIC_INFO.doctor.qualifications}</p>
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-[0.18em] text-taupe-600 font-medium">
                  Clinical Practice
                </p>
                <p className="text-sm font-medium text-clinic-navy mt-1">3+ Years Experience</p>
                <p className="text-xs text-stone-500 mt-0.5">Endodontics &amp; Cosmetic Care</p>
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-[0.18em] text-taupe-600 font-medium">
                  Verified Regd.
                </p>
                <p className="text-sm font-medium text-clinic-navy mt-1 flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-taupe-500" />
                  No. {CLINIC_INFO.doctor.registrationNumber}
                </p>
                <p className="text-xs text-stone-500 mt-0.5">Registered Dental Surgeon</p>
              </div>
            </motion.div>
          </div>

          {/* Right Layered Organic Image Composition */}
          <div className="lg:col-span-6 xl:col-span-6 relative flex justify-center lg:justify-end">
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.95, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-[540px]"
            >
              {/* Solid champagne-taupe organic arch behind hero frame */}
              <div
                aria-hidden="true"
                className="absolute -top-6 -left-6 sm:-left-10 w-56 h-72 rounded-[44%_56%_62%_38%/48%_44%_56%_52%] bg-taupe-400/75 -z-10"
              />

              {/* Main Architectural Clinic Frame */}
              <div className="relative overflow-hidden rounded-tl-[110px] rounded-br-[110px] rounded-tr-2xl rounded-bl-2xl shadow-soft bg-ivory-200 aspect-[4/4.6]">
                <img
                  src="/images/triptych-forms.jpg"
                  alt="Modern sterile dental treatment suite at Aseervadam's Dental Care"
                  className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-clinic-navy/30 via-transparent to-transparent" />
              </div>

              {/* Floating Secondary Patient Smile Portrait Mask */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.85, delay: 0.45 }}
                className="hidden sm:block absolute -bottom-7 -left-10 w-44 md:w-48 rounded-2xl overflow-hidden border-[5px] border-ivory-100 shadow-soft bg-ivory-50"
              >
                <img
                  src="/images/triptych-smile.jpg"
                  alt="Confident healthy patient smile"
                  className="w-full aspect-[4/4.2] object-cover object-top"
                />
              </motion.div>

              {/* Floating Editorial Consultation Badge */}
              <motion.a
                href="#appointment"
                initial={{ opacity: 0, y: -14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.55 }}
                className="absolute bottom-6 right-5 sm:-right-5 bg-ivory-50/95 backdrop-blur-md border border-taupe-300/80 rounded-2xl px-5 py-3.5 shadow-soft hover:border-taupe-500 transition-colors"
              >
                <p className="text-[10px] uppercase tracking-[0.2em] text-taupe-600 font-semibold">
                  Direct Enquiry
                </p>
                <p className="text-sm font-medium text-clinic-navy mt-0.5">
                  Root Canal · Implants · Smile Care
                </p>
              </motion.a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
