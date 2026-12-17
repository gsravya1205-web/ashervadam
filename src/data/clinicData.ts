export interface TreatmentItem {
  id: string;
  title: string;
  shortTitle: string;
  category: 'Core Speciality' | 'Restorative' | 'Aesthetic' | 'Preventive & Surgical';
  summary: string;
  highlights: string[];
  idealFor: string;
}

export interface ServiceGroup {
  category: string;
  items: Array<{
    name: string;
    treatmentId: string;
    image: string;
  }>;
}

export interface PriceItem {
  name: string;
  price: string;
  note?: string;
}

export interface PriceCategory {
  id: string;
  title: string;
  subtitle: string;
  items: PriceItem[];
}

export interface PillarItem {
  id: string;
  label: string;
  targetId: string;
  description: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  span?: string;
}

export const CLINIC_INFO = {
  brandShort: "Aseervadam's",
  name: "Aseervadam's Multi Speciality Dental Care & Implant Center",
  tagline: 'Precision Dentistry. Crafted Around Your Comfort.',
  doctor: {
    name: 'Dr. A. Tharun Tej',
    qualifications: 'BDS, FAGE',
    role: 'Root Canal Specialist & Cosmetic Dental Surgeon',
    registrationNumber: 'A28268',
    experience: '3+ Years of Clinical Experience',
    bio: 'Led by Dr. A. Tharun Tej (BDS, FAGE), Aseervadam’s Multi Speciality Dental Care & Implant Center brings thoughtful, transparent dental care together with specialised expertise in root canal therapy, cosmetic dental surgery, and implant restoration.',
  },
  contact: {
    phoneRaw: '7981514738',
    phoneDisplay: '+91 79815 14738',
    phoneHref: 'tel:+917981514738',
    whatsappHref:
      "https://wa.me/917981514738?text=Hello%20Dr.%20Tharun%20Tej%2C%20I%20would%20like%20to%20book%20a%20dental%20consultation%20at%20Aseervadam's%20Dental%20Care.",
    email: 'Tej.tharun94@gmail.com',
    emailHref: 'mailto:Tej.tharun94@gmail.com',
    addressNote:
      'Clinic visits by scheduled appointment & walk-in enquiry. Call or message us on WhatsApp for exact landmark directions.',
    hoursNote:
      'Call +91 79815 14738 or message on WhatsApp to confirm available consultation slots for today.',
  },
} as const;

export const QUICK_PILLARS: PillarItem[] = [
  {
    id: 'who-we-are',
    label: 'Who We Are',
    targetId: '#about',
    description: 'Led by Dr. A. Tharun Tej (BDS, FAGE) with 3+ years of focused clinical care.',
  },
  {
    id: 'services',
    label: 'Treatments',
    targetId: '#treatments',
    description: 'Root canal speciality, cosmetic dentistry, implants, and family care.',
  },
  {
    id: 'patient-care',
    label: 'Patient Comfort',
    targetId: '#why-us',
    description: 'Calm consultations, clear treatment explanations, and strict hygiene.',
  },
  {
    id: 'book-visit',
    label: 'Book Visit',
    targetId: '#appointment',
    description: 'Direct phone, WhatsApp, and instant appointment enquiry scheduling.',
  },
];

