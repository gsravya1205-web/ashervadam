import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import { TREATMENTS, TreatmentItem } from '../data/clinicData';
import { EditorialReveal, OrganicLeftArchSvg, OrganicStoneBackdropSvg } from './MotionPrimitives';

const CATEGORIES: Array<'All' | TreatmentItem['category']> = [
  'All',
  'Core Speciality',
  'Restorative',
  'Aesthetic',
  'Preventive',
];

export const TreatmentsSection: React.FC = () => {
  const [selectedTreatment, setSelectedTreatment] = useState<TreatmentItem>(TREATMENTS[0]);
  const [activeCategory, setActiveCategory] = useState<'All' | TreatmentItem['category']>('All');

  const visibleTreatments =
    activeCategory === 'All'
      ? TREATMENTS
      : TREATMENTS.filter((item) => item.category === activeCategory);

  return (
    <section id="treatments" className="relative py-20 lg:py-32 bg-ivory-100 overflow-hidden">
      {/* Left Organic Taupe Arch & White Contour Lines (reference video 00:02-00:04) */}
      <OrganicLeftArchSvg className="absolute top-6 -left-16 sm:left-0 w-[300px] sm:w-[440px] lg:w-[500px] h-auto z-0" />

      {/* Right Soft Warm-Stone Backdrop Shape (reference video 00:02-00:05) */}
      <OrganicStoneBackdropSvg className="absolute top-28 -right-24 w-[620px] lg:w-[860px] h-auto z-0" />

      <div className="relative z-10 max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Top Asymmetric Editorial Split mirroring Featured Services from video */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Framed Image over Taupe Organic Curve */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 relative"
          >
            <div className="relative overflow-hidden shadow-soft bg-white aspect-[4/4.2] max-w-[440px] mx-auto lg:mx-0">
              <img
                src="/images/treatments-consultation.jpg"
                alt="Patient admiring dental care results with mirror at Aseervadam's Dental"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </motion.div>

          {/* Right Featured Services Editorial List + Pill Outline CTA */}
          <div className="lg:col-span-7 lg:pl-6">
            <EditorialReveal>
              <span className="text-[11px] uppercase tracking-[0.22em] text-taupe-600 font-semibold">
                Comprehensive Dental Specialties
              </span>
              <h2 className="mt-2 font-editorial text-4xl sm:text-5xl font-normal text-clinic-navy">
                Featured Treatments
              </h2>
              <p className="mt-4 text-[15.5px] leading-[1.8] text-stone-600 max-w-xl font-light">
                Dr. A. Tharun Tej’s training in endodontics and cosmetic dental surgery enables
                comprehensive treatment pathways under one roof—from pain-conscious root canal
                therapy and dental implants to natural smile design.
              </p>
            </EditorialReveal>

            {/* Reference video signature circular checkmark list — clickable to inspect treatment */}
            <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3.5 max-w-xl">
              {TREATMENTS.map((item) => {
                const isActive = selectedTreatment.id === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedTreatment(item)}
                    className={`group flex items-center gap-3 text-left py-1.5 transition-colors ${
                      isActive ? 'text-clinic-navy font-medium' : 'text-stone-600 hover:text-clinic-navy'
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
                    <span className="text-[15px]">{item.shortTitle}</span>
                  </button>
                );
              })}
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#appointment"
                className="inline-flex items-center gap-2.5 rounded-pill border border-taupe-400 bg-white/75 px-7 py-3.5 text-[11px] uppercase tracking-[0.2em] font-semibold text-taupe-700 hover:bg-taupe-500 hover:text-white hover:border-taupe-500 transition-all duration-300"
              >
                <span>Book a Consultation</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
              <span className="text-xs text-stone-500">
                Select any treatment above or below to preview care details
              </span>
            </div>
          </div>
        </div>

        {/* Interactive Treatment Explorer (Distinct architectural detail panel, not identical card grid) */}
        <div className="mt-20 lg:mt-24 pt-14 border-t border-taupe-300/60">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <span className="text-[11px] uppercase tracking-[0.22em] text-taupe-600 font-semibold">
                Explore Procedures
              </span>
              <h3 className="mt-2 font-editorial text-3xl sm:text-4xl text-clinic-navy">
                Tailored Care Across Every Stage
              </h3>
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setActiveCategory(cat);
                    const nextList =
                      cat === 'All' ? TREATMENTS : TREATMENTS.filter((t) => t.category === cat);
                    if (nextList.length > 0 && !nextList.some((t) => t.id === selectedTreatment.id)) {
                      setSelectedTreatment(nextList[0]);
                    }
                  }}
                  className={`rounded-pill px-4 py-2 text-[11px] uppercase tracking-[0.14em] font-medium transition-all ${
                    activeCategory === cat
                      ? 'bg-clinic-navy text-white'
                      : 'border border-taupe-300 bg-white/70 text-stone-600 hover:border-taupe-500'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Interactive Index List */}
            <div className="lg:col-span-5 divide-y divide-taupe-300/60 border-y border-taupe-300/60">
              {visibleTreatments.map((item, index) => {
                const isSelected = selectedTreatment.id === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedTreatment(item)}
                    className={`w-full flex items-center justify-between gap-4 py-4 px-3 text-left transition-all duration-300 ${
                      isSelected ? 'bg-white/90 pl-5' : 'hover:bg-white/45 hover:pl-4'
                    }`}
                  >
                    <div className="flex items-baseline gap-4">
                      <span className="text-xs font-mono text-taupe-600">
                        0{index + 1}
                      </span>
                      <div>
                        <p className="font-editorial text-xl sm:text-2xl text-clinic-navy">
                          {item.title}
                        </p>
                        <p className="text-[11px] uppercase tracking-[0.16em] text-stone-500 mt-0.5">
                          {item.category}
                        </p>
                      </div>
                    </div>
                    <ArrowRight
                      className={`w-4 h-4 shrink-0 transition-transform duration-300 ${
                        isSelected ? 'text-taupe-600 translate-x-1' : 'text-stone-400'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Right Active Treatment Showcase Card */}
            <div className="lg:col-span-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedTreatment.id}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="relative rounded-3xl bg-white border border-taupe-200/80 p-7 sm:p-10 shadow-soft"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                    <span className="inline-flex items-center rounded-pill bg-ivory-200 px-3.5 py-1 text-[11px] uppercase tracking-[0.18em] font-semibold text-taupe-700">
                      {selectedTreatment.category}
                    </span>
                    <span className="text-xs text-stone-400">
                      Aseervadam&apos;s Clinical Pathway
                    </span>
                  </div>

                  <h4 className="font-editorial text-3xl sm:text-4xl text-clinic-navy">
                    {selectedTreatment.title}
                  </h4>

                  <p className="mt-4 text-[15.5px] leading-[1.8] text-stone-600 font-light">
                    {selectedTreatment.summary}
                  </p>

                  <div className="mt-7 pt-6 border-t border-taupe-200/70">
                    <p className="text-[11px] uppercase tracking-[0.18em] font-semibold text-taupe-600 mb-3.5">
                      What to Expect
                    </p>
                    <ul className="space-y-3">
                      {selectedTreatment.highlights.map((point) => (
                        <li key={point} className="flex items-start gap-3 text-sm text-stone-700">
                          <span className="mt-0.5 w-5 h-5 rounded-full bg-ivory-200 border border-taupe-400/70 flex items-center justify-center shrink-0">
                            <Check className="w-3 h-3 text-taupe-700" />
                          </span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7 rounded-2xl bg-ivory-100 px-5 py-4 border border-taupe-200/60">
                    <p className="text-[11px] uppercase tracking-[0.18em] font-semibold text-clinic-navy">
                      Recommended When
                    </p>
                    <p className="mt-1 text-sm text-stone-600 font-light">
                      {selectedTreatment.idealFor}
                    </p>
                  </div>

                  <div className="mt-7 flex flex-wrap items-center gap-4">
                    <a
                      href="#appointment"
                      className="inline-flex items-center gap-2.5 rounded-pill bg-clinic-navy px-6 py-3 text-xs uppercase tracking-[0.16em] font-semibold text-white hover:bg-taupe-600 transition-colors"
                    >
                      <span>Enquire About {selectedTreatment.shortTitle}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
