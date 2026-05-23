import { Doctor, Department, Service, Testimonial, GalleryItem } from './types';

// Let's import the generated hero path
export const HERO_IMAGE_PATH = '/src/assets/images/hospital_hero_building_1779344765211.png';

export const DEPARTMENTS_DATA: Department[] = [
  {
    id: 'surgery',
    name: 'Laparoscopic Surgery',
    icon: 'Scissors',
    shortDescription: 'Advanced minimally invasive keyhole surgeries for rapid healing.',
    longDescription: 'Our surgical department executes high-precision minimal access (laparoscopic) as well as direct open procedures. These cut down post-operative discomfort, reduce days of hospitalization, and ensure aesthetic scar healing.',
    doctors: ['doc-hira'],
    services: ['Laparoscopic Cholecystectomy', 'Hernia repair (Micro Mesh)', 'Appendectomy', 'Anorectal lasers'],
    facilities: ['State-of-the-art Laminar Flow OT', 'Post-Anesthesia Care Unit (PACU)', 'Sterilization (High-Vacuum Autoclave)'],
    image: '/src/assets/images/regenerated_image_1779356192168.webp'
  },
  {
    id: 'gynecology',
    name: 'Gynecology & Obstetrics',
    icon: 'Baby',
    shortDescription: 'Expert care for women of all ages, maternity phases, and child birth.',
    longDescription: 'Ayushman Hospital Begusarai is the region’s trusted motherhood haven. We offer meticulous pre-natal care, high-risk pregnancy management, painless deliveries, laparoscopy, and comprehensive adolescent/menopausal wellness counseling.',
    doctors: ['doc-bharti'],
    services: ['Premium Maternity Packages', 'High-Risk Pregnancy Support', 'Laparoscopic Hysterectomy', 'Infertility Consultations'],
    facilities: ['Modern Labor Rooms', 'Neonatal Intensive Care Unit (NICU)', '3D/4D Obstetric Ultrasound'],
    image: '/src/assets/images/regenerated_image_1779356196797.jpg'
  },
  {
    id: 'emergency-treatment',
    name: 'Emergency Treatment',
    icon: 'Flame',
    shortDescription: '24/7 high-priority trauma care, resuscitation bays, and life-support stabilization.',
    longDescription: 'Ayushman Hospital Begusarai operates a continuous 24-hour certified emergency and trauma recovery department. Equipped with advanced monitoring, resuscitation configurations, and ventilator systems, our specialist critical care panels optimize every second during a health crisis.',
    doctors: ['doc-hira'],
    services: ['24/7 Trauma and Wound Intervention', 'Acute Cardiac & Stroke Response Protocols', 'Cardiopulmonary Resuscitation (CPR)', 'Primary Fracture Reduction and Stabilization'],
    facilities: ['Advanced Resuscitation Bay', 'Surgical Dressing and Suture Suite', 'Central Oxygen Supply and Defibrillators'],
    image: '/src/assets/images/regenerated_image_1779357766116.png'
  },
  {
    id: 'delivery-pregnancy-care',
    name: 'Delivery & Pregnancy Care',
    icon: 'Baby',
    shortDescription: 'Complete maternal healthcare ecosystem covering normal & cesarean clinical birthing modes.',
    longDescription: 'Ayushman Hospital Begusarai provides a comprehensive, high-standard birthing and postpartum rehabilitation framework. Modeled after modern mother-and-child wards, it supports mothers throughout all pregnancy trimesters and delivery configurations.',
    doctors: ['doc-bharti'],
    services: ['Painless normal delivery', 'Cesarean birthing options', 'High-dependency labor beds', 'Postnatal maternal wellness'],
    facilities: ['Aseptic Labor and Delivery Wing', 'Emergency Delivery Standby Team', 'Integrated CTG & Fetal Monitoring'],
    image: '/src/assets/images/regenerated_image_1779356195206.webp'
  },
  {
    id: 'medicine',
    name: 'General Medicine',
    icon: 'Stethoscope',
    shortDescription: 'Comprehensive consulting, diagnosis, and treatment for adult health conditions.',
    longDescription: 'The Department of General Medicine at Ayushman Hospital Begusarai manages a wide spectrum of lifestyle diseases, infectious conditions, chronic syndromes, and multi-system medical disorders. Supported by premium level diagnostic services, we offer personalized treatment programs.',
    doctors: ['doc-hira'],
    services: ['Executive Health Screening', 'Diabetes Management', 'Hypertension & Lipid Clinics', 'Infectious Disease Care'],
    facilities: ['Advanced Blood Labs', 'Continuous Cardiac Monitoring', 'Non-Invasive Diagnostic Suite'],
    image: '/src/assets/images/regenerated_image_1779356193198.webp'
  },
  {
    id: 'ayushman-bharat-card',
    name: 'Ayushman Bharat Card Facility',
    icon: 'Stethoscope',
    shortDescription: 'Supporting free cashless healthcare treatments up to ₹5 Lakhs per year under PM-JAY.',
    longDescription: 'Ayushman Hospital Begusarai proudly supports the central Government’s PM-JAY Ayushman Bharat cashless treatment scheme. Eligible families can secure high-grade clinical consultations, laparoscopic, orthopedic, or maternal surgeries entirely cashless under the official government provisions.',
    doctors: ['doc-hira'],
    services: ['Complete Cashless Admission Support', 'Verification of PM-JAY scheme card guidelines', 'Fast helpdesk pre-authorizations list', 'Integrated hospital package coverage checkup'],
    facilities: ['Dedicated Lobby Assistance Helpdesk Counter', 'Fast paper document checking bay', 'Direct cashless discharge clearance node'],
    image: '/src/assets/images/regenerated_image_1779356194181.webp'
  }
];