export const TREATMENTS: TreatmentItem[] = [
  {
    id: 'root-canal',
    title: 'Root Canals & Endodontics',
    shortTitle: 'Root Canals',
    category: 'Core Speciality',
    summary:
      'Specialised root canal therapy designed to relieve toothache, remove infection cleanly, and preserve your natural tooth structure with minimal discomfort.',
    highlights: [
      'Performed by Root Canal Specialist Dr. A. Tharun Tej',
      'Digital X-ray assessment & thorough canal disinfection',
      'Focus on saving natural teeth whenever possible',
    ],
    idealFor: 'Deep decay, lingering tooth sensitivity, or cracked/infected teeth.',
  },
  {
    id: 'dental-implants',
    title: 'Dental Implants',
    shortTitle: 'Dental Implants',
    category: 'Restorative',
    summary:
      'Biocompatible titanium implant restorations engineered to replace missing teeth with natural stability, balanced chewing strength, and lifelike aesthetics.',
    highlights: [
      'Dedicated Implant Center consultation & X-ray planning',
      'Preserves jawbone support & adjacent teeth',
      'Custom crown shade-matching for a seamless smile',
    ],
    idealFor: 'Single missing teeth, multiple gaps, or secure denture support.',
  },
  {
    id: 'cosmetic-procedures',
    title: 'Cosmetic Procedures, Bonding & Reshaping',
    shortTitle: 'Cosmetic Procedures',
    category: 'Aesthetic',
    summary:
      'Artful cosmetic procedures—including composite bonding and gentle teeth reshaping—tailored to refine symmetry, close small gaps, and smooth chipped edges.',
    highlights: [
      'Personalised aesthetic assessment by a Cosmetic Dental Surgeon',
      'Conservative bonding & enamel teeth reshaping',
      'Natural translucency and balanced smile harmony',
    ],
    idealFor: 'Chipped edges, minor gaps, uneven contours, or smile refinements.',
  },
  {
    id: 'veneers-crowns',
    title: 'Veneers, Crowns & Dentures / Bridges',
    shortTitle: 'Veneers & Crowns',
    category: 'Restorative',
    summary:
      'Precision-crafted veneers, ceramic/zirconia crowns, fixed bridges, and comfortable dentures designed to restore strength, bite alignment, and natural aesthetics.',
    highlights: [
      'Metal-free veneers, crowns & custom bridges',
      'Well-fitted partial and full dentures & bridges',
      'Smooth gum margins for lasting tissue comfort',
    ],
    idealFor: 'Post-root-canal protection, worn teeth, or fixed/removable tooth replacement.',
  },
  {
    id: 'teeth-whitening',
    title: 'Teeth Whitening',
    shortTitle: 'Teeth Whitening',
    category: 'Aesthetic',
    summary:
      'Clinically supervised whitening protocols that safely lift deep staining while prioritising enamel protection and post-treatment comfort.',
    highlights: [
      'Enamel-safe professional brightening agents',
      'Custom sensitivity-conscious protocols',
      'Even, natural-looking brightness',
    ],
    idealFor: 'Coffee, tea, or age-related discolouration before special occasions.',
  },
  {
    id: 'laser-dentistry',
    title: 'Laser Dentistry',
    shortTitle: 'Laser Dentistry',
    category: 'Core Speciality',
    summary:
      'Modern dental laser procedures supporting gentle soft-tissue care, precise gum contouring, bacterial reduction, and faster post-procedure healing.',
    highlights: [
      'Minimally invasive soft-tissue precision',
      'Reduced bleeding and comfortable recovery',
      'Supports periodontal & cosmetic dental care',
    ],
    idealFor: 'Gentle gum sculpting, soft-tissue treatments, and precision disinfection.',
  },
  {
    id: 'oral-surgery',
    title: 'Oral Surgery, Extractions & Emergency Care',
    shortTitle: 'Oral Surgery & Care',
    category: 'Preventive & Surgical',
    summary:
      'Prompt emergency dental care, gentle tooth extractions, and minor oral surgery supported by on-site X-ray diagnostics for safe, calm relief.',
    highlights: [
      'Priority emergency care for sudden pain or swelling',
      'Careful simple & surgical extractions',
      'Digital X-ray diagnostics & clear recovery guidance',
    ],
    idealFor: 'Severe toothache, impacted/damaged teeth, or urgent dental trauma.',
  },
  {
    id: 'preventive-paediatrics',
    title: 'Check-ups, Cleaning, Fillings & Paediatrics',
    shortTitle: 'Preventive & Kids',
    category: 'Preventive & Surgical',
    summary:
      'Comprehensive check-ups, ultrasonic teeth cleaning, tooth-coloured fillings and sealants, protective mouth guards, and gentle paediatric care for children.',
    highlights: [
      'Routine check-ups, X-ray screening & ultrasonic teeth cleaning',
      'Tooth-coloured fillings, sealants & custom mouth guards',
      'Calm, patient-friendly paediatrics & online dentist booking',
    ],
    idealFor: '6-month family check-ups, kids’ dental visits, cavities, and sports mouth guards.',
  },
];

export const CLINIC_SERVICE_GROUPS: ServiceGroup[] = [
  {
    category: 'Core & Aesthetic Care',
    items: [
      { name: 'Root canals', treatmentId: 'root-canal', image: '/images/service-root-canal.jpg' },
      { name: 'Dental implants', treatmentId: 'dental-implants', image: '/images/service-implants.jpg' },
      { name: 'Veneers & crowns', treatmentId: 'veneers-crowns', image: '/images/service-veneers.jpg' },
      { name: 'Teeth whitening', treatmentId: 'teeth-whitening', image: '/images/service-whitening.jpg' },
      { name: 'Cosmetic procedures', treatmentId: 'cosmetic-procedures', image: '/images/triptych-smile.jpg' },
      { name: 'Laser dentistry', treatmentId: 'laser-dentistry', image: '/images/service-laser.jpg' },
    ],
  },
  {
    category: 'Restorative, Surgical & Preventive',
    items: [
      { name: 'Dentures & bridges', treatmentId: 'veneers-crowns', image: '/images/service-dentures.jpg' },
      { name: 'Fillings and sealants', treatmentId: 'preventive-paediatrics', image: '/images/treatments-consultation.jpg' },
      { name: 'Teeth cleaning', treatmentId: 'preventive-paediatrics', image: '/images/triptych-care.jpg' },
      { name: 'Extractions', treatmentId: 'oral-surgery', image: '/images/gallery-equipment.jpg' },
      { name: 'Paediatrics', treatmentId: 'preventive-paediatrics', image: '/images/lifestyle-smiles.jpg' },
      { name: 'Emergency care', treatmentId: 'oral-surgery', image: '/images/hero-clinic.jpg' },
    ],
  },
];

