/**
 * Times Network Healthverse: Mapping India's Wellness Journey
 * Concise, web-first editorial data synthesized strictly from the official PDF deck,
 * paired with 10 bespoke editorial visual assets.
 */

export const BRAND_LOGOS = {
  /** Colored transparent logo — primary navigation bar, favicon, light backgrounds */
  color: '/assets/aistudio/Logo_Healthverse_R_85b34c5c.png',
  /** White transparent logo — dark sections, dark overlays, dark footer */
  white: '/assets/aistudio/Logo_Healthverse_A_66683011.png',
  /** Reverse white-on-black lockup — high-contrast dark framed print/press mark */
  reverse: '/assets/aistudio/Logo_Healthverse_Reverse_39a563f4.png',
  /** Monochrome black mark source (rendered with CSS monochrome treatment on light surfaces) */
  black: '/assets/aistudio/Logo_Healthverse_R_85b34c5c.png',
} as const;

export const EDITORIAL_IMAGES = {
  heroAuditorium: '/src/assets/images/hero_summit_delhi_1796628843581.jpg',
  preventiveWellness: '/src/assets/images/preventive_wellness_india_1796628844705.jpg',
  ruralDigitalHealth: '/src/assets/images/rural_digital_healthcare_1796628845684.jpg',
  championsTrophy: '/src/assets/images/healthcare_champions_trophy_1796628846667.jpg',
  womensMaternal: '/src/assets/images/chapter_womens_maternal_1796630018286.jpg',
  smartAiHealth: '/src/assets/images/chapter_smart_ai_health_1796630018289.jpg',
  holisticAyush: '/src/assets/images/chapter_holistic_ayush_1796630018595.jpg',
  summitStage: '/src/assets/images/summit_stage_panel_1796630019885.jpg',
  broadcastStudio: '/src/assets/images/times_broadcast_studio_1796630020779.jpg',
  newDelhiDusk: '/src/assets/images/new_delhi_summit_dusk_1796630020935.jpg',
} as const;

export const NAV_LINKS = [
  { label: 'Vision', href: '#vision' },
  { label: 'Health Code', href: '#health-code' },
  { label: 'Agenda', href: '#agenda' },
  { label: 'Awards', href: '#awards' },
  { label: 'Times Network', href: '#times-network' },
] as const;

export interface HealthStatistic {
  id: string;
  figure: string;
  headline: string;
  detail: string;
  source: string;
  image: string;
  imageAlt: string;
}

export const INDIA_HEALTH_STATS: HealthStatistic[] = [
  {
    id: 'heart-disease',
    figure: '43%',
    headline: 'Sudden Deaths Under 45',
    detail: 'Heart disease is the leading cause of sudden deaths among young Indians.',
    source: 'IDF Diabetes Atlas',
    image: EDITORIAL_IMAGES.preventiveWellness,
    imageAlt: 'Morning yoga and walking community in a sunlit New Delhi park',
  },
  {
    id: 'diabetes',
    figure: '90 Mn',
    headline: 'Adults Living With Diabetes',
    detail: "India holds the world's second-largest adult diabetes population (ages 20–79).",
    source: 'ICMR Project Study',
    image: EDITORIAL_IMAGES.ruralDigitalHealth,
    imageAlt: 'Indian physician reviewing digital health diagnostics with a nurse',
  },
  {
    id: 'fatty-liver',
    figure: '38.9%',
    headline: 'Adults With Fatty Liver Risk',
    detail: 'Lifestyle and metabolic shifts call for everyday nutrition and early intervention.',
    source: 'Phenome India-CSIR Cohort',
    image: EDITORIAL_IMAGES.holisticAyush,
    imageAlt: 'Sunlit courtyard with holistic wellness herbs, brass vessel, and yoga mat',
  },
];

export interface SummitObjective {
  index: string;
  title: string;
  description: string;
}