export const DOCTORS_DATA: Doctor[] = [
  {
    id: 'doc-hira',
    name: 'Dr. Hira Kumar',
    role: 'Laparoscopic Surgeon',
    specialization: 'General & Orthopedic Surgery',
    qualification: 'M.B.B.S. (D.M.C.H.)\nM.S. (General Surgery)\nFMAS – Max Super Speciality Hospital, New Delhi',
    experience: '18+ Years',
    image: '/src/assets/images/regenerated_image_1779359767789.jpg',
    gender: 'Male',
    days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    timing: '10:00 AM - 04:00 PM',
    phone: '+91 94734 89201',
    email: 'dr.hira@ayushmanbegusarai.com',
    languages: ['Hindi', 'English', 'Maithili'],
    about: 'Dr. Hira Kumar is a household name in Bihar for advanced diabetes care, geriatric management, and complex infectious syndromes. He has served as chief medical specialist in several prime institutions.'
  },
  {
    id: 'doc-bharti',
    name: 'Dr. Bharti Sharma',
    role: 'Gynecology & Obstetrics Specialist',
    specialization: 'Women’s Health & Pregnancy Care Specialist',
    qualification: 'M.B.B.S. (D.M.C.H.)\nD.G.O. (PMCH)',
    experience: '14 Years',
    image: '/src/assets/images/regenerated_image_1779359769625.jpg',
    gender: 'Female',
    days: ['Mon', 'Wed', 'Fri'],
    timing: '11:00 AM - 05:00 PM',
    phone: '+91 94734 89202',
    email: 'dr.bharti@ayushmanbegusarai.com',
    languages: ['Hindi', 'English'],
    about: 'Dr. Bharti Sharma is an expert gynecologist and obstetrician, specializing in comprehensive pregnancy care, painless deliveries, high-risk birth management, and complete female wellness consultations in Begusarai.'
  }
];

