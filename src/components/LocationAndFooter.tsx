import React from 'react';
import {
  ArrowUpRight,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { CLINIC_INFO, TREATMENTS } from '../data/clinicData';
import { BrandLogo } from './BrandLogo';

export const LocationAndFooter: React.FC = () => {
  return (
    <>
      {/* Location & Contact Band */}
      <section
        id="contact"
        className="relative bg-gradient-to-b from-ivory-100 via-ivory-50 to-ivory-100 border-t border-taupe-200/70 pt-12 sm:pt-14 pb-0 overflow-hidden"
      >
        <div className="max-w-[1280px] mx-auto px-4 sm:px-8 lg:px-12 pb-10 sm:pb-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-8">
            <div>
              <span className="inline-flex items-center gap-2 rounded-pill bg-ivory-200/90 border border-taupe-300/70 px-3.5 py-1 text-[10.5px] uppercase tracking-[0.2em] text-taupe-700 font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-taupe-500" />
                Visit &amp; Contact
              </span>
              <h2 className="mt-3 font-editorial text-2xl sm:text-3xl lg:text-[2.15rem] text-clinic-navy font-semibold leading-[1.15]">
                Reach {CLINIC_INFO.brandShort}{' '}
                <span className="italic font-medium text-taupe-700">Dental Care</span>
              </h2>
            </div>
            <p className="text-sm text-stone-700 max-w-md font-normal leading-relaxed">
              Call or message us on WhatsApp to confirm daily timings and receive direct clinic
              directions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="group flex flex-col justify-between rounded-2xl bg-white border border-taupe-200/90 border-t-[2.5px] border-t-taupe-500/80 p-5 shadow-[0_8px_28px_-14px_rgba(27,45,69,0.12)] hover:-translate-y-0.5 hover:shadow-md hover:border-taupe-400 transition-all duration-300">
              <div>
                <div className="w-10 h-10 rounded-xl bg-ivory-100 border border-taupe-200/90 flex items-center justify-center text-taupe-700 group-hover:bg-clinic-navy group-hover:text-white group-hover:border-clinic-navy transition-colors">
                  <MapPin className="w-4 h-4" />
                </div>
                <h3 className="mt-4 font-editorial text-xl font-semibold text-clinic-navy">
                  Clinic Location
                </h3>
                <p className="mt-1.5 text-[13.5px] text-stone-700 font-normal leading-relaxed">
                  {CLINIC_INFO.contact.addressNote}
                </p>
              </div>
              <a
                href={CLINIC_INFO.contact.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] font-semibold text-taupe-700 hover:text-clinic-navy transition-colors"
              >
                <span>Request Pin on WhatsApp</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="group flex flex-col justify-between rounded-2xl bg-white border border-taupe-200/90 border-t-[2.5px] border-t-taupe-500/80 p-5 shadow-[0_8px_28px_-14px_rgba(27,45,69,0.12)] hover:-translate-y-0.5 hover:shadow-md hover:border-taupe-400 transition-all duration-300">
              <div>
                <div className="w-10 h-10 rounded-xl bg-ivory-100 border border-taupe-200/90 flex items-center justify-center text-taupe-700 group-hover:bg-clinic-navy group-hover:text-white group-hover:border-clinic-navy transition-colors">
                  <Phone className="w-4 h-4" />
                </div>
                <h3 className="mt-4 font-editorial text-xl font-semibold text-clinic-navy">
                  Phone &amp; WhatsApp
                </h3>
                <p className="mt-1.5 text-[13.5px] text-stone-700 font-normal">
                  Direct appointments &amp; dental enquiries:
                </p>
                <a
                  href={CLINIC_INFO.contact.phoneHref}
                  className="mt-1.5 block text-[15px] font-semibold text-clinic-navy hover:text-taupe-600 transition-colors"
                >
                  {CLINIC_INFO.contact.phoneDisplay}
                </a>
              </div>
              <a
                href={CLINIC_INFO.contact.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] font-semibold text-taupe-700 hover:text-clinic-navy transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>Chat on WhatsApp</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="group flex flex-col justify-between rounded-2xl bg-white border border-taupe-200/90 border-t-[2.5px] border-t-taupe-500/80 p-5 shadow-[0_8px_28px_-14px_rgba(27,45,69,0.12)] hover:-translate-y-0.5 hover:shadow-md hover:border-taupe-400 transition-all duration-300">
              <div>
                <div className="w-10 h-10 rounded-xl bg-ivory-100 border border-taupe-200/90 flex items-center justify-center text-taupe-700 group-hover:bg-clinic-navy group-hover:text-white group-hover:border-clinic-navy transition-colors">
                  <Mail className="w-4 h-4" />
                </div>
                <h3 className="mt-4 font-editorial text-xl font-semibold text-clinic-navy">
                  Email Desk
                </h3>
                <p className="mt-1.5 text-[13.5px] text-stone-700 font-normal">
                  Send dental reports, queries, or feedback:
                </p>
                <p className="mt-1.5 text-[13.5px] font-semibold text-clinic-navy break-all">
                  {CLINIC_INFO.contact.email}
                </p>
              </div>
              <a
                href={CLINIC_INFO.contact.emailHref}
                className="mt-4 inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] font-semibold text-taupe-700 hover:text-clinic-navy transition-colors"
              >
                <span>Send an Email</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="group flex flex-col justify-between rounded-2xl bg-white border border-taupe-200/90 border-t-[2.5px] border-t-taupe-500/80 p-5 shadow-[0_8px_28px_-14px_rgba(27,45,69,0.12)] hover:-translate-y-0.5 hover:shadow-md hover:border-taupe-400 transition-all duration-300">
              <div>
                <div className="w-10 h-10 rounded-xl bg-ivory-100 border border-taupe-200/90 flex items-center justify-center text-taupe-700 group-hover:bg-clinic-navy group-hover:text-white group-hover:border-clinic-navy transition-colors">
                  <Clock className="w-4 h-4" />
                </div>
                <h3 className="mt-4 font-editorial text-xl font-semibold text-clinic-navy">
                  Consultation Hours
                </h3>
                <p className="mt-1.5 text-[13.5px] text-stone-700 font-normal leading-relaxed">
                  {CLINIC_INFO.contact.hoursNote}
                </p>
              </div>
              <a
                href="#appointment"
                className="mt-4 inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] font-semibold text-taupe-700 hover:text-clinic-navy transition-colors"
              >
                <span>Check Today&apos;s Slots</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Architectural Map & Location Banner Strip */}
        <div className="relative w-full py-10 sm:py-12 border-t border-taupe-300/60 bg-gradient-to-b from-ivory-200/70 to-[#DFD5C7]/80 overflow-hidden">
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-45"
            style={{
              backgroundImage:
                'radial-gradient(#A38A6C 1px, transparent 1px), linear-gradient(to right, rgba(163,138,108,0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(163,138,108,0.14) 1px, transparent 1px)',
              backgroundSize: '28px 28px, 84px 84px, 84px 84px',
            }}
          />
          <div className="relative z-10 max-w-xl mx-auto px-5">
            <div className="rounded-3xl bg-white/92 backdrop-blur-md border border-taupe-300/75 px-6 py-6 sm:px-8 sm:py-7 text-center shadow-[0_18px_50px_-16px_rgba(27,45,69,0.16)]">
              <div className="w-11 h-11 rounded-full bg-clinic-navy text-white flex items-center justify-center shadow-sm mx-auto ring-4 ring-ivory-200">
                <MapPin className="w-4 h-4 text-taupe-300" />
              </div>
              <p className="mt-3.5 font-editorial text-xl sm:text-2xl font-semibold text-clinic-navy">
                {CLINIC_INFO.name}
              </p>
              <p className="mt-1.5 text-xs sm:text-[13.5px] text-stone-700 font-normal leading-relaxed">
                Call <span className="font-semibold text-clinic-navy">{CLINIC_INFO.contact.phoneRaw}</span> or
                tap below to receive our exact clinic location pin on WhatsApp before your visit.
              </p>
              <a
                href={`https://wa.me/917981514738?text=${encodeURIComponent(
                  "Hello, please share the clinic location pin and today's consultation hours for Aseervadam's Dental Care."
                )}`}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex items-center gap-2 rounded-pill bg-clinic-navy px-6 py-2.5 text-[11px] uppercase tracking-[0.16em] font-semibold text-white hover:bg-taupe-600 transition-all shadow-sm"
              >
                <MapPin className="w-3.5 h-3.5 text-taupe-300" />
                <span>Get Clinic Location Link</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Warm Taupe Gradient Footer */}
      <footer className="relative bg-gradient-to-b from-[#9D8365] via-[#836A4E] to-[#69523A] text-white border-t border-white/20 pb-[calc(5.5rem+env(safe-area-inset-bottom))] lg:pb-0">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-8 lg:px-12 py-6 lg:py-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 lg:gap-8 pb-5 border-b border-white/25 items-start">
            {/* Brand & Doctor Info */}
            <div className="lg:col-span-4">
              <BrandLogo
                size="lg"
                className="rounded-xl bg-ivory-50/95 px-3.5 py-2 shadow-sm border border-white/60"
              />
              <p className="mt-2.5 text-xs sm:text-[13px] text-white font-normal leading-snug max-w-sm">
                {CLINIC_INFO.name} — Patient-focused dental care led by {CLINIC_INFO.doctor.name} (
                {CLINIC_INFO.doctor.qualifications}).
              </p>
              <div className="mt-2.5 inline-flex items-center gap-1.5 text-[11px] font-medium text-white bg-white/15 rounded-pill px-3 py-1">
                <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                <span>Regd. No: {CLINIC_INFO.doctor.registrationNumber} · 3+ Years Experience</span>
              </div>
            </div>

            {/* Direct Contact */}
            <div className="lg:col-span-3">
              <p className="text-[11px] uppercase tracking-[0.2em] font-semibold text-white/90 mb-2.5">
                Contact Details
              </p>
              <ul className="space-y-1.5 text-[13px] text-white font-medium">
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
              <p className="text-[11px] uppercase tracking-[0.2em] font-semibold text-white/90 mb-2.5">
                Quick Links
              </p>
              <ul className="grid grid-cols-2 lg:grid-cols-1 gap-x-4 gap-y-1 text-[13px] text-white font-medium">
                <li>
                  <a href="#home" className="hover:underline">
                    Home
                  </a>
                </li>
                <li>
                  <a href="#treatments" className="hover:underline">
                    Treatments
                  </a>
                </li>
                <li>
                  <a href="#pricing" className="hover:underline">
                    Price List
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
              <p className="text-[11px] uppercase tracking-[0.2em] font-semibold text-white/90 mb-2.5">
                Treatments
              </p>
              <ul className="grid grid-cols-2 gap-x-3 gap-y-1.5 text-[13px] text-white font-medium">
                {TREATMENTS.slice(0, 6).map((t) => (
                  <li key={t.id}>
                    <a href="#treatments" className="hover:underline leading-snug block">
                      {t.shortTitle}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left text-xs text-white/95 font-normal">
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