export const SUMMIT_OBJECTIVES: SummitObjective[] = [
  {
    index: '01',
    title: 'Define Priorities',
    description: 'Spotlight 5 critical health actions for India today.',
  },
  {
    index: '02',
    title: 'Drive Action',
    description: 'Move leaders from insight to measurable policy.',
  },
  {
    index: '03',
    title: 'Champion Prevention',
    description: 'Shift from reactive care to everyday wellness.',
  },
  {
    index: '04',
    title: 'Scale Innovation',
    description: 'Expand equitable access via AI and digital health.',
  },
  {
    index: '05',
    title: 'Honour Champions',
    description: "Celebrate India's foremost healthcare changemakers.",
  },
];

export interface HealthCodeChapter {
  id: string;
  number: string;
  verb: string;
  imperative: string;
  actionTitle: string;
  focusArea: string;
  summary: string;
  codeContribution: string;
  relatedSessionTheme: string;
  image: string;
  imageAlt: string;
}

export const HEALTH_FIRST_CHAPTERS: HealthCodeChapter[] = [
  {
    id: 'prevention-first',
    number: '01',
    verb: 'Prevent',
    imperative: 'Prevention First',
    actionTitle: 'Action 1 · Urban India',
    focusArea: 'Prevent disease before it begins',
    summary:
      'Tackling urbanisation and lifestyle disease through nutrition, early screening, and daily preventive habits.',
    codeContribution: 'Everyday nutrition and proactive early screening over reactive care.',
    relatedSessionTheme: "From Disease Care to Prevention: Rethinking India's Wellness Agenda",
    image: EDITORIAL_IMAGES.preventiveWellness,
    imageAlt: 'Morning movement and outdoor yoga in a New Delhi heritage park',
  },
  {
    id: 'access-first',
    number: '02',
    verb: 'Access',
    imperative: 'Access First',
    actionTitle: 'Action 2 · Rural India',
    focusArea: 'Take quality healthcare to every Indian',
    summary:
      'Bridging last-mile care via Ayushman Arogya Mandirs, micro-hospitals, telemedicine, and diagnostics.',
    codeContribution: 'Equitable last-mile care regardless of geography or income.',
    relatedSessionTheme: 'The Missing Middle: Micro-Hospitals, Telemedicine & Rural Blueprint',
    image: EDITORIAL_IMAGES.ruralDigitalHealth,
    imageAlt: 'Physician and community health nurse reviewing digital diagnostic scans',
  },
  {
    id: 'future-first',
    number: '03',
    verb: 'Prioritise',
    imperative: 'Future First',
    actionTitle: 'Action 3 · Women & Children',
    focusArea: 'Build healthier generations',
    summary:
      'Elevating maternal nutrition, newborn screening, oncology, and paediatric mental wellbeing across India.',
    codeContribution: 'Maternal and child wellness placed at the heart of national growth.',
    relatedSessionTheme: "Women & Children's Health: Investing in India's Future",
    image: EDITORIAL_IMAGES.womensMaternal,
    imageAlt: 'Smiling Indian mother holding her infant in a sunlit maternal wellness clinic',
  },
  {
    id: 'smart-health-first',
    number: '04',
    verb: 'Innovate',
    imperative: 'Smart Health First',
    actionTitle: 'Action 4 · Digital Health & AI',
    focusArea: 'Harness technology & AI responsibly',
    summary:
      'Moving from scarcity to smart care with interoperable digital infrastructure and clinical AI.',
    codeContribution: 'Responsible clinical AI moving India from treatment to prediction.',
    relatedSessionTheme: 'Building a Responsible AI Ecosystem in Indian Healthcare',
    image: EDITORIAL_IMAGES.smartAiHealth,
    imageAlt: 'Indian medical researcher examining AI diagnostic imaging on a glass screen',
  },
  {
    id: 'holistic-health-first',
    number: '05',
    verb: 'Integrate',
    imperative: 'Holistic Health First',
    actionTitle: 'Action 5 · Integrated Care',
    focusArea: 'Integrate care for the whole person',
    summary:
      'Uniting evidence-based clinical medicine with Yoga, AYUSH, and mental wellbeing programmes.',
    codeContribution: 'Whole-person care harmonising modern clinical science with AYUSH.',
    relatedSessionTheme: "Integrating Tradition & Science: Role of AYUSH in India's Future",
    image: EDITORIAL_IMAGES.holisticAyush,
    imageAlt: 'Traditional tulsi herbs, brass bowl, warm tea, and yoga mat in morning light',
  },
  {
    id: 'act-together',
    number: 'Finale',
    verb: 'Unite',
    imperative: 'Act Together',
    actionTitle: 'Finale · The Citizen Code',
    focusArea: 'One Health First Citizen Code',
    summary:
      'Each chapter inscribes one actionable principle into a shared national framework for Healthy Bharat 2047.',
    codeContribution: 'Citizens, clinicians, innovators, and policymakers united in action.',
    relatedSessionTheme: 'Healthy Bharat 2047 & India’s Healthcare Champions',
    image: EDITORIAL_IMAGES.heroAuditorium,
    imageAlt: 'Grand contemporary summit auditorium in New Delhi illuminated by morning light',
  },
];