export const SERVICES_DATA: Service[] = [
  {
    id: 'laparoscopic-surgery',
    title: 'Laparoscopic Surgery',
    description: 'Advanced minimally invasive keyhole procedures with modular OT and low recovery timelines.',
    icon: 'Scissors',
    details: ['Gallbladder stone removal', 'Laparoscopic Appendectomy', 'Hernia mesh repair', 'Nominal post-op recovery & aesthetic healing'],
    location: '2nd Floor, Surgery Wing',
    availability: '09:00 AM - 04:00 PM (Laparoscopic Specialists)',
    image: '/src/assets/images/regenerated_image_1779356192168.webp'
  },
  {
    id: 'gynecology-obstetrics',
    title: 'Gynecology & Obstetrics Specialist',
    description: 'Empathetic expert healthcare programs for daughters, pregnant mothers, and gynecological wellness.',
    icon: 'Baby',
    details: ['Comprehensive pregnancy counseling', 'High-risk maternity supervision', 'Painless deliveries & postpartum support', 'Adolescent and menopausal wellness packages'],
    location: '1st Floor, Mother & Child Block',
    availability: '09:00 AM - 03:00 PM (Daily consults)',
    image: '/src/assets/images/regenerated_image_1779356196797.jpg'
  },
  {
    id: '24h-emergency',
    title: '24 Hour Emergency Service',
    description: 'State-certified critical alert trauma care with high-end ICU beds and specialists on double-duty rotation.',
    icon: 'ShieldAlert',
    details: ['Zero-delay medical admissions protocol', 'Ventilators & centralized multipara monitoring', 'Immediate life support procedures on admission', 'Ambulance-linked critical transit coordination'],
    location: 'Ground Floor, Main ER Gate',
    availability: '24 Hours Operational (365 Days)',
    image: '/src/assets/images/regenerated_image_1779357766116.png'
  },
  {
    id: 'orthopedic-surgery',
    title: 'Orthopedic Surgery',
    description: 'Expert treatment of complex bone fractures, joint replacements, and cartilage/ligament reconstructions.',
    icon: 'Activity',
    details: ['Total Knee & Hip Replacements', 'Arthroscopic keyhole joint procedures', 'Complex trauma fracture management', 'Post-surgery orthopedic rehabilitation clinic'],
    location: 'Ground Floor, Ortho Department',
    availability: '10:00 AM - 05:00 PM (Mon, Wed, Fri)',
    image: '/src/assets/images/regenerated_image_1779360540421.jpg'
  },
  {
    id: 'general-surgery',
    title: 'General Surgery',
    description: 'Traditional open and laser procedures executed by highly skilled general surgeons under laminar flow OTs.',
    icon: 'Scissors',
    details: ['Hydrocele & Hernia open surgeries', 'Laser and surgical hemorrhoids treatment', 'Soft-tissue tumor and cyst excisions', 'Autoclaving & safe infection control standards'],
    location: '2nd Floor, OT Complex',
    availability: '11:00 AM - 04:00 PM',
    image: '/src/assets/images/regenerated_image_1779356193198.webp'
  },
  {
    id: 'womens-healthcare',
    title: 'Women’s Health Care',
    description: 'Specialized health evaluation programs, breast screenings, and hormonal therapy clinics.',
    icon: 'HeartPulse',
    details: ['PCOS & Thyroid therapeutic clinics', 'Cervical screenings & vaccination programs', 'Menstrual irregularity therapies', 'Empathetic confidential consulting sessions'],
    location: '1st Floor, Cabin 5',
    availability: '09:00 AM - 02:00 PM',
    image: '/src/assets/images/regenerated_image_1779360542144.jpg'
  },
  {
    id: 'delivery-pregnancy-care',
    title: 'Delivery & Pregnancy Care',
    description: 'Complete maternal healthcare ecosystem covering normal & cesarean clinical birthing modes.',
    icon: 'Baby',
    details: ['Fully-furnished aseptic delivery suites', 'Constant cardiotocography monitoring (CTG)', 'Comprehensive neonatal recovery unit (NICU) standby', 'Friendly labor care staff'],
    location: '1st Floor, Labor Wing',
    availability: '24 Hours Standby (Deliveries)',
    image: '/src/assets/images/regenerated_image_1779356195206.webp'
  },
  {
    id: 'operation-dressing',
    title: 'Operation & Dressing Facility',
    description: 'Aseptic minor operations, routine dressings, suture removals, and clinical wound management.',
    icon: 'Thermometer',
    details: ['Sterile dressing equipment changes', 'Suture application and professional removal', 'Diabetic foot wound management', 'Aseptic burns dressing support'],
    location: 'Ground Floor, OPD Room 3',
    availability: '08:00 AM - 08:00 PM',
    image: '/src/assets/images/regenerated_image_1779360856775.avif'
  },
  {
    id: 'ayushman-bharat',
    title: 'Ayushman Bharat Card Facility',
    description: 'Supporting fully cashless treatments up to ₹5 Lakhs for eligible families under PM-JAY.',
    icon: 'ShieldCheck',
    details: ['Compliant PM-JAY medical package listings', 'Cashless admission and discharge settlements', 'Dedicated helpdesk support counter', 'No-fuss paper verification assistants'],
    location: 'Lobby Helpdesk Counters',
    availability: '09:00 AM - 06:00 PM (Daily)',
    image: '/src/assets/images/regenerated_image_1779356194181.webp'
  },
  {
    id: 'opd-consultation',
    title: 'OPD Consultation',
    description: 'Direct accessible outpatient consultations across leading medical fields and specialities.',
    icon: 'ClipboardList',
    details: ['General medicine checkups', 'Pediatric and obstetric checkups', 'Orthopedic diagnostic screeners', 'Comfortable waiting bays with token viewboards'],
    location: 'Ground & 1st Floors',
    availability: '09:00 AM - 08:00 PM (OPD hours)',
    image: '/src/assets/images/regenerated_image_1779357114417.jpg'
  },
  {
    id: 'health-checkup',
    title: 'Health Checkup',
    description: 'Comprehensive preventive packages designed for early screening of lifestyle anomalies.',
    icon: 'Stethoscope',
    details: ['Complete blood indices & automated metrics', 'Urine profiles, liver and kidney metabolic markers', 'Cardiac and diabetic diagnostic checks', 'Thorough physician analysis of report outcomes'],
    location: 'Wellness & Diagnostics Cell',
    availability: '08:05 AM - 02:00 PM',
    image: '/src/assets/images/regenerated_image_1779356193198.webp'
  },
  {
    id: 'emergency-treatment',
    title: 'Emergency Treatment',
    description: 'First-line rapid interventions for critical poisonings, trauma, shocks, and respiratory failure.',
    icon: 'ShieldAlert',
    details: ['Oxygen line and cardiac defib arrays', 'Dedicated standby clinical resuscitation specialists', 'Pre-operative diagnostic and cross-matching labs', 'Immediate life-support pharmacological protocols'],
    location: 'Emergency Trauma Block',
    availability: '24 Hour Clinical Vigilance',
    image: '/src/assets/images/regenerated_image_1779357766116.png'
  },
  {
    id: 'minor-major-surgery',
    title: 'Minor & Major Surgery',
    description: 'Execution of intricate standard surgical operations and superficial minor outpatient treatments.',
    icon: 'Scissors',
    details: ['Sterilized high-end OT tools', 'Safe local and general anesthesia modules', 'Careful post-operative observation rooms', 'Standard surgical hygiene certification protocols'],
    location: 'Surgeries Core Wing',
    availability: 'By Specialist Referral Appointments',
    image: '/src/assets/images/regenerated_image_1779356192168.webp'
  }
];

