import React from 'react';
import { motion } from 'framer-motion';
import { CLINIC_INFO, COMMITMENT_PILLARS } from '../data/clinicData';
import { EditorialReveal, OrganicStoneBackdropSvg } from './MotionPrimitives';

export const LifestyleAndAboutSection: React.FC = () => {
  return (
    <>
      {/* Full-Width Lifestyle Smiles Band (reference video 00:05-00:07) */}
      <section className="relative w-full bg-ivory-100 overflow-hidden">
        <div className="relative max-w-[1440px] mx-auto">
          <motion.div
            initial={{ opacity: 0.85, scale: 1.03 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            className="relative aspect-[16/8.2] sm:aspect-[16/7] max-h-[560px] w-full overflow-hidden"
          >
            <img
              src="/images/lifestyle-smiles.jpg"
              alt="Happy Indian father and child smiling comfortably after dental care"
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-ivory-100/20" />
          </motion.div>
        </div>
      </section>

      {/* Editorial About & Practice Commitment Band (reference video 00:07-00:10) */}
      <section id="about" className="relative py-20 lg:py-28 bg-white overflow-hidden">
        {/* Soft warm-stone organic curves framing the reading column */}
        <OrganicStoneBackdropSvg className="absolute top-10 -left-56 w-[620px] opacity-55" />
        <OrganicStoneBackdropSvg className="absolute bottom-0 -right-52 w-[660px] opacity-60" />

        <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-8">
          <EditorialReveal>
            <span className="text-[11px] uppercase tracking-[0.22em] text-taupe-600 font-semibold">
              About Our Clinic
            </span>
            <h2 className="mt-2 font-editorial text-4xl sm:text-5xl text-clinic-navy font-normal">
              Welcome to {CLINIC_INFO.brandShort} Dental Care
            </h2>
            <p className="mt-5 text-[15.5px] sm:text-base leading-[1.85] text-stone-600 font-light">
              {CLINIC_INFO.doctor.bio} Whether you are visiting for relief from acute tooth pain,
              looking to restore a missing tooth with dental implants, or seeking subtle cosmetic
              enhancements, our goal is simple: to care for your smile with skill, patience, and
              sincerity.
            </p>
          </EditorialReveal>

          <EditorialReveal delay={0.1} className="mt-14">
            <h3 className="font-editorial text-3xl sm:text-4xl text-clinic-navy font-normal">
              Our Commitment to Every Patient
            </h3>
            <p className="mt-3 text-[15px] leading-[1.8] text-stone-500 font-light">
              At {CLINIC_INFO.name}, every visit is guided by four core principles:
            </p>

            <ul className="mt-6 space-y-4">
              {COMMITMENT_PILLARS.map((item) => (
                <li
                  key={item.title}
                  className="flex items-start gap-3.5 text-[15px] leading-[1.8] text-stone-600 font-light"
                >
                  <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-taupe-500 shrink-0" />
                  <span>
                    <strong className="font-semibold text-clinic-navy">{item.title}:</strong>{' '}
                    {item.text}
                  </span>
                </li>
              ))}
            </ul>
          </EditorialReveal>

          <EditorialReveal delay={0.16} className="mt-14">
            <h3 className="font-editorial text-3xl sm:text-4xl text-clinic-navy font-normal">
              Patient-Centred Care Focused on Your Comfort
            </h3>
            <p className="mt-4 text-[15.5px] leading-[1.85] text-stone-600 font-light">
              We understand that dental anxiety is real—especially around root canal procedures or
              restorative work. Before beginning any step, Dr. A. Tharun Tej explains the diagnosis
              plainly, walks through suitable options without pressure, and keeps your comfort at the
              centre of the appointment.
            </p>
          </EditorialReveal>
        </div>
      </section>
    </>
  );
};
