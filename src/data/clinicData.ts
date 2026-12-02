export interface TreatmentItem {
  id: string;
  title: string;
  shortTitle: string;
  category: 'Core Speciality' | 'Restorative' | 'Aesthetic' | 'Preventive';
  summary: string;
  highlights: string[];
  idealFor: string;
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
    title: 'Root Canal Treatment',
    shortTitle: 'Root Canal Therapy',
    category: 'Core Speciality',
    summary:
      'Specialised endodontic therapy designed to relieve toothache, remove infection cleanly, and preserve your natural tooth structure with minimal discomfort.',
    highlights: [
      'Performed by Root Canal Specialist Dr. A. Tharun Tej',
      'Gentle isolation & thorough canal disinfection',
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
      'Dedicated Implant Center consultation & planning',
      'Preserves jawbone support & adjacent teeth',
      'Custom crown shade-matching for a seamless smile',
    ],
    idealFor: 'Single missing teeth, multiple gaps, or secure denture support.',
  },
  {
    id: 'cosmetic-dentistry',
    title: 'Cosmetic Dentistry & Smile Design',
    shortTitle: 'Smile Designing',
    category: 'Aesthetic',
    summary:
      'Artful cosmetic dental procedures tailored to your facial proportions—refining tooth shape, symmetry, gaps, and shade without an artificial look.',
    highlights: [
      'Personalised aesthetic assessment by a Cosmetic Dental Surgeon',
      'Composite bonding, aesthetic contouring & ceramic veneers',
      'Natural enamel translucency and balanced harmony',
    ],
    idealFor: 'Chipped edges, spacing, uneven contours, or smile makeovers.',
  },
  {
    id: 'crowns-bridges',
    title: 'Crowns & Bridges',
    shortTitle: 'Crowns & Bridges',
    category: 'Restorative',
    summary:
      'Precision-fitted ceramic and zirconia crowns and bridges crafted to reinforce root-canal-treated teeth or comfortably bridge missing spaces.',
    highlights: [
      'Metal-free zirconia & porcelain options',
      'Accurate bite alignment for effortless chewing',
      'Smooth gum margins for lasting tissue health',
    ],
    idealFor: 'Post-root-canal protection, worn teeth, or fixed tooth replacement.',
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
    id: 'orthodontics',
    title: 'Orthodontics & Clear Aligners',
    shortTitle: 'Braces & Aligners',
    category: 'Aesthetic',
    summary:
      'Thoughtful orthodontic evaluation for crowding, spacing, and bite alignment—helping teens and adults achieve healthier, easier-to-clean smiles.',
    highlights: [
      'Clear aligner & braces consultation pathways',
      'Focus on both facial aesthetics and bite function',
      'Step-by-step progress monitoring',
    ],
    idealFor: 'Crowded teeth, gaps, overbite, or crossbite correction.',
  },
  {
    id: 'general-dentistry',
    title: 'General & Preventive Care',
    shortTitle: 'General Dentistry',
    category: 'Preventive',
    summary:
      'Routine dental examinations, ultrasonic scaling and polishing, and tooth-coloured fillings aimed at catching concerns early and keeping gums healthy.',
    highlights: [
      'Thorough oral health check-ups & clear guidance',
      'Tooth-coloured composite restorations',
      'Gentle ultrasonic plaque & tartar removal',
    ],
    idealFor: 'Routine 6-month check-ups, bleeding gums, or early cavities.',
  },
  {
    id: 'pediatric-dentistry',
    title: 'Pediatric Dental Care',
    shortTitle: 'Pediatric Care',
    category: 'Preventive',
    summary:
      'Patient, unhurried dental visits tailored for children—building positive habits early while protecting developing baby and permanent teeth.',
    highlights: [
      'Calm, reassuring chairside communication',
      'Preventive cavity guidance for parents and kids',
      'Gentle care for growing smiles',
    ],
    idealFor: 'Children’s first dental visits, cavity prevention, and habit guidance.',
  },
];

export const COMMITMENT_PILLARS = [
  {
    title: 'Honest Guidance',
    text: 'Every consultation begins with listening carefully and explaining your actual dental condition clearly—so you can choose your treatment with complete confidence.',
  },
  {
    title: 'Clinical Hygiene & Safety',
    text: 'Strict instrument sterilisation protocols, clean operatory surfaces, and gentle clinical methods designed around patient safety and peace of mind.',
  },
  {
    title: 'Specialist Precision',
    text: 'From intricate root canal therapy to cosmetic smile design and dental implants, care is delivered personally by Dr. A. Tharun Tej (BDS, FAGE).',
  },
  {
    title: 'Unhurried Comfort',
    text: 'We respect anxious patients by pacing every step calmly, explaining what to expect before we begin, and prioritising pain-conscious care.',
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
