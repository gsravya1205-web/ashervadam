import { Calendar, MessageCircle, Phone } from 'lucide-react';
import { CLINIC_INFO } from './data/clinicData';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { WelcomePracticeSection } from './components/WelcomePracticeSection';
import { TreatmentsSection } from './components/TreatmentsSection';
import { LifestyleAndAboutSection } from './components/LifestyleAndAboutSection';
import { DoctorAndWhyUsSection } from './components/DoctorAndWhyUsSection';
import { GalleryAndCareExperience } from './components/GalleryAndCareExperience';
import { AppointmentSection } from './components/AppointmentSection';
import { LocationAndFooter } from './components/LocationAndFooter';

export function App() {
  return (
    <div className="min-h-screen bg-ivory-100 text-stone-800">
      <Navbar />

      <main>
        <HeroSection />
        <WelcomePracticeSection />
        <TreatmentsSection />
        <LifestyleAndAboutSection />
        <DoctorAndWhyUsSection />
        <GalleryAndCareExperience />
        <AppointmentSection />
      </main>

      <LocationAndFooter />

      {/* Mobile Sticky Action Bar for Instant Call / WhatsApp / Book */}
      <div className="fixed bottom-3 inset-x-3 z-40 lg:hidden">
        <div className="rounded-pill bg-clinic-navy/95 backdrop-blur-md border border-white/15 px-3 py-2 shadow-xl grid grid-cols-3 gap-2 text-white">
          <a
            href={CLINIC_INFO.contact.phoneHref}
            className="flex items-center justify-center gap-1.5 py-2 rounded-pill text-[11px] uppercase tracking-[0.12em] font-semibold hover:bg-white/10"
          >
            <Phone className="w-3.5 h-3.5 text-taupe-300" />
            <span>Call</span>
          </a>
          <a
            href={CLINIC_INFO.contact.whatsappHref}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-center gap-1.5 py-2 rounded-pill text-[11px] uppercase tracking-[0.12em] font-semibold hover:bg-white/10"
          >
            <MessageCircle className="w-3.5 h-3.5 text-taupe-300" />
            <span>WhatsApp</span>
          </a>
          <a
            href="#appointment"
            className="flex items-center justify-center gap-1.5 py-2 rounded-pill bg-taupe-500 text-[11px] uppercase tracking-[0.12em] font-semibold text-white"
          >
            <Calendar className="w-3.5 h-3.5" />
            <span>Book</span>
          </a>
        </div>
      </div>
    </div>
  );
}

export default App;