export const CURATED_PRICE_LIST: PriceCategory[] = [
  {
    id: 'diagnostics',
    title: 'Consultation & Diagnostics',
    subtitle: 'Clinical evaluation & digital imaging',
    items: [
      { name: 'General Consultation', price: '₹350' },
      { name: 'IOPA X-ray', price: '₹225' },
      { name: 'OPG X-ray', price: '₹750' },
      { name: 'CBCT Scan', price: '₹5,000' },
    ],
  },
  {
    id: 'endodontics',
    title: 'Root Canal & Fillings',
    subtitle: 'Tooth-saving endodontic & restorative care',
    items: [
      { name: 'Anterior RCT', price: '₹3,250' },
      { name: 'Premolar RCT', price: '₹4,000' },
      { name: 'Molar RCT', price: '₹5,500' },
      { name: 'Composite Filling', price: '₹1,400' },
    ],
  },
  {
    id: 'prosthodontics',
    title: 'Crowns, Bridges & Dentures',
    subtitle: 'Custom ceramic & prosthetic restorations',
    items: [
      { name: 'PFM Crown', price: '₹4,500' },
      { name: 'Zirconia Crown', price: '₹8,000' },
      { name: 'Bridge', price: '₹6,750', note: 'per unit' },
      { name: 'Complete Denture', price: '₹11,500' },
    ],
  },
  {
    id: 'implants-surgery',
    title: 'Dental Implants & Surgery',
    subtitle: 'Permanent tooth replacement & extractions',
    items: [
      { name: 'Implant Placement', price: '₹27,500' },
      { name: 'Complete Implant Package', price: '₹40,000' },
      { name: 'Simple Extraction', price: '₹750' },
      { name: 'Wisdom Tooth Removal', price: '₹5,500' },
    ],
  },
  {
    id: 'preventive-gum',
    title: 'Preventive & Gum Care',
    subtitle: 'Hygiene maintenance & periodontal therapy',
    items: [
      { name: 'Scaling', price: '₹1,150' },
      { name: 'Deep Scaling', price: '₹2,250' },
      { name: 'Periodontal Flap Surgery', price: '₹6,000' },
      { name: 'Gum Depigmentation', price: '₹8,500' },
    ],
  },
  {
    id: 'cosmetic-ortho',
    title: 'Orthodontics & Cosmetic Care',
    subtitle: 'Smile alignment & aesthetic enhancement',
    items: [
      { name: 'Metal Braces', price: '₹32,500' },
      { name: 'Clear Aligners', price: '₹1,05,000' },
      { name: 'Teeth Whitening', price: '₹7,500' },
      { name: 'Ceramic Veneer', price: '₹11,500' },
    ],
  },
];

export const BOOKABLE_SERVICES: string[] = [
  'Root canals',
  'Dental implants',
  'Veneers & crowns',
  'Teeth whitening',
  'Cosmetic procedures',
  'Laser dentistry',
  'Dentures & bridges',
  'Fillings and sealants',
  'Teeth cleaning',
  'Extractions',
  'Paediatrics',
  'Emergency care',
  'Check-ups & Digital X-ray',
];

export const COMMITMENT_PILLARS = [
  {
    title: 'Honest Guidance',
    text: 'Clear diagnosis and treatment options explained plainly before any procedure.',
  },
  {
    title: 'Clinical Hygiene & Safety',
    text: 'Strict instrument sterilisation protocols and clean operatory care for every visit.',
  },
  {
    title: 'Specialist Precision',
    text: 'Root canal, implant, and cosmetic care delivered personally by Dr. A. Tharun Tej.',
  },
  {
    title: 'Unhurried Comfort',
    text: 'Calm, pain-conscious pacing designed for relaxed and anxiety-free appointments.',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'suite',
    title: 'Calm Treatment Operatory',
    subtitle: 'Clean, sunlit clinical space designed to put patients at ease',
    image: '/images/hero-clinic.jpg',
    span: 'md:col-span-2 md:row-span-2',
  },
  {
    id: 'consultation',
    title: 'Transparent Consultations',
    subtitle: 'Visual diagnosis & step-by-step treatment discussions',
    image: '/images/treatments-consultation.jpg',
    span: 'md:col-span-1',
  },
  {
    id: 'equipment',
    title: 'Precision Clinical Setup',
    subtitle: 'Dedicated endodontic & cosmetic dental instrumentation',
    image: '/images/gallery-equipment.jpg',
    span: 'md:col-span-1',
  },
  {
    id: 'smiles',
    title: 'Care for Every Generation',
    subtitle: 'Warm, approachable dentistry for individuals & families',
    image: '/images/lifestyle-smiles.jpg',
    span: 'md:col-span-2',
  },
];