export const GALLERY_DATA: GalleryItem[] = [
  {
    id: 'gal-building-1',
    title: 'Ayushman Hospital Facade',
    category: 'Building',
    image: '/src/assets/images/regenerated_image_1779356192168.webp'
  },
  {
    id: 'gal-building-2',
    title: 'Premium Hospital Entrance',
    category: 'Building',
    image: '/src/assets/images/regenerated_image_1779356193198.webp'
  },
  {
    id: 'gal-reception',
    title: 'Sleek & Clean Reception Desk',
    category: 'Reception',
    image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'gal-icu',
    title: 'Modern High-Dependency ICU Bed',
    category: 'ICU',
    image: '/src/assets/images/regenerated_image_1779356194181.webp'
  },
  {
    id: 'gal-room-1',
    title: 'Premium Deluxe Private Room',
    category: 'Rooms',
    image: '/src/assets/images/regenerated_image_1779433082163.png'
  },
  {
    id: 'gal-room-2',
    title: 'Twin Sharing Semi-Private Ward',
    category: 'Rooms',
    image: '/src/assets/images/regenerated_image_1779356195206.webp'
  },
  {
    id: 'gal-staff-1',
    title: 'Our Qualified Nursing & Medical Committee',
    category: 'Staff',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'gal-staff-2',
    title: 'Surgery Team Executing Precision Intervention',
    category: 'Staff',
    image: '/src/assets/images/regenerated_image_1779356196797.jpg'
  }
];

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: 'test-1',
    patientName: 'Ram Sharan Mahto',
    age: 58,
    treatment: 'Bilateral Knee Joint Replacement',
    rating: 5,
    comment: 'I was unable to walk without support for 4 years. Dr. Bharti Sharma performed artificial knee replacement at Ayushman Hospital Begusarai. The modular OT, state-of-the-art physiotherapy, and dedicated nurses treated me like family. Today I walk and climb stairs completely pain-free!',
    date: 'April 14, 2026'
  },
  {
    id: 'test-2',
    patientName: 'Anjali Kumari',
    age: 29,
    treatment: 'Maternity Package & Delivery',
    rating: 5,
    comment: 'Choosing Dr. Bharti Sharma for my first pregnancy delivery was the best clinical choice. The labor suites are hygienic, neonatal care is high-end, and the administrative staff settled all insurance coverage with zero delays. A great blessing for families in Begusarai!',
    date: 'May 02, 2026'
  },
  {
    id: 'test-3',
    patientName: 'Mohammad Yusuf',
    age: 45,
    treatment: 'Emergency ICU Stroke Care',
    rating: 5,
    comment: 'My father was admitted here in critical condition after a sudden brain ischemic episode. The rapid-response ambulance arrived within 15 mins. Dr. Hira Kumar and team acted instantly in the ICU. Their timely intervention saved his life. I am eternally grateful to Ayushman Hospital.',
    date: 'March 11, 2026'
  }
];