export type SessionFormat =
  | 'Special Address'
  | 'Keynote Address'
  | 'Fireside Chat'
  | 'Panel Discussion';

export interface AgendaSpeaker {
  name: string;
  role: string;
}

export interface AgendaSession {
  id: string;
  format: SessionFormat;
  theme: string;
  chapterRef: string;
  speakers: AgendaSpeaker[];
}

export const FEATURED_ADDRESSES = [
  {
    id: 'jp-nadda',
    sessionType: 'Special Address · Chief Guest',
    title: 'The New Architecture of Indian Health Security',
    speakerName: 'Shri. Jagat Prakash Nadda',
    speakerRole: 'Union Minister of Health & Family Welfare, Govt. of India',
    summitRole: 'Chief Guest & Awards Presenter · Health First Summit 2026',
    highlights: [
      'Scarcity to Smart Care via Telemedicine',
      'Ayushman Bharat & Arogya Mandir Last-Mile Delivery',
      'Treatment → Prevention → Prediction',
    ],
  },
  {
    id: 'rekha-gupta',
    sessionType: 'Keynote Address · Host State Vision',
    title: "Strengthening Public Health: Delhi's Roadmap Ahead",
    speakerName: 'Smt. Rekha Gupta',
    speakerRole: 'Chief Minister of Delhi',
    summitRole: 'Opening Keynote Address · Setting the Tone for the Day',
    highlights: [
      'Expanding Ayushman Arogya Mandirs Across Delhi',
      'Digital Hospital & Real-Time Bed Monitoring',
      'Early Diagnosis & Frontline ASHA Support',
    ],
  },
] as const;

