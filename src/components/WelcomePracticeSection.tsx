import React from 'react';
import { motion } from 'framer-motion';
import { CalendarCheck, HeartHandshake, Sparkles, Stethoscope } from 'lucide-react';
import { CLINIC_INFO, QUICK_PILLARS } from '../data/clinicData';
import { EditorialReveal, FlowingRibbonSvg } from './MotionPrimitives';

const PILLAR_ICONS = [Stethoscope, Sparkles, HeartHandshake, CalendarCheck];

const TRIPTYCH_CARDS = [
  {
    title: 'New Patients',
    subtitle: 'Unhurried first consultations & clear treatment plans',
    image: '/images/triptych-smile.jpg',
    href: '#about',
  },
  {
    title: 'Book Consultation',
    subtitle: 'Simple appointment enquiry by form, call, or WhatsApp',
    image: '/images/triptych-intake.jpg',
    href: '#appointment',
  },
  {
    title: 'Contact & Care',
    subtitle: `Direct line ${CLINIC_INFO.contact.phoneDisplay}`,
    image: '/images/triptych-care.jpg',
    href: '#contact',
  },
];

export const WelcomePracticeSection: React.FC = () => {
  return (
    <section className="relative py-20 lg:py-28 bg-white overflow-hidden">
      {/* Signature flowing Bezier curve across the section */}
      <FlowingRibbonSvg className="absolute top-36 inset-x-0 w-full h-[360px]" />

      <div className="relative z-10 max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-10">
        {/* Centered Editorial Heading & Practice Intro (reference video 00:00) */}
        <EditorialReveal className="text-center max-w-3xl mx-auto">
          <h2 className="font-editorial text-4xl sm:text-5xl font-normal text-clinic-navy tracking-[-0.01em]">
            Welcome to Our Practice
          </h2>
          <p className="mt-5 text-[15.5px] sm:text-base leading-[1.8] text-stone-500 font-light">
            We have thoughtfully built{' '}
            <span className="text-clinic-navy font-medium">{CLINIC_INFO.name}</span> around
            patient comfort, honest clinical advice, and calm modern care—combining specialist
            endodontic and cosmetic training with a warm, approachable atmosphere.
          </p>
        </EditorialReveal>

        {/* 4 Circular Taupe Line-Icon Badges (reference video 00:00-00:01) */}
        <div className="mt-12 sm:mt-14 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
          {QUICK_PILLARS.map((pillar, idx) => {
            const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
            return (
              <motion.a
                key={pillar.id}
                href={pillar.targetId}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.6, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="group flex flex-col items-center text-center focus:outline-none"
              >
                <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-taupe-400 flex items-center justify-center shadow-taupe transition-all duration-400 group-hover:scale-105 group-hover:bg-clinic-navy">
                  <div className="absolute inset-1.5 rounded-full border border-white/30" />
                  <Icon className="w-9 h-9 text-white stroke-[1.45]" />
                </div>
                <span className="mt-4 text-[11px] sm:text-xs uppercase tracking-[0.2em] font-medium text-stone-600 group-hover:text-clinic-navy transition-colors">
                  {pillar.label}
                </span>
              </motion.a>
            );
          })}
        </div>

        {/* 3-Column Editorial Image Triptych (reference video 00:01-00:02) */}
        <div className="mt-16 sm:mt-20 grid grid-cols-1 md:grid-cols-3 gap-7 lg:gap-9">
          {TRIPTYCH_CARDS.map((card, idx) => (
            <motion.a
              key={card.title}
              href={card.href}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.75, delay: idx * 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="group block text-center"
            >
              <div className="overflow-hidden bg-ivory-200 aspect-[4/3.6] rounded-sm">
                <img
                  src={card.image}
                  alt={card.title}
                  className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
              <h3 className="mt-5 font-editorial text-2xl sm:text-[1.75rem] font-normal text-clinic-navy group-hover:text-taupe-600 transition-colors">
                {card.title}
              </h3>
              <p className="mt-1 text-xs sm:text-[13px] text-stone-500 font-light">
                {card.subtitle}
              </p>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};
