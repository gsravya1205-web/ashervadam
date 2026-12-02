import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, Phone, X, ArrowUpRight } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { CLINIC_INFO } from '../data/clinicData';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Treatments', href: '#treatments' },
  { label: 'Our Doctor', href: '#doctor' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-ivory-50/90 backdrop-blur-md border-b border-taupe-300/40 py-3 shadow-sm'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 flex items-center justify-between gap-6">
          <a href="#home" aria-label={CLINIC_INFO.name} className="shrink-0">
            <BrandLogo />
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8" aria-label="Primary Navigation">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="relative text-[13px] tracking-[0.14em] uppercase font-medium text-stone-600 hover:text-clinic-navy transition-colors py-1 group"
              >
                {item.label}
                <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-taupe-500 transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-4 shrink-0">
            <a
              href={CLINIC_INFO.contact.phoneHref}
              className="inline-flex items-center gap-2 text-xs tracking-[0.1em] font-medium text-stone-600 hover:text-clinic-navy transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-taupe-500" />
              <span>{CLINIC_INFO.contact.phoneDisplay}</span>
            </a>

            <a
              href="#appointment"
              className="inline-flex items-center gap-2 rounded-pill border border-taupe-400 bg-ivory-50/80 px-5 py-2.5 text-[11px] uppercase tracking-[0.16em] font-semibold text-clinic-navy hover:bg-taupe-500 hover:text-white hover:border-taupe-500 transition-all duration-300 shadow-sm"
            >
              <span>Book Appointment</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-taupe-300 bg-ivory-50/90 text-clinic-navy hover:bg-ivory-200 transition-colors"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Mobile Fullscreen Editorial Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 bg-ivory-100/98 backdrop-blur-xl flex flex-col justify-between p-6 sm:p-10 lg:hidden"
          >
            <div className="flex items-center justify-between">
              <BrandLogo />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-taupe-300 text-clinic-navy"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="flex flex-col gap-5 my-auto" aria-label="Mobile Navigation">
              {NAV_LINKS.map((item, idx) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * idx, duration: 0.35 }}
                  className="font-editorial text-3xl text-clinic-navy hover:text-taupe-600 transition-colors border-b border-taupe-200/70 pb-3"
                >
                  {item.label}
                </motion.a>
              ))}
            </nav>

            <div className="flex flex-col gap-3 pt-4">
              <a
                href="#appointment"
                onClick={() => setMobileOpen(false)}
                className="w-full inline-flex items-center justify-center gap-2 rounded-pill bg-taupe-500 px-6 py-3.5 text-xs uppercase tracking-[0.18em] font-semibold text-white"
              >
                Book Appointment
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <div className="grid grid-cols-2 gap-3">
                <a
                  href={CLINIC_INFO.contact.phoneHref}
                  className="inline-flex items-center justify-center gap-2 rounded-pill border border-taupe-400 px-4 py-3 text-xs font-medium text-clinic-navy"
                >
                  <Phone className="w-3.5 h-3.5 text-taupe-600" />
                  Call Clinic
                </a>
                <a
                  href={CLINIC_INFO.contact.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-pill border border-clinic-navy/25 bg-clinic-navy text-white px-4 py-3 text-xs font-medium"
                >
                  WhatsApp
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