export const TENTATIVE_AGENDA: AgendaSession[] = [
  {
    id: 'session-1',
    format: 'Special Address',
    theme: 'The New Architecture of Indian Health Security',
    chapterRef: 'National Vision',
    speakers: [
      {
        name: 'Shri. J.P. Nadda',
        role: 'Union Minister of Health & Family Welfare, Government of India',
      },
    ],
  },
  {
    id: 'session-2',
    format: 'Keynote Address',
    theme: "Strengthening the Foundations of Public Health: Delhi's Roadmap Ahead",
    chapterRef: 'Public Health',
    speakers: [
      {
        name: 'Smt. Rekha Gupta',
        role: 'Chief Minister of Delhi',
      },
    ],
  },
  {
    id: 'session-3',
    format: 'Fireside Chat',
    theme: 'Healthy Bharat 2047',
    chapterRef: 'National Vision',
    speakers: [
      {
        name: 'Sunil Kumar Barnwal',
        role: 'CEO, National Health Authority, MoH&FW',
      },
    ],
  },
  {
    id: 'session-4',
    format: 'Panel Discussion',
    theme: "From Disease Care to Prevention: Rethinking India's Health and Wellness Agenda",
    chapterRef: 'Prevention First',
    speakers: [
      { name: 'Prof. D. Prabhakaran', role: 'Executive Director, CCDC' },
      { name: 'Dr. Naresh Trehan', role: 'Chairman & MD, Medanta' },
      { name: 'Dr. Nikhil Tandon', role: 'Director (Interim Charge), AIIMS New Delhi' },
    ],
  },
  {
    id: 'session-5',
    format: 'Fireside Chat',
    theme: 'India Owns its Health',
    chapterRef: 'Prevention First',
    speakers: [
      { name: 'Revant Himatsingka', role: '"Food Pharmer", Health Advocate' },
      { name: 'Rujuta Diwekar', role: 'Celebrity Nutritionist & Author' },
    ],
  },
  {
    id: 'session-6',
    format: 'Panel Discussion',
    theme: 'Building a Responsible AI Ecosystem in Indian Healthcare',
    chapterRef: 'Smart Health First',
    speakers: [
      { name: 'Rajroshan Sawhney', role: 'Google Health-AI Leader' },
      { name: 'Chaitanya Sarawate', role: 'President & CEO, GE Healthcare India & South Asia' },
    ],
  },
  {
    id: 'session-7',
    format: 'Panel Discussion',
    theme: "Women & Children's Health: Investing in India's Future",
    chapterRef: 'Future First',
    speakers: [
      { name: 'Marie-Claude Desilets', role: 'Chief of Nutrition, UNICEF India' },
      { name: 'Dr. Rama Joshi', role: 'Director – Gynae Oncology, Fortis MRI' },
      { name: 'Dr. Veena Kalra', role: 'Paediatric Neurologist' },
      { name: 'Radhika Bapat', role: 'Founder, Child Guidance Centre' },
    ],
  },
  {
    id: 'session-8',
    format: 'Fireside Chat',
    theme: "India's Role in Global Health",
    chapterRef: 'Global Impact',
    speakers: [{ name: 'Dr. Soumya Swaminathan', role: 'Former Chief Scientist, WHO' }],
  },
  {
    id: 'session-9',
    format: 'Panel Discussion',
    theme: 'The Missing Middle: Micro-Hospitals, Telemedicine, and the Rural Blueprint',
    chapterRef: 'Access First',
    speakers: [
      { name: 'Prashant Tandon', role: 'CEO, 1mg' },
      { name: 'Dr. K Madan Gopal', role: 'Former Senior Consultant, NITI Aayog' },
      { name: 'Dr. Swadeep Srivastava', role: 'President, Pacific OneHealth' },
    ],
  },
  {
    id: 'session-10',
    format: 'Fireside Chat',
    theme: "Integrating Tradition & Science: Role of AYUSH in India's Health Future",
    chapterRef: 'Holistic Health First',
    speakers: [
      { name: 'Vaidya Rajesh Kotecha', role: 'Secretary, Ministry of AYUSH, Govt. of India' },
    ],
  },
  {
    id: 'session-11',
    format: 'Panel Discussion',
    theme: 'The Cost of Care: Making Healthcare Affordable',
    chapterRef: 'Access First',
    speakers: [
      { name: 'Anand Roy', role: 'MD & CEO, Star Health Insurance' },
      { name: 'Sarvbir Singh', role: 'CEO, Policybazaar' },
      { name: 'Archana Verma (IAS)', role: 'CEO, SACHIS' },
    ],
  },
];

export interface SpeakerProfile {
  name: string;
  role: string;
  organisation: string;
  initials: string;
}

