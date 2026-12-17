import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, IndianRupee } from 'lucide-react';
import { CURATED_PRICE_LIST } from '../data/clinicData';
import { EditorialReveal } from './MotionPrimitives';

export const PricingSection: React.FC = () => {
  return (
    <section
      id="pricing"
      className="relative py-10 sm:py-12 bg-white border-t border-taupe-200/70 overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 sm:gap-5 mb-5 sm:mb-6">
          <EditorialReveal>
            <span className="inline-flex items-center gap-1.5 rounded-pill bg-ivory-200/90 border border-taupe-300/70 px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-taupe-700 font-semibold">
              <IndianRupee className="w-3 h-3 text-taupe-700" />
              <span>Transparent Fee Guide</span>
            </span>
            <h2 className="mt-2 font-editorial text-2xl sm:text-3xl lg:text-[2.1rem] text-clinic-navy font-semibold leading-[1.15]">
              Treatment &amp;{' '}
              <span className="italic font-medium text-taupe-700">Price List</span>
            </h2>
          </EditorialReveal>

          <p className="text-xs sm:text-[13px] text-stone-700 max-w-md font-normal leading-relaxed">
            Suggested clinic rates in Indian Rupees (₹) for core procedures. Final plans are
            confirmed after clinical diagnosis.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 items-stretch">
          {CURATED_PRICE_LIST.map((category, idx) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.4,
                delay: idx * 0.04,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex flex-col justify-between rounded-xl bg-ivory-50/90 border border-taupe-200/90 border-t-[2px] border-t-taupe-500/85 p-3.5 sm:p-4 shadow-[0_8px_22px_-14px_rgba(27,45,69,0.1)] hover:border-taupe-400 transition-colors"
            >
              <div>
                <div className="flex items-baseline justify-between gap-2 pb-2 border-b border-taupe-200/80">
                  <h3 className="font-editorial text-[17px] sm:text-lg font-semibold text-clinic-navy leading-snug">
                    {category.title}
                  </h3>
                  <span className="text-[10.5px] font-mono font-semibold text-taupe-600 shrink-0">
                    0{idx + 1}
                  </span>
                </div>

                <ul className="mt-2 divide-y divide-taupe-200/55">
                  {category.items.map((item) => (
                    <li
                      key={item.name}
                      className="py-1.5 flex items-baseline justify-between gap-2 text-xs sm:text-[13px]"
                    >
                      <div className="min-w-0">
                        <span className="font-medium text-clinic-navy">{item.name}</span>
                        {item.note && (
                          <span className="ml-1 text-[10.5px] text-stone-500 font-normal">
                            ({item.note})
                          </span>
                        )}
                      </div>
                      <span className="font-semibold text-taupe-700 tabular-nums whitespace-nowrap shrink-0">
                        {item.price}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-5 flex flex-col sm:flex-row items-center justify-between gap-3 rounded-xl bg-ivory-100/90 border border-taupe-200/90 px-4 py-3">
          <p className="text-xs text-stone-700 font-normal text-center sm:text-left">
            Need a personalised treatment estimate? Ask Dr. A. Tharun Tej during your consultation.
          </p>
          <a
            href="#appointment"
            className="w-full sm:w-auto shrink-0 inline-flex items-center justify-center gap-2 rounded-pill bg-clinic-navy px-4 py-2 text-[10.5px] uppercase tracking-[0.16em] font-semibold text-white hover:bg-taupe-600 transition-colors"
          >
            <span>Book Consultation</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
};
