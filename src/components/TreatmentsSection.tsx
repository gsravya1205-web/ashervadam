import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import { CLINIC_INFO, CLINIC_SERVICE_GROUPS, TREATMENTS, TreatmentItem } from '../data/clinicData';
import { EditorialReveal, OrganicLeftArchSvg, OrganicStoneBackdropSvg } from './MotionPrimitives';
import { ServiceDentalIcon } from './ServiceDentalIcon';

export const TreatmentsSection: React.FC = () => {
  const [selectedTreatment, setSelectedTreatment] = useState<TreatmentItem>(TREATMENTS[0]);

  const selectServiceFromDirectory = (treatmentId: string) => {
    const matched = TREATMENTS.find((t) => t.id === treatmentId);
    if (matched) {
      setSelectedTreatment(matched);
    }
    const el = document.getElementById('treatment-detail-card');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  };

  return (
    <section
      id="treatments"
      className="relative py-10 sm:py-12 bg-ivory-100 border-t border-taupe-200/70 overflow-hidden"
    >
      {/* Left Organic Taupe Arch & White Contour Lines */}
      <OrganicLeftArchSvg className="absolute top-4 -left-16 sm:left-0 w-[220px] sm:w-[300px] lg:w-[350px] h-auto z-0" />

      {/* Right Soft Warm-Stone Backdrop Shape */}
      <OrganicStoneBackdropSvg className="absolute top-20 -right-24 w-[460px] lg:w-[640px] h-auto z-0" />

      <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* Top Asymmetric Editorial Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Framed Image */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4 relative"
          >
            <div className="relative overflow-hidden shadow-soft bg-white rounded-2xl aspect-[4/3] max-w-[340px] mx-auto lg:mx-0">
              <img
                src="/images/treatments-consultation.jpg"
                alt="Patient admiring dental care results with mirror at Aseervadam's Dental"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </motion.div>

          {/* Right Featured Services Summary */}
          <div className="lg:col-span-8 lg:pl-4">
            <EditorialReveal>
              <span className="text-[10.5px] uppercase tracking-[0.2em] text-taupe-700 font-semibold">
                Comprehensive Dental Specialties
              </span>
              <h2 className="mt-1.5 font-editorial text-2xl sm:text-3xl lg:text-[2.1rem] font-semibold text-clinic-navy">
                Featured Treatments
              </h2>
              <p className="mt-2.5 text-sm leading-[1.65] text-stone-700 max-w-xl font-normal">
                Led by Dr. A. Tharun Tej (BDS, FAGE), our clinic provides specialist endodontic,
                implant, laser, cosmetic, and family dental care under one roof.
              </p>
            </EditorialReveal>

            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 max-w-lg">
              {TREATMENTS.slice(0, 4).map((item) => {
                const isActive = selectedTreatment.id === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => selectServiceFromDirectory(item.id)}
                    className={`group flex items-center gap-3 text-left py-1.5 transition-colors ${
                      isActive ? 'text-clinic-navy font-semibold' : 'text-stone-700 font-medium hover:text-clinic-navy'
                    }`}
                  >
                    <span
                      className={`w-6 h-6 rounded-full border flex items-center justify-center shrink-0 transition-all duration-300 ${
                        isActive
                          ? 'bg-taupe-500 border-taupe-500 text-white'
                          : 'border-taupe-400 text-taupe-500 group-hover:border-taupe-600'
                      }`}
                    >
                      <Check className="w-3.5 h-3.5 stroke-[2]" />
                    </span>
                    <span className="text-[14.5px]">{item.shortTitle}</span>
                  </button>
                );
              })}
            </div>

            <div className="mt-5 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
              <a
                href="#appointment"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-pill border border-taupe-400 bg-white/75 px-6 py-3 text-[11px] uppercase tracking-[0.18em] font-semibold text-taupe-700 hover:bg-taupe-500 hover:text-white hover:border-taupe-500 transition-all duration-300"
              >
                <span>Book a Consultation</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Treatments at Aseervadam's — Curated 12-Service Visual Grid */}
        <div className="mt-10 pt-8 border-t border-taupe-300/60">
          <EditorialReveal className="text-center max-w-2xl mx-auto mb-6">
            <span className="text-[10.5px] uppercase tracking-[0.2em] text-taupe-700 font-semibold">
              Our Services
            </span>
            <h3 className="mt-1 font-editorial text-2xl sm:text-3xl font-semibold text-clinic-navy">
              Treatments at {CLINIC_INFO.brandShort} Dental
            </h3>
            <p className="mt-1.5 text-xs sm:text-sm text-stone-600 font-normal">
              Tap any treatment card below for quick details.
            </p>
          </EditorialReveal>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3.5 sm:gap-4 items-stretch">
            {CLINIC_SERVICE_GROUPS.flatMap((group) => group.items).map((service, idx) => {
              const isSelected = selectedTreatment.id === service.treatmentId;
              const objectPositionClass =
                service.name === 'Teeth cleaning'
                  ? 'object-right'
                  : service.name === 'Cosmetic procedures' ||
                      service.name === 'Teeth whitening' ||
                      service.name === 'Paediatrics' ||
                      service.name === 'Extractions' ||
                      service.name === 'Emergency care'
                    ? 'object-[50%_25%]'
                    : 'object-center';

              return (
                <motion.button
                  key={service.name}
                  type="button"
                  onClick={() => selectServiceFromDirectory(service.treatmentId)}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.04,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={{
                    y: -3,
                    transition: { type: 'spring', stiffness: 360, damping: 24 },
                  }}
                  whileTap={{ scale: 0.98 }}
                  className={`group relative h-full overflow-hidden rounded-xl bg-white border flex flex-col justify-start items-stretch text-center transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-clinic-navy ${
                    isSelected
                      ? 'border-taupe-600 ring-1 ring-inset ring-taupe-500/70 shadow-[0_12px_26px_-12px_rgba(27,45,69,0.2)]'
                      : 'border-taupe-200/95 shadow-[0_6px_18px_-12px_rgba(27,45,69,0.1)] hover:border-taupe-400 hover:shadow-[0_14px_28px_-12px_rgba(27,45,69,0.16)]'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute top-0 inset-x-0 z-20 h-[2.5px] bg-gradient-to-r from-taupe-400 via-clinic-navy to-taupe-400 origin-center transition-transform duration-300 ${
                      isSelected ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                  <div className="relative w-full aspect-[16/9] shrink-0 overflow-hidden bg-ivory-200">
                    <img
                      src={service.image}
                      alt={service.name}
                      className={`w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105 ${objectPositionClass}`}
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-clinic-navy/20 via-transparent to-transparent" />
                    <div className="absolute bottom-1.5 right-1.5 z-10 w-7 h-7 rounded-full bg-white/95 backdrop-blur-sm border border-taupe-200/90 shadow-sm flex items-center justify-center transition-transform duration-300 group-hover:scale-110 [&>svg]:w-4 [&>svg]:h-4">
                      <ServiceDentalIcon name={service.name} />
                    </div>
                  </div>

                  <div className="flex-1 w-full min-h-[2.75rem] px-2 py-2 flex items-center justify-center">
                    <span className="block text-[12px] sm:text-[12.5px] font-semibold text-clinic-navy leading-snug">
                      {service.name}
                    </span>
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Compact Selected Treatment Detail Strip */}
          <div id="treatment-detail-card" className="mt-8 scroll-mt-24">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedTreatment.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="rounded-2xl bg-white border border-taupe-200/90 border-l-[3px] border-l-taupe-500 p-5 sm:p-7 shadow-[0_14px_36px_-16px_rgba(27,45,69,0.14)]"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-center">
                  <div className="lg:col-span-7">
                    <span className="inline-flex items-center rounded-pill bg-ivory-200 px-3 py-1 text-[10.5px] uppercase tracking-[0.18em] font-semibold text-taupe-700">
                      {selectedTreatment.category}
                    </span>
                    <h4 className="mt-2.5 font-editorial text-2xl sm:text-3xl font-semibold text-clinic-navy">
                      {selectedTreatment.title}
                    </h4>
                    <p className="mt-2 text-sm sm:text-[15px] leading-relaxed text-stone-700 font-normal">
                      {selectedTreatment.summary}
                    </p>
                    <p className="mt-2.5 text-xs sm:text-[13px] text-stone-600">
                      <strong className="font-semibold text-clinic-navy">Ideal for:</strong>{' '}
                      {selectedTreatment.idealFor}
                    </p>
                  </div>

                  <div className="lg:col-span-5 lg:border-l lg:border-taupe-200/80 lg:pl-7 flex flex-col justify-between gap-4">
                    <ul className="space-y-2">
                      {selectedTreatment.highlights.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-xs sm:text-[13.5px] font-medium text-stone-700"
                        >
                          <Check className="w-4 h-4 text-taupe-600 shrink-0 mt-0.5" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    <div>
                      <a
                        href="#appointment"
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-pill bg-clinic-navy px-5 py-2.5 text-[11px] uppercase tracking-[0.16em] font-semibold text-white hover:bg-taupe-600 transition-colors"
                      >
                        <span>Enquire: {selectedTreatment.shortTitle}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
