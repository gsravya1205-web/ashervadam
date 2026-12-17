import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Expand, HeartHandshake, MessageSquarePlus, ShieldCheck, Sparkles, X } from 'lucide-react';
import { CLINIC_INFO, GALLERY_ITEMS, GalleryItem } from '../data/clinicData';
import { EditorialReveal, FlowingRibbonSvg } from './MotionPrimitives';

export const GalleryAndCareExperience: React.FC = () => {
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  return (
    <>
      {/* Clinic Gallery Section */}
      <section
        id="gallery"
        className="relative py-12 sm:py-14 lg:py-16 bg-white border-t border-taupe-200/70 overflow-hidden"
      >
        <FlowingRibbonSvg className="absolute top-12 inset-x-0 w-full h-[320px] opacity-65" />

        <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-8 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 mb-7 sm:mb-9">
            <EditorialReveal>
              <span className="text-[11px] uppercase tracking-[0.22em] text-taupe-700 font-semibold">
                Inside the Practice
              </span>
              <h2 className="mt-2 font-editorial text-2xl sm:text-3xl lg:text-[2.2rem] text-clinic-navy font-semibold">
                Patient Experience &amp; Clinical Environment
              </h2>
            </EditorialReveal>
            <p className="text-sm text-stone-700 max-w-md font-normal">
              A calm, spotless atmosphere thoughtfully prepared for diagnostic clarity, endodontic
              precision, and relaxed family visits. Click any photograph to inspect.
            </p>
          </div>

          {/* Asymmetric Architectural Bento Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 sm:gap-5 lg:gap-6 auto-rows-[220px] sm:auto-rows-[240px] md:auto-rows-[260px]">
            {GALLERY_ITEMS.map((item, idx) => (
              <motion.button
                key={item.id}
                type="button"
                onClick={() => setLightboxItem(item)}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.7, delay: idx * 0.08 }}
                className={`group relative overflow-hidden rounded-2xl bg-ivory-200 text-left focus:outline-none ${
                  item.span ?? ''
                }`}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-clinic-navy/75 via-clinic-navy/10 to-transparent opacity-85 group-hover:opacity-95 transition-opacity" />

                <div className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-clinic-navy/45 lg:bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center text-white opacity-95 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity">
                  <Expand className="w-4 h-4" />
                </div>

                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 text-white">
                  <p className="font-editorial text-2xl font-semibold">{item.title}</p>
                  <p className="mt-1 text-xs text-ivory-100 font-normal">{item.subtitle}</p>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Genuine Patient Care & Reviews Section (zero fabricated reviews, names or ratings) */}
      <section className="relative py-10 sm:py-12 lg:py-14 bg-ivory-100 border-t border-taupe-200/70 overflow-hidden">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-8 lg:px-12">
          <div className="rounded-3xl sm:rounded-[32px] bg-white border border-taupe-200/90 p-5 sm:p-8 lg:p-11 shadow-soft">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 items-center">
              <div className="lg:col-span-7">
                <span className="text-[11px] uppercase tracking-[0.22em] text-taupe-700 font-semibold">
                  Patient Trust &amp; Feedback
                </span>
                <h2 className="mt-2 font-editorial text-2xl sm:text-3xl lg:text-[2.15rem] text-clinic-navy font-semibold leading-[1.15]">
                  Your Comfort &amp; Honest Feedback Shape Every Visit
                </h2>
                <p className="mt-3.5 text-sm sm:text-[14.5px] leading-[1.7] text-stone-700 font-normal">
                  We believe genuine patient trust is earned chairside—never fabricated. Every
                  review shared by our patients after completing treatment is verified before
                  appearing here.
                </p>

                <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="rounded-2xl bg-ivory-100 p-4 border border-taupe-200/70">
                    <HeartHandshake className="w-5 h-5 text-taupe-600 mb-2" />
                    <p className="text-sm font-semibold text-clinic-navy">Gentle Approach</p>
                    <p className="text-xs text-stone-600 mt-1 leading-relaxed">
                      Step-by-step reassurance for anxious &amp; first-time visitors.
                    </p>
                  </div>
                  <div className="rounded-2xl bg-ivory-100 p-4 border border-taupe-200/70">
                    <ShieldCheck className="w-5 h-5 text-taupe-600 mb-2" />
                    <p className="text-sm font-semibold text-clinic-navy">Clear Plans</p>
                    <p className="text-xs text-stone-600 mt-1 leading-relaxed">
                      Direct diagnosis walkthroughs prior to every procedure.
                    </p>
                  </div>
                  <div className="rounded-2xl bg-ivory-100 p-4 border border-taupe-200/70">
                    <Sparkles className="w-5 h-5 text-taupe-600 mb-2" />
                    <p className="text-sm font-semibold text-clinic-navy">Post-Care Check</p>
                    <p className="text-xs text-stone-600 mt-1 leading-relaxed">
                      Accessible follow-up guidance directly with our clinic desk.
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-3xl bg-ivory-200/70 border border-taupe-300/70 p-7 sm:p-8 text-center">
                  <div className="w-12 h-12 rounded-full bg-taupe-500 text-white flex items-center justify-center mx-auto">
                    <MessageSquarePlus className="w-5 h-5" />
                  </div>
                  <h3 className="mt-4 font-editorial text-2xl font-semibold text-clinic-navy">
                    Visited Our Clinic Recently?
                  </h3>
                  <p className="mt-2 text-sm text-stone-700 font-normal leading-relaxed">
                    Share your genuine experience with {CLINIC_INFO.doctor.name} directly via
                    WhatsApp or email so future patients know what to expect.
                  </p>
                  <div className="mt-6 flex flex-col gap-3">
                    <a
                      href={`https://wa.me/917981514738?text=${encodeURIComponent(
                        "Hello Dr. Tharun Tej, I would like to share my patient feedback for Aseervadam's Dental Care:"
                      )}`}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-pill bg-clinic-navy px-6 py-3 text-xs uppercase tracking-[0.16em] font-semibold text-white hover:bg-taupe-600 transition-colors"
                    >
                      Share Feedback on WhatsApp
                    </a>
                    <a
                      href={`mailto:${CLINIC_INFO.contact.email}?subject=${encodeURIComponent(
                        "Patient Feedback - Aseervadam's Dental Care"
                      )}`}
                      className="rounded-pill border border-taupe-400 bg-white px-6 py-3 text-xs uppercase tracking-[0.16em] font-semibold text-clinic-navy hover:border-taupe-600 transition-colors"
                    >
                      Email Your Review
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox Modal for Gallery */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxItem(null)}
            className="fixed inset-0 z-50 bg-clinic-navy/85 backdrop-blur-md p-5 flex items-center justify-center"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full max-h-[90vh] overflow-y-auto bg-ivory-50 rounded-2xl sm:rounded-3xl shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Close image preview"
                className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/90 text-clinic-navy flex items-center justify-center shadow-md hover:bg-white"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="aspect-[16/10] bg-stone-100">
                <img
                  src={lightboxItem.image}
                  alt={lightboxItem.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-clinic-navy">
                    {lightboxItem.title}
                  </h3>
                  <p className="text-sm text-stone-600 mt-1">{lightboxItem.subtitle}</p>
                </div>
                <a
                  href="#appointment"
                  onClick={() => setLightboxItem(null)}
                  className="shrink-0 rounded-pill bg-taupe-500 px-5 py-2.5 text-xs uppercase tracking-[0.16em] font-semibold text-white hover:bg-clinic-navy transition-colors"
                >
                  Book Visit
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