export const OTHER_SUGGESTED_SPEAKERS: SpeakerProfile[] = [
  { name: 'Prataprao Jadhav', role: 'Minister of State', organisation: 'MoH&FW & AYUSH', initials: 'PJ' },
  { name: 'Dr. Sangita Reddy', role: 'Joint Managing Director', organisation: 'Apollo Hospitals', initials: 'SR' },
  { name: 'Dr. Arvind Lal', role: 'Executive Chairman', organisation: 'Dr. Lal PathLabs', initials: 'AL' },
  { name: 'Dr. A. Velumani', role: 'Founder', organisation: 'Thyrocare', initials: 'AV' },
  { name: 'Dr. Vinay K Nandicoori', role: 'Director', organisation: 'CSIR-CCMB', initials: 'VN' },
  { name: 'Tanaya Narendra', role: 'Embryologist & Educator', organisation: 'Public Health Voice', initials: 'TN' },
  { name: 'Prashant Tandon', role: 'Chief Executive Officer', organisation: '1mg', initials: 'PT' },
  { name: 'Dr. Ambrish Mithal', role: 'Chair, Endocrinology', organisation: 'Max Healthcare', initials: 'AM' },
  { name: 'Dr. Rajeev Raghuvanshi', role: 'Drugs Controller General', organisation: 'CDSCO', initials: 'RR' },
  { name: 'Dr. Sanjeev Jain', role: 'Professor of Psychiatry', organisation: 'NIMHANS', initials: 'SJ' },
];

export interface AwardCategory {
  id: string;
  index: string;
  title: string;
  description: string;
  tier: 'category' | 'special';
}

export const AWARD_CATEGORIES: AwardCategory[] = [
  {
    id: 'lifestyle-disease-prevention',
    index: '01',
    title: 'Lifestyle Disease Prevention Champion',
    description: 'Preventing and controlling diabetes, heart disease, hypertension, obesity, and fatty liver at scale.',
    tier: 'category',
  },
  {
    id: 'healthcare-access-equity',
    index: '02',
    title: 'Healthcare Access & Equity Champion',
    description: 'Extending quality, affordable healthcare to underserved and remote Indian communities.',
    tier: 'category',
  },
  {
    id: 'maternal-child-womens-health',
    index: '03',
    title: "Maternal, Child & Women's Health Impact",
    description: "Solutions advancing maternal, newborn, child, and women's health outcomes.",
    tier: 'category',
  },
  {
    id: 'cancer-prevention-care',
    index: '04',
    title: 'Cancer Prevention & Care Excellence',
    description: 'Advancing early detection, diagnosis, treatment, and equitable oncology care.',
    tier: 'category',
  },
  {
    id: 'sport-fitness-health',
    index: '05',
    title: 'Sport & Fitness for Health Initiative',
    description: 'Using sport, play, and active living to energise children, women, and communities.',
    tier: 'category',
  },
  {
    id: 'mental-health-wellbeing',
    index: '06',
    title: 'Mental Health & Wellbeing Initiative',
    description: 'Expanding evidence-based mental healthcare, early support, and awareness.',
    tier: 'category',
  },
  {
    id: 'integrative-health-ayush',
    index: '07',
    title: 'Integrative Health, Yoga & AYUSH',
    description: 'Evidence-based integration of Yoga, AYUSH, and modern clinical medicine.',
    tier: 'category',
  },
  {
    id: 'healthy-workplace',
    index: '08',
    title: 'Excellence in Healthy Workplace',
    description: 'Measurable physical, mental, and preventive wellness programmes for employees.',
    tier: 'category',
  },
  {
    id: 'csr-philanthropy-healthcare',
    index: '09',
    title: 'CSR & Philanthropy in Healthcare',
    description: 'Sustained philanthropic investment creating scalable public-health impact.',
    tier: 'category',
  },
  {
    id: 'ai-robotics-innovation',
    index: '10',
    title: 'AI & Robotics in Healthcare Innovation',
    description: 'Proven clinical AI and robotics transforming diagnosis, treatment, and care.',
    tier: 'category',
  },
];

