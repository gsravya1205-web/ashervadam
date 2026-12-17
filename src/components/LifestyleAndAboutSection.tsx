import React from 'react';
import { CLINIC_INFO, COMMITMENT_PILLARS } from '../data/clinicData';
import { EditorialReveal, OrganicStoneBackdropSvg } from './MotionPrimitives';

export const LifestyleAndAboutSection: React.FC = () => {
  return (
    <section
      id="about"
      className="relative py-12 sm:py-14 lg:py-16 bg-white border-t border-taupe-200/70 overflow-hidden"
    >
        {/* Soft warm-stone organic curves framing the reading column */}
        <OrganicStoneBackdropSvg className="absolute top-10 -left-56 w-[560px] opacity-45" />
        <OrganicStoneBackdropSvg className="absolute bottom-0 -right-52 w-[600px] opacity-50" />

        <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Concise Clinic Overview */}
            <EditorialReveal className="lg:col-span-5">
              <span className="inline-flex items-center gap-2 rounded-pill bg-ivory-200/90 border border-taupe-300/70 px-3.5 py-1 text-[10.5px] uppercase tracking-[0.2em] text-taupe-700 font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-taupe-500" />
                About Our Clinic
              </span>
              <h2 className="mt-3.5 font-editorial text-2xl sm:text-3xl lg:text-[2.15rem] text-clinic-navy font-semibold leading-[1.15]">
                Welcome to {CLINIC_INFO.brandShort}{' '}
                <span className="italic font-medium text-taupe-700">Dental Care</span>
              </h2>
              <p className="mt-4 text-sm sm:text-[15px] leading-[1.75] text-stone-700 font-normal">
                Led by{' '}
                <strong className="font-semibold text-clinic-navy">{CLINIC_INFO.doctor.name}</strong>{' '}
                ({CLINIC_INFO.doctor.qualifications}), our practice delivers calm, transparent care
                across root canal therapy, dental implants, and cosmetic smile design.
              </p>
              <p className="mt-3 text-sm leading-[1.7] text-stone-600 font-normal">
                Before any step, we explain your diagnosis clearly and pace every visit around your
                comfort—never rushing or recommending unnecessary work.
              </p>
            </EditorialReveal>

            {/* 4 Key Commitments in a Scannable 2x2 Grid */}
            <EditorialReveal delay={0.08} className="lg:col-span-7">
              <p className="text-[11px] uppercase tracking-[0.2em] text-taupe-700 font-semibold mb-4">
                Our Commitment to Every Patient
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {COMMITMENT_PILLARS.map((item, idx) => (
                  <div
                    key={item.title}
                    className="rounded-2xl bg-ivory-50/85 border border-taupe-200/90 border-t-[2.5px] border-t-taupe-500/80 p-5 shadow-[0_8px_24px_-14px_rgba(27,45,69,0.1)]"
                  >
                    <span className="font-editorial text-xl font-semibold text-taupe-600">
                      0{idx + 1}
                    </span>
                    <h3 className="mt-1.5 font-editorial text-xl font-semibold text-clinic-navy">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-[13.5px] leading-relaxed text-stone-700 font-normal">
                      {item.text}
                    </p>
                  </div>
                ))}
              </div>
            </EditorialReveal>
          </div>
        </div>
      </section>
  );
};
