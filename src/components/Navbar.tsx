import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, Phone, X, ArrowUpRight } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { CLINIC_INFO } from '../data/clinicData';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Treatments', href: '#treatments' },
  { label: 'Price List', href: '#pricing' },
  { label: 'About', href: '#about' },
  { label: 'Our Doctor', href: '#doctor' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHref, setActiveHref] = useState('#home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
      const scrollPos = window.scrollY + 140;
      for (let i = NAV_LINKS.length - 1; i >= 0; i--) {
        const id = NAV_LINKS[i].href.slice(1);
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveHref(NAV_LINKS[i].href);
          break;
        }
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) {
      document.body.style.overflow = '';
      return;
    }
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 backdrop-blur-lg border-b ${
          scrolled
            ? 'bg-clinic-navy/95 border-taupe-400/35 py-2.5 shadow-[0_14px_38px_-14px_rgba(15,28,46,0.55)]'
            : 'bg-clinic-navy border-taupe-400/30 py-3 shadow-[0_10px_30px_-14px_rgba(15,28,46,0.4)]'
        }`}
      >
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10 flex items-center justify-between gap-3 xl:gap-6">
          <a
            href="#home"
            aria-label={CLINIC_INFO.name}
            className="shrink-0 inline-flex items-center justify-center rounded-xl bg-ivory-50 px-2.5 py-1 shadow-sm ring-1 ring-white/25"
          >
            <BrandLogo size="sm" />
          </a>

          {/* Desktop Navigation */}
          <nav
            className="hidden lg:flex items-center gap-0.5 xl:gap-1 rounded-pill bg-white/10 border border-white/15 p-1 shrink-0"
            aria-label="Primary Navigation"
          >
            {NAV_LINKS.map((item) => {
              const isActive = activeHref === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setActiveHref(item.href)}
                  className={`whitespace-nowrap px-2.5 xl:px-3.5 py-1.5 rounded-pill text-[10.5px] xl:text-[11px] tracking-[0.09em] xl:tracking-[0.12em] uppercase font-semibold transition-all duration-200 ${
                    isActive
                      ? 'bg-ivory-50 text-clinic-navy shadow-sm'
                      : 'text-ivory-100/90 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-2.5 xl:gap-3 shrink-0">
            <a
              href={CLINIC_INFO.contact.phoneHref}
              aria-label={`Call ${CLINIC_INFO.contact.phoneDisplay}`}
              className="whitespace-nowrap inline-flex items-center justify-center gap-1.5 rounded-pill border border-white/15 bg-white/5 p-2.5 xl:px-3.5 xl:py-2 text-xs tracking-[0.04em] font-semibold text-ivory-100 hover:bg-white/15 hover:text-white transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-taupe-300 shrink-0" />
              <span className="hidden xl:inline">{CLINIC_INFO.contact.phoneDisplay}</span>
            </a>

            <a
              href="#appointment"
              className="whitespace-nowrap group inline-flex items-center gap-1.5 rounded-pill bg-gradient-to-r from-[#D2BC9E] to-[#B59876] px-4 xl:px-5 py-2 text-[11px] uppercase tracking-[0.14em] font-semibold text-clinic-navy hover:from-[#DFCCB2] hover:to-[#C4A886] transition-all duration-300 shadow-[0_6px_20px_-6px_rgba(181,158,130,0.55)]"
            >
              <span>Book Appointment</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-clinic-navy shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-white/20 bg-white/10 text-white hover:bg-white/20 transition-colors"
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
            className="fixed inset-0 z-50 bg-ivory-100/98 backdrop-blur-xl flex flex-col justify-between p-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:p-10 overflow-y-auto lg:hidden"
          >
            <div className="flex items-center justify-between gap-4">
              <BrandLogo size="sm" />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-taupe-300 text-clinic-navy shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="flex flex-col gap-3.5 sm:gap-5 my-6 sm:my-auto" aria-label="Mobile Navigation">
              {NAV_LINKS.map((item, idx) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * idx, duration: 0.35 }}
                  className="font-editorial text-2xl sm:text-3xl font-semibold text-clinic-navy hover:text-taupe-600 transition-colors border-b border-taupe-200/70 pb-2.5 sm:pb-3"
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