export const SPECIAL_JURY_HONORS: AwardCategory[] = [
  {
    id: 'global-health-impact',
    index: 'I',
    title: "India's Global Health Impact",
    description: "Institutions elevating India's leadership in global vaccines, research, pharma, and health security.",
    tier: 'special',
  },
  {
    id: 'lifetime-contribution',
    index: 'II',
    title: 'Lifetime Contribution to Public Health',
    description: 'Enduring individual leadership and lifelong impact on public health in India.',
    tier: 'special',
  },
  {
    id: 'health-changemaker',
    index: 'III',
    title: 'Health Changemaker of the Year',
    description: 'An individual driving demonstrable change in healthcare delivery, access, or awareness.',
    tier: 'special',
  },
];

export const EY_SELECTION_STAGES = [
  {
    stage: '01',
    title: 'Framework Design',
    description: 'Categories, eligibility & transparent evaluation criteria.',
  },
  {
    stage: '02',
    title: 'Independent Research',
    description: '5–10 evidence-backed contenders identified per category.',
  },
  {
    stage: '03',
    title: 'Finalist Dossiers',
    description: 'Verified impact profiles prepared for Jury review.',
  },
  {
    stage: '04',
    title: 'Grand Jury Scoring',
    description: 'Live finalist presentations, Q&A & winner selection.',
  },
] as const;

export const GRAND_JURY_PANEL: SpeakerProfile[] = [
  { name: 'Kiran Mazumdar-Shaw', role: 'Executive Chairperson', organisation: 'Biocon', initials: 'KM' },
  { name: 'Dr. Rajiv Bahl', role: 'Director General', organisation: 'ICMR', initials: 'RB' },
  { name: 'Dr. Indu Bhushan', role: 'Founding CEO', organisation: 'Ayushman Bharat', initials: 'IB' },
  { name: 'Dr. Nikhil Tandon', role: 'Director', organisation: 'AIIMS New Delhi', initials: 'NT' },
  { name: 'Dr. K. Srinath Reddy', role: 'Founder', organisation: 'PHFI', initials: 'SR' },
  { name: 'Dr. Vinod Paul', role: 'Member (Health)', organisation: 'NITI Aayog', initials: 'VP' },
];

export const AUDIENCE_COHORTS = [
  { index: '01', title: 'Government & Policymakers', members: 'Ministers, Secretaries & Regulators' },
  { index: '02', title: 'Healthcare Leaders', members: 'Hospital Chairpersons, CEOs & Clinicians' },
  { index: '03', title: 'HealthTech & AI', members: 'Digital Health, MedTech & Startups' },
  { index: '04', title: 'Corporate & Industry', members: 'Pharma, Insurers & Wellness Brands' },
  { index: '05', title: 'Academia & NGOs', members: 'Researchers & Public-Health Institutions' },
  { index: '06', title: 'Changemakers', members: 'Health Advocates, Athletes & Public Voices' },
] as const;

export const TIMES_NETWORK_METRICS = [
  { figure: '213 Mn+', label: 'Monthly TV Reach*' },
  { figure: '204 Mn+', label: 'Online Users#' },
  { figure: '2 Bn+', label: 'Video Views' },
  { figure: '100+ Hrs', label: 'Daily Broadcast' },
  { figure: '100 Countries', label: '22 Brands · 8 Languages' },
] as const;

export const WHY_TIMES_NETWORK = [
  {
    title: 'National Reach & Trust',
    description: '164 Mn+ average monthly TV viewers across metros, Tier 2–3 cities, and regional markets.',
  },
  {
    title: 'Editorial Credibility',
    description: 'Trusted, expert-led storytelling driving India’s national health policy discourse.',
  },
  {
    title: 'Flagship IP Impact',
    description: 'Proven 360° thought-leadership execution by Times Influence across India’s marquee summits.',
  },
] as const;

export const LANDMARK_PROPERTIES = [
  'India Economic Conclave',
  'Times Now Summit',
  'India Digital Fest',
  'ET Now Leaders of Tomorrow',
  'India Climate Summit 2026',
  'Navbharat Navnirman Manch',
  'Living Room Conclave',
  'Times Now Amazing Indians',
] as const;
