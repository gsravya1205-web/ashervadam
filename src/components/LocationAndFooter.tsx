import React from 'react';
import { Clock, Mail, MapPin, MessageCircle, Phone, ShieldCheck } from 'lucide-react';
import { CLINIC_INFO, TREATMENTS } from '../data/clinicData';
import { BrandLogo } from './BrandLogo';

export const LocationAndFooter: React.FC = () => {
  return (
    <>
      {/* Location & Contact Band (reference video 00:10-00:12 transition) */}
      <section id="contact" className="relative bg-ivory-100 pt-16 pb-0 overflow-hidden">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12 pb-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <span className="text-[11px] uppercase tracking-[0.22em] text-taupe-600 font-semibold">
                Visit &amp; Contact
              </span>
              <h2 className="mt-2 font-editorial text-4xl sm:text-5xl text-clinic-navy font-normal">
                Reach {CLINIC_INFO.brandShort} Dental Care
              </h2>
            </div>
            <p className="text-sm text-stone-500 max-w-md font-light">
              Call or message us on WhatsApp to confirm daily timings and receive direct clinic
              directions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="rounded-3xl bg-white border border-taupe-200/80 p-6">
              <MapPin className="w-5 h-5 text-taupe-600" />
              <h3 className="mt-4 font-editorial text-2xl text-clinic-navy">Clinic Location</h3>
              <p className="mt-2 text-sm text-stone-600 font-light leading-relaxed">
                {CLINIC_INFO.contact.addressNote}
              </p>
              <a
                href={CLINIC_INFO.contact.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-block text-xs uppercase tracking-[0.16em] font-semibold text-taupe-700 hover:text-clinic-navy underline underline-offset-4"
              >
                Request Pin on WhatsApp
              </a>
            </div>

            <div className="rounded-3xl bg-white border border-taupe-200/80 p-6">
              <Phone className="w-5 h-5 text-taupe-600" />
              <h3 className="mt-4 font-editorial text-2xl text-clinic-navy">Phone &amp; WhatsApp</h3>
              <p className="mt-2 text-sm text-stone-600 font-light">
                Direct appointments &amp; dental enquiries:
              </p>
              <a
                href={CLINIC_INFO.contact.phoneHref}
                className="mt-2 block text-base font-medium text-clinic-navy hover:text-taupe-600"
              >
                {CLINIC_INFO.contact.phoneDisplay}
              </a>
              <a
                href={CLINIC_INFO.contact.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] font-semibold text-taupe-700 hover:text-clinic-navy"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>

            <div className="rounded-3xl bg-white border border-taupe-200/80 p-6">
              <Mail className="w-5 h-5 text-taupe-600" />
              <h3 className="mt-4 font-editorial text-2xl text-clinic-navy">Email Desk</h3>
              <p className="mt-2 text-sm text-stone-600 font-light">
                Send dental reports, queries, or feedback:
              </p>
              <a
                href={CLINIC_INFO.contact.emailHref}
                className="mt-2 block text-sm font-medium text-clinic-navy hover:text-taupe-600 break-all"
              >
                {CLINIC_INFO.contact.email}
              </a>
            </div>

            <div className="rounded-3xl bg-white border border-taupe-200/80 p-6">
              <Clock className="w-5 h-5 text-taupe-600" />
              <h3 className="mt-4 font-editorial text-2xl text-clinic-navy">Consultation Hours</h3>
              <p className="mt-2 text-sm text-stone-600 font-light leading-relaxed">
                {CLINIC_INFO.contact.hoursNote}
              </p>
            </div>
          </div>
        </div>

        {/* Architectural Map & Location Banner Strip (mirroring reference video 00:11-00:13) */}
        <div className="relative w-full h-[260px] sm:h-[310px] border-t border-taupe-300/60 bg-stone-200/60 overflow-hidden">
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-40"
            style={{
              backgroundImage:
                'radial-gradient(#A38A6C 1px, transparent 1px), linear-gradient(to right, rgba(163,138,108,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(163,138,108,0.12) 1px, transparent 1px)',
              backgroundSize: '28px 28px, 84px 84px, 84px 84px',
            }}
          />
          <div className="relative z-10 h-full flex flex-col items-center justify-center px-5 text-center">
            <div className="w-12 h-12 rounded-full bg-clinic-navy text-white flex items-center justify-center shadow-soft mb-3">
              <MapPin className="w-5 h-5 text-taupe-300" />
            </div>
            <p className="font-editorial text-2xl sm:text-3xl text-clinic-navy">
              {CLINIC_INFO.name}
            </p>
            <p className="mt-1 text-xs sm:text-sm text-stone-600 max-w-lg font-light">
              Call <span className="font-medium text-clinic-navy">{CLINIC_INFO.contact.phoneRaw}</span> or
              tap below to receive our exact clinic location pin on WhatsApp before your visit.
            </p>
            <a
              href={`https://wa.me/917981514738?text=${encodeURIComponent(
                "Hello, please share the clinic location pin and today's consultation hours for Aseervadam's Dental Care."
              )}`}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex items-center gap-2 rounded-pill bg-white border border-taupe-400 px-6 py-2.5 text-xs uppercase tracking-[0.16em] font-semibold text-clinic-navy hover:bg-clinic-navy hover:text-white transition-all shadow-sm"
            >
              <MapPin className="w-3.5 h-3.5 text-taupe-600" />
              <span>Get Clinic Location Link</span>
            </a>
          </div>
        </div>
      </section>

      {/* Warm Taupe Gradient Footer (directly echoing reference video 00:12-00:15) */}
      <footer className="relative bg-gradient-to-b from-[#DFD8CE] via-[#B8A186] to-[#987E61] text-white pb-20 lg:pb-0">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12 py-14 lg:py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/25">
            {/* Brand & Doctor Info */}
            <div className="lg:col-span-4">
              <BrandLogo inverted />
              <p className="mt-4 text-sm text-white/90 font-light leading-relaxed max-w-sm">
                {CLINIC_INFO.name} — Patient-focused general, endodontic, implant, and cosmetic
                dental care led by {CLINIC_INFO.doctor.name} ({CLINIC_INFO.doctor.qualifications}).
              </p>
              <div className="mt-4 inline-flex items-center gap-2 text-xs text-white/90 bg-white/15 rounded-pill px-3.5 py-1.5">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Regd. No: {CLINIC_INFO.doctor.registrationNumber} · 3+ Years Experience</span>
              </div>
            </div>

            {/* Direct Contact */}
            <div className="lg:col-span-3">
              <p className="text-[11px] uppercase tracking-[0.2em] font-semibold text-white/80 mb-4">
                Contact Details
              </p>
              <ul className="space-y-2.5 text-sm text-white/95 font-light">
                <li>
                  <a href={CLINIC_INFO.contact.phoneHref} className="hover:underline">
                    Phone: {CLINIC_INFO.contact.phoneDisplay}
                  </a>
                </li>
                <li>
                  <a
                    href={CLINIC_INFO.contact.whatsappHref}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:underline"
                  >
                    WhatsApp: {CLINIC_INFO.contact.phoneRaw}
                  </a>
                </li>
                <li>
                  <a href={CLINIC_INFO.contact.emailHref} className="hover:underline break-all">
                    {CLINIC_INFO.contact.email}
                  </a>
                </li>
              </ul>
            </div>

            {/* Quick Links */}
            <div className="lg:col-span-2">
              <p className="text-[11px] uppercase tracking-[0.2em] font-semibold text-white/80 mb-4">
                Quick Links
              </p>
              <ul className="space-y-2 text-sm text-white/95 font-light">
                <li>
                  <a href="#home" className="hover:underline">
                    Home
                  </a>
                </li>
                <li>
                  <a href="#about" className="hover:underline">
                    About Clinic
                  </a>
                </li>
                <li>
                  <a href="#doctor" className="hover:underline">
                    Our Doctor
                  </a>
                </li>
                <li>
                  <a href="#gallery" className="hover:underline">
                    Gallery
                  </a>
                </li>
                <li>
                  <a href="#appointment" className="hover:underline">
                    Book Visit
                  </a>
                </li>
              </ul>
            </div>

            {/* Treatments */}
            <div className="lg:col-span-3">
              <p className="text-[11px] uppercase tracking-[0.2em] font-semibold text-white/80 mb-4">
                Treatments
              </p>
              <ul className="grid grid-cols-1 gap-2 text-sm text-white/95 font-light">
                {TREATMENTS.slice(0, 6).map((t) => (
                  <li key={t.id}>
                    <a href="#treatments" className="hover:underline">
                      {t.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/85 font-light">
            <p>
              &copy; {new Date().getFullYear()} {CLINIC_INFO.name}. All rights reserved.
            </p>
            <p>
              {CLINIC_INFO.doctor.name} ({CLINIC_INFO.doctor.qualifications}) ·{' '}
              {CLINIC_INFO.doctor.role}
            </p>
          </div>
        </div>
      </footer>
    </>
  );
};