export const HOSPITAL_CONTACT_INFO = {
  name: 'Ayushman Hospital Begusarai',
  address: 'Near Petrol Pump, 50 meters east of Jail Gate, NH-31, Mahmadpur, Begusarai, Bihar',
  emergencyPhone: '+91 95708 56953',
  ambulancePhone: '+91 82987 70099',
  generalPhone: '+91 95708 56953',
  whatsappPhone: '+91 82987 70099',
  email: 'info@ayushmanbegusarai.com',
  appointmentEmail: 'appointments@ayushmanbegusarai.com',
  workingHours: '24 Hours Emergency Support (OPD: 09:00 AM - 08:00 PM)',
  gmapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14397.649176313174!2d86.13110940561575!3d25.41611030018151!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f21f1d1f0ffffff%3A0xc0fb1b6aaab8b534!2sBegusarai%2C%20Bihar!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin'
};

export const CHECKUP_PACKAGES = [
  {
    name: 'Basic Health Package',
    price: '₹1,499',
    tests: '28 essential parameters',
    details: ['Complete Blood Count (CBC)', 'Fasting Blood Sugar', 'Serum Creatinine (Kidney)', 'SGPT (Liver)', 'Urine Routine', 'General Physician Consultation']
  },
  {
    name: 'Standard Executive Checkup',
    price: '₹3,499',
    tests: '54 robust parameters',
    details: ['All Basic Package Tests', 'Lipid Profile (Cholesterol)', 'Liver Function Test (LFT)', 'Kidney Function Test (KFT)', 'Thyroid Profile (T3, T4, TSH)', 'ECG (Heart)', 'Chest X-Ray', 'Consultation & Dietary advice']
  },
  {
    name: 'Ayushman Senior Wellness Package',
    price: '₹5,999',
    tests: '82 advanced parameters',
    details: ['All Standard Tests', 'HbA1c (3-Month Sugar average)', 'Ultrasound (Whole Abdomen)', 'Cardiology Consultation with Echo/TMT', 'Vitamin D3 & B12 levels', 'Bone Mineral Density Scan', 'Pulmonary Function Test (PFT)', 'Eye and Dental screening']
  }
];

export const FAQS_DATA = [
  {
    question: 'How do I book an online appointment at Ayushman Hospital Begusarai?',
    answer: 'You can easily book an appointment by visiting our Dedicated Appointment page, selecting your desired department, preferred doctor, and time slot. Alternatively, you can directly message us on WhatsApp or call us on +91 95708 56953.'
  },
  {
    question: 'Do you provide cashless hospitalization or TPA insurance billing?',
    answer: 'Yes, Ayushman Hospital is impaneled with all major public and private health insurance companies and TPAs (Third Party Administrators), as well as central and state healthcare schemes. Our helpdesk assists in processing pre-authorizations smoothly.'
  },
  {
    question: 'Are your emergency and ambulance clinical services active 24/7?',
    answer: 'Yes, the Emergency Trauma Wing, Advanced Red-Class Ambulances, Intensive Care Unit (ICU), Pharmacy, and clinical support labs function round the clock, 365 days a year.'
  },
  {
    question: 'Where is the hospital located in Begusarai?',
    answer: 'We are situated in a highly accessible prime location on NH-31, Near Petrol Pump, 50 meters east of Jail Gate, Mahmadpur, Begusarai, Bihar. This central highway presence ensures smooth transit for trauma patients and families.'
  }
];
