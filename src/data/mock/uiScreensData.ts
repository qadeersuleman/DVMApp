import type { ImageSourcePropType } from 'react-native';
import { DREAM_API_CONFIG } from '../../core/api/dreamAcademyApi';

export const HERO_COURSE_IMAGE_URL =
  'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=600&q=80';

export interface UiCourse {
  id: string;
  title: string;
  fullTitle: string;
  teacherId: string;
  teacherName: string;
  teacherCredentials: string;
  category: 'Matric' | 'FSc' | 'ECAT' | 'English' | 'Computer' | 'STS' | 'Chemistry' | 'Science';
  price: number;
  priceLabel: string;
  rating: number;
  reviewsCount: string;
  lecturesCount: number;
  hoursLabel: string;
  badge: string;
  letter: string;
  thumbColor: string;
  thumbTextColor?: string;
  imageUrl?: string;
  progressPercent?: number;
  completedLectures?: number;
  whatYouGet: string;
  chapters: Array<{
    id: string;
    title: string;
    duration: string;
    status: 'done' | 'current' | 'locked';
    progress?: number;
    videoId?: string;
  }>;
}

export interface UiFaculty {
  id: string;
  initials: string;
  name: string;
  subject: string;
  credentials: string;
  rating: number;
  coursesCount: number;
  studentsLabel: string;
  about: string;
  photoUrl?: string;
  localPhoto?: ImageSourcePropType;
  courseIds: string[];
}

export interface UiNote {
  id: string;
  title: string;
  sindhiTitle?: string;
  subject: string;
  format: string;
  size: string;
  pagesCount: number;
  description: string;
  downloadUrl: string;
}

export interface UiQuizQuestion {
  id: string;
  prompt: string;
  options: string[];
  correctIdx: number;
}

export interface UiQuiz {
  id: string;
  title: string;
  questionsCount: number;
  durationMinutes: number;
  scheduleBadge: string;
  status: 'upcoming' | 'completed';
  score?: number;
  timeTaken?: string;
  questions: UiQuizQuestion[];
}

export interface UiPaymentRecord {
  id: string;
  title: string;
  dateLabel: string;
  method: 'JazzCash' | 'EasyPaisa';
  amountLabel: string;
  status: 'Paid';
}

export interface UiNotification {
  id: string;
  title: string;
  subtitle: string;
  icon: 'quiz' | 'payment' | 'video' | 'certificate' | 'notes';
  unread: boolean;
}

export const UI_USER = {
  initials: 'AK',
  name: 'Ayesha Khan',
  phone: '0300 1234567',
  email: 'ayesha.khan@email.com',
  level: 'STBB / STS Prep',
  city: 'Ghotki, Sindh',
  coursesCount: 5,
  quizzesCount: 18,
  certificatesCount: 2,
};

export const UI_FACULTY: UiFaculty[] = [
  {
    id: 'dilshad-murtaza',
    initials: 'DM',
    name: 'Sir Dilshad Murtaza',
    subject: 'Physics & Science',
    credentials: 'M.Sc Physics · 8+ years teaching',
    rating: 4.9,
    coursesCount: 12,
    studentsLabel: '15k+',
    about:
      'Founder & Director of Dreams Virtual Academy. Specializes in STBB Physics (9th–12th), Human Biology, and STS / IBA Sukkur / JST screening preparation in Sindhi & English.',
    photoUrl: `${DREAM_API_CONFIG.webBaseUrl}/images/faculty/dilshad-murtaza.jpg`,
    localPhoto: require('../../assets/images/faculty/dilshad-murtaza.jpg'),
    courseIds: ['sts-jst-prep', 'matric-science-board'],
  },
  {
    id: 'sabbir-ali',
    initials: 'SA',
    name: 'Sir Sabbir Ali',
    subject: 'English & Pedagogy',
    credentials: 'M.A English Linguistics · 7+ years teaching',
    rating: 4.8,
    coursesCount: 9,
    studentsLabel: '8.2k',
    about:
      'English Mastery & Pedagogy Specialist helping Sindhi-medium students conquer English grammar, syntax, vocabulary, and teaching methodology for STS & SPSC exams.',
    photoUrl: `${DREAM_API_CONFIG.webBaseUrl}/images/faculty/sabbir-ali.jpg`,
    localPhoto: require('../../assets/images/faculty/sabbir-ali.jpg'),
    courseIds: ['english-mastery'],
  },
  {
    id: 'zaheer-ali',
    initials: 'ZA',
    name: 'Sir Zaheer Ali',
    subject: 'Mathematics',
    credentials: 'B.E. Graduate Engineer · 6+ years teaching',
    rating: 4.9,
    coursesCount: 10,
    studentsLabel: '7.4k',
    about:
      'Mathematics & Quantitative Aptitude Lead (@ZaheerAliOfficials). Teaches Algebra, Geometry, Equations, and IBA Sukkur STS quantitative shortcuts.',
    photoUrl: `${DREAM_API_CONFIG.webBaseUrl}/images/faculty/zaheer-ali.jpg`,
    localPhoto: require('../../assets/images/faculty/zaheer-ali.jpg'),
    courseIds: ['mathematics-engineering'],
  },
  {
    id: 'imran-ali',
    initials: 'IA',
    name: 'Sir Imran Ali',
    subject: 'Chemistry',
    credentials: 'M.Sc Organic Chemistry · 6+ years teaching',
    rating: 4.8,
    coursesCount: 8,
    studentsLabel: '6.5k',
    about:
      'Senior Chemistry Coach for Classes 9th, 10th, 11th & 12th (STBB). Makes organic reactions, equation balancing, and board numericals simple.',
    photoUrl: `${DREAM_API_CONFIG.webBaseUrl}/images/faculty/imran-ali.jpg`,
    localPhoto: require('../../assets/images/faculty/imran-ali.jpg'),
    courseIds: ['chemistry-masterclass'],
  },
];

export const UI_COURSES: UiCourse[] = [
  {
    id: 'sts-jst-prep',
    title: 'STS / IBA Sukkur & JST Batch',
    fullTitle: 'STS / IBA Sukkur & JST\nPreparation Master Batch',
    teacherId: 'dilshad-murtaza',
    teacherName: 'Sir Dilshad Murtaza',
    teacherCredentials: 'M.Sc Physics, 8+ yrs experience',
    category: 'STS',
    price: 1500,
    priceLabel: 'Rs 1,500',
    rating: 4.9,
    reviewsCount: '1.4k',
    lecturesCount: 48,
    hoursLabel: '38 hrs',
    badge: 'Bestseller',
    letter: 'S',
    thumbColor: '#232329',
    thumbTextColor: '#FFFFFF',
    imageUrl: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=600&q=80',
    progressPercent: 68,
    completedLectures: 32,
    whatYouGet:
      'Complete Pedagogy & Teaching Methodology, STBB Science Class 4th–8th concepts, daily 20 MCQs practice tests with Sindhi explanations, and 500+ solved past papers PDF.',
    chapters: [
      { id: 'c1', title: '1. Lecture Method (Pedagogy)', duration: '14:20 min', status: 'done', progress: 100, videoId: 'VFVrHw5RR2o' },
      { id: 'c2', title: '2. Discussion & Case Studies', duration: '18:40 min', status: 'done', progress: 100, videoId: 'o7GIjpyL6qo' },
      { id: 'c3', title: '3. Human Brain & Nervous System', duration: '24:05 min', status: 'current', progress: 70, videoId: 'DLZ6h4QwgeQ' },
      { id: 'c4', title: '4. Kidney & Excretory System', duration: '21:30 min', status: 'locked', progress: 20, videoId: 'BfIFxPqyqdY' },
      { id: 'c5', title: '5. Assessment & Types (JST)', duration: '19:10 min', status: 'locked', progress: 0, videoId: 'YDS0zSJjap4' },
      { id: 'c6', title: '6. STS 500 Solved MCQs Drill', duration: '28:55 min', status: 'locked', progress: 0, videoId: 'bB8_K7JoMg0' },
    ],
  },
  {
    id: 'english-mastery',
    title: 'English Mastery Course',
    fullTitle: 'English Mastery Course:\nGrammar & Communication',
    teacherId: 'sabbir-ali',
    teacherName: 'Sir Sabbir Ali',
    teacherCredentials: 'M.A English Linguistics, 7+ yrs experience',
    category: 'English',
    price: 1200,
    priceLabel: 'Rs 1,200',
    rating: 4.8,
    reviewsCount: '960',
    lecturesCount: 36,
    hoursLabel: '24 hrs',
    badge: 'Video + Notes',
    letter: 'E',
    thumbColor: '#33415C',
    thumbTextColor: '#FFFFFF',
    imageUrl: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=600&q=80',
    progressPercent: 85,
    completedLectures: 30,
    whatYouGet:
      'Master English Grammar Rules from basic to advanced, Tenses, Active/Passive Voice, Direct/Indirect Speech, high-frequency STS/IBA vocabulary, and PDF study sheets.',
    chapters: [
      { id: 'e1', title: '1. Sentence Structure & Parts of Speech', duration: '15:10 min', status: 'done', progress: 100 },
      { id: 'e2', title: '2. All 12 Tenses in Daily Life', duration: '22:40 min', status: 'done', progress: 100 },
      { id: 'e3', title: '3. Active & Passive Voice Rules', duration: '18:20 min', status: 'current', progress: 65 },
    ],
  },
  {
    id: 'mathematics-engineering',
    title: 'Mathematics Foundation',
    fullTitle: 'Mathematics Foundation &\nProblem Solving',
    teacherId: 'zaheer-ali',
    teacherName: 'Sir Zaheer Ali',
    teacherCredentials: 'B.E. Graduate Engineer, 6+ yrs experience',
    category: 'Matric',
    price: 1200,
    priceLabel: 'Rs 1,200',
    rating: 4.9,
    reviewsCount: '1.1k',
    lecturesCount: 44,
    hoursLabel: '32 hrs',
    badge: 'Video + Notes',
    letter: 'M',
    thumbColor: '#E9BC2B',
    thumbTextColor: '#181818',
    imageUrl: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&w=600&q=80',
    progressPercent: 52,
    completedLectures: 23,
    whatYouGet:
      'Algebra, Equations, Geometry & Trigonometry from roots, IBA Sukkur STS Quantitative Math tricks, step-by-step solved textbook numericals, and weekly speed tests.',
    chapters: [
      { id: 'm1', title: '1. Real Numbers & Algebraic Roots', duration: '16:30 min', status: 'done', progress: 100 },
      { id: 'm2', title: '2. Quadratic Equations & Shortcuts', duration: '24:05 min', status: 'current', progress: 55 },
      { id: 'm3', title: '3. Quantitative Ratio & Percentages', duration: '20:15 min', status: 'locked', progress: 0 },
    ],
  },
  {
    id: 'chemistry-masterclass',
    title: 'Chemistry Masterclass',
    fullTitle: 'Chemistry Masterclass:\nClasses 9th, 10th, 11th & 12th',
    teacherId: 'imran-ali',
    teacherName: 'Sir Imran Ali',
    teacherCredentials: 'M.Sc Organic Chemistry, 6+ yrs experience',
    category: 'FSc',
    price: 1200,
    priceLabel: 'Rs 1,200',
    rating: 4.8,
    reviewsCount: '820',
    lecturesCount: 50,
    hoursLabel: '40 hrs',
    badge: 'Video + Notes',
    letter: 'C',
    thumbColor: '#A92B22',
    thumbTextColor: '#FFFFFF',
    imageUrl: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=600&q=80',
    progressPercent: 40,
    completedLectures: 20,
    whatYouGet:
      'Classes 9–12 STBB Chemistry complete textbook coverage, chemical equations, periodic table, organic reactions, handwritten Sindhi & English notes, and past 10 years solved papers.',
    chapters: [
      { id: 'ch1', title: '1. Acids, Bases & pH Scale', duration: '17:45 min', status: 'done', progress: 100 },
      { id: 'ch2', title: '2. Chemical Reactions & Balancing', duration: '23:10 min', status: 'current', progress: 40 },
    ],
  },
  {
    id: 'matric-science-board',
    title: 'STBB Class 9th & 10th Science',
    fullTitle: 'Sindh Board Class 9th & 10th\nScience (Physics & Biology)',
    teacherId: 'dilshad-murtaza',
    teacherName: 'Sir Dilshad Murtaza',
    teacherCredentials: 'M.Sc Physics, 8+ yrs experience',
    category: 'Matric',
    price: 1200,
    priceLabel: 'Rs 1,200',
    rating: 4.9,
    reviewsCount: '1.3k',
    lecturesCount: 56,
    hoursLabel: '44 hrs',
    badge: 'Video + Notes',
    letter: 'B',
    thumbColor: '#0E8A78',
    thumbTextColor: '#FFFFFF',
    imageUrl: 'https://images.unsplash.com/photo-1530026405186-ed1f139313f8?auto=format&fit=crop&w=600&q=80',
    progressPercent: 60,
    completedLectures: 34,
    whatYouGet:
      'Physics & Biology complete STBB syllabus, chapter-wise solved exercises, weekly quizzes, handwritten Sindhi & English PDF notes, and direct Q&A support.',
    chapters: [
      { id: 'b1', title: '1. Gaseous Exchange (Ch 1)', duration: '19:20 min', status: 'done', progress: 100 },
      { id: 'b2', title: '2. Homeostasis & Kidneys (Ch 2)', duration: '25:10 min', status: 'current', progress: 60, videoId: 'soazgsSAJME' },
    ],
  },
];

export const UI_NOTES: UiNote[] = [
  {
    id: 'bio-10-ch1-gaseous-exchange',
    title: 'Class 10th Biology: Ch 1 - Gaseous Exchange',
    sindhiTitle: 'ڪلاس ڏهون حياتيات: باب 1 - گئسن جي مٽاسٽا',
    subject: 'Biology',
    format: 'PDF',
    size: '34 MB',
    pagesCount: 32,
    description:
      'Complete STBB chapter covering human respiratory system, mechanism of breathing, respiratory disorders (Bronchitis, Emphysema, Pneumonia), and gaseous exchange in plants.',
    downloadUrl:
      'https://drive.google.com/file/d/19aqz9WMDoJAgz2yp1Bxy5rXZVMmM-gUQ/view?usp=sharing',
  },
  {
    id: 'bio-10-ch2-homeostasis',
    title: 'Class 10th Biology: Ch 2 - Homeostasis',
    sindhiTitle: 'ڪلاس ڏهون حياتيات: باب 2 - هوميوسٽاسس',
    subject: 'Biology',
    format: 'PDF',
    size: '36 MB',
    pagesCount: 28,
    description:
      'Detailed STBB textbook chapter on osmoregulation, thermoregulation, human urinary system, nephron structure & functioning, kidney stones, and dialysis.',
    downloadUrl:
      'https://drive.google.com/file/d/1wclBmnGIT6tnf-uh8ozudZX5Pe3PET2-/view?usp=sharing',
  },
  {
    id: 'bio-10-ch3-coordination-control',
    title: 'Class 10th Biology: Ch 3 - Coordination',
    sindhiTitle: 'ڪلاس ڏهون حياتيات: باب 3 - رابطو ۽ ضابطو',
    subject: 'Biology',
    format: 'PDF',
    size: '38 MB',
    pagesCount: 36,
    description:
      'Full chapter notes on human nervous system, neuron structure, reflex actions, brain & spinal cord divisions, and endocrine glands with hormonal functions.',
    downloadUrl:
      'https://drive.google.com/file/d/1GWNvvt4196gLz40gIR8RMpEEajUhZss2/view?usp=sharing',
  },
  {
    id: 'bio-10-ch4-support-movement',
    title: 'Class 10th Biology: Ch 4 - Support & Movement',
    sindhiTitle: 'ڪلاس ڏهون حياتيات: باب 4 - سھارو ۽ حرڪت',
    subject: 'Biology',
    format: 'PDF',
    size: '32 MB',
    pagesCount: 30,
    description:
      'Detailed coverage of human skeleton (axial & appendicular), joints types, cartilage & bone, and skeletal disorders (Arthritis & Osteoporosis).',
    downloadUrl:
      'https://drive.google.com/file/d/1JRIr6tOKQdYcpT9Pm4UX413zIz6J1D7k/view?usp=sharing',
  },
  {
    id: 'bio-10-ch5-reproduction',
    title: 'Class 10th Biology: Ch 5 - Reproduction',
    sindhiTitle: 'ڪلاس ڏهون حياتيات: باب 5 - پيدائشي عمل',
    subject: 'Biology',
    format: 'PDF',
    size: '41 MB',
    pagesCount: 42,
    description:
      'Asexual & sexual reproduction, pollination in plants, human reproductive systems, fertilization, and developmental stages in detail.',
    downloadUrl:
      'https://drive.google.com/file/d/13fZBTzvcdrTifK4iC1ReXcC4S7gJWWb0/view?usp=sharing',
  },
  {
    id: 'bio-10-ch6-inheritance',
    title: 'Class 10th Biology: Ch 6 - Inheritance & DNA',
    sindhiTitle: 'ڪلاس ڏهون حياتيات: باب 6 - وراثت ۽ جينيات',
    subject: 'Biology',
    format: 'PDF',
    size: '35 MB',
    pagesCount: 34,
    description:
      "Chromosomes, DNA structure and replication, Mendel's laws of inheritance, genotypes, phenotypes, and genetic variations.",
    downloadUrl:
      'https://drive.google.com/file/d/1EbJSRFcyE7jXH00DavNMTLcuYXsgGGTe/view?usp=sharing',
  },
  {
    id: 'sts-pedagogy-guide',
    title: 'Pedagogy & Teaching Methodology (JST/STS)',
    sindhiTitle: 'تدريسي طريقا ۽ پيڊاگاجي: جي ايس ٽي / ايس ٽي ايس',
    subject: 'STS / JST',
    format: 'PDF',
    size: '4.6 MB',
    pagesCount: 28,
    description:
      'Comprehensive guide on Lecture Method, Discussion Method, Formative vs Summative Assessment, and Team Teaching.',
    downloadUrl: `${DREAM_API_CONFIG.webBaseUrl}/notes`,
  },
  {
    id: 'physics-motion-units',
    title: 'Physics: Laws of Motion, Vectors & SI Units',
    sindhiTitle: 'فزڪس جا بنيادي قانون: حرڪت جا قانون',
    subject: 'Physics',
    format: 'PDF',
    size: '2.8 MB',
    pagesCount: 16,
    description:
      "Newton's three laws, speed vs velocity, acceleration, and essential physics formulas cheat sheet.",
    downloadUrl: `${DREAM_API_CONFIG.webBaseUrl}/notes`,
  },
  {
    id: 'chemistry-reactions-acids',
    title: 'Chemistry: Acids, Bases & Reactions',
    sindhiTitle: 'ڪيمسٽري: تيزاب، ڪشار ۽ ڪيميائي ردعمل',
    subject: 'Chemistry',
    format: 'PDF',
    size: '3.1 MB',
    pagesCount: 18,
    description:
      'pH scale, everyday acid uses, neutralisation, exothermic and endothermic reactions summarized with STBB book references.',
    downloadUrl: `${DREAM_API_CONFIG.webBaseUrl}/notes`,
  },
  {
    id: 'diagram-brain',
    title: 'Visual Diagram: Human Brain & Lobes (STBB)',
    sindhiTitle: 'انساني دماغ جي بناوٽ (رنگين خاڪو)',
    subject: 'Diagrams',
    format: 'IMG',
    size: '1.1 MB',
    pagesCount: 1,
    description:
      'Full-color notebook diagram with all 13 anatomical lobes and regions aligned with Class 8 Science Sindh Board.',
    downloadUrl: `${DREAM_API_CONFIG.webBaseUrl}/images/gallery/brain-structure.jpg`,
  },
];

export const UI_QUIZZES: UiQuiz[] = [
  {
    id: 'physics-logic-quiz',
    title: 'Physics & Science Logic Quiz',
    questionsCount: 10,
    durationMinutes: 15,
    scheduleBadge: 'Open',
    status: 'upcoming',
    questions: [
      {
        id: 'pq1',
        prompt: 'What is the unit of Force in the International System of Units (SI)?',
        options: ['Joule', 'Pascal', 'Newton', 'Watt'],
        correctIdx: 2,
      },
      {
        id: 'pq2',
        prompt: "According to Newton's First Law of Motion, an object at rest will remain at rest unless acted upon by a...?",
        options: ['Friction', 'Gravity', 'External Unbalanced Force', 'Momentum'],
        correctIdx: 2,
      },
      {
        id: 'pq3',
        prompt: 'What is the value of the acceleration due to gravity (g) on the surface of the Earth?',
        options: ['8.9 m/s²', '9.8 m/s²', '10.5 m/s²', '6.7 m/s²'],
        correctIdx: 1,
      },
      {
        id: 'pq4',
        prompt: 'Which of the following travels the fastest in a vacuum?',
        options: ['Sound', 'Light', 'Electricity', 'Heat'],
        correctIdx: 1,
      },
      {
        id: 'pq5',
        prompt: 'What is the formula for Momentum?',
        options: ['Mass × Gravity', 'Mass × Velocity', 'Force × Distance', 'Work / Time'],
        correctIdx: 1,
      },
    ],
  },
  {
    id: 'science-mock-test',
    title: 'STBB Science Mock Test',
    questionsCount: 9,
    durationMinutes: 15,
    scheduleBadge: 'Tomorrow',
    status: 'upcoming',
    questions: [
      {
        id: 'sq1',
        prompt: 'Which organelle is known as the powerhouse of the cell?',
        options: ['Nucleus', 'Mitochondria', 'Ribosome', 'Golgi Body'],
        correctIdx: 1,
      },
      {
        id: 'sq2',
        prompt: 'Which pigment gives leaves their green color?',
        options: ['Carotene', 'Chlorophyll', 'Xanthophyll', 'Anthocyanin'],
        correctIdx: 1,
      },
      {
        id: 'sq3',
        prompt: 'Which blood cells are responsible for fighting infections?',
        options: ['Red blood cells', 'White blood cells', 'Platelets', 'Plasma cells'],
        correctIdx: 1,
      },
      {
        id: 'sq4',
        prompt: "Which layer of the Earth's atmosphere contains the ozone layer?",
        options: ['Troposphere', 'Stratosphere', 'Mesosphere', 'Thermosphere'],
        correctIdx: 1,
      },
    ],
  },
  {
    id: 'mathematics-mock-test',
    title: 'Mathematics & Aptitude Test',
    questionsCount: 9,
    durationMinutes: 20,
    scheduleBadge: 'Fri',
    status: 'upcoming',
    questions: [
      {
        id: 'mq1',
        prompt: 'What is the square root of 64?',
        options: ['6', '7', '8', '9'],
        correctIdx: 2,
      },
      {
        id: 'mq2',
        prompt: 'What is the value of 15% of 200?',
        options: ['15', '20', '30', '40'],
        correctIdx: 2,
      },
      {
        id: 'mq3',
        prompt: 'What is the value of x in the equation: 3x + 7 = 22?',
        options: ['3', '4', '5', '6'],
        correctIdx: 2,
      },
      {
        id: 'mq4',
        prompt: 'What is the value of log₁₀(1000)?',
        options: ['1', '2', '3', '4'],
        correctIdx: 2,
      },
    ],
  },
  {
    id: 'sts-pedagogy-mock',
    title: 'STS / JST Pedagogy Drill',
    questionsCount: 15,
    durationMinutes: 20,
    scheduleBadge: 'Open',
    status: 'upcoming',
    questions: [
      {
        id: 'pd1',
        prompt: 'Which gas is primarily absorbed by plants during photosynthesis?',
        options: ['Oxygen', 'Carbon Dioxide', 'Nitrogen', 'Hydrogen'],
        correctIdx: 1,
      },
      {
        id: 'pd2',
        prompt: 'What is the pH level of chemically pure, neutral water at 25 °C?',
        options: ['5.0', '7.0', '9.0', '14.0'],
        correctIdx: 1,
      },
    ],
  },
  {
    id: 'biology-brain-completed',
    title: 'Class 8th Science: Human Brain',
    questionsCount: 10,
    durationMinutes: 15,
    scheduleBadge: '90%',
    status: 'completed',
    score: 9,
    timeTaken: '11:24',
    questions: [
      {
        id: 'bb1',
        prompt: 'Which organelle is known as the powerhouse of the cell?',
        options: ['Nucleus', 'Mitochondria', 'Ribosome', 'Golgi Body'],
        correctIdx: 1,
      },
    ],
  },
];

export const UI_PAYMENTS: UiPaymentRecord[] = [
  { id: 'pay-1', title: 'STS / IBA Sukkur & JST Batch', dateLabel: '07 Dec', method: 'JazzCash', amountLabel: 'Rs 1,500', status: 'Paid' },
  { id: 'pay-2', title: 'English Mastery Course', dateLabel: '02 Nov', method: 'EasyPaisa', amountLabel: 'Rs 1,200', status: 'Paid' },
  { id: 'pay-3', title: 'Chemistry Masterclass', dateLabel: '15 Sep', method: 'JazzCash', amountLabel: 'Rs 1,200', status: 'Paid' },
  { id: 'pay-4', title: 'Mathematics Foundation', dateLabel: '28 Aug', method: 'EasyPaisa', amountLabel: 'Rs 1,200', status: 'Paid' },
];

export const UI_NOTIFICATIONS: UiNotification[] = [
  { id: 'notif-1', title: 'STBB Science Mock Test tomorrow', subtitle: 'Tomorrow, 4:00 PM', icon: 'quiz', unread: true },
  { id: 'notif-2', title: 'Payment received', subtitle: 'Rs 1,500 via JazzCash', icon: 'payment', unread: true },
  { id: 'notif-3', title: 'New lecture added', subtitle: 'Human Brain & Nervous System (STBB)', icon: 'video', unread: false },
  { id: 'notif-4', title: 'Certificate ready', subtitle: 'English Mastery Course', icon: 'certificate', unread: false },
  { id: 'notif-5', title: 'New notes uploaded', subtitle: 'Class 10th Biology Ch 1–6 (STBB)', icon: 'notes', unread: false },
];

export const UI_FAQS = [
  {
    id: 'faq-1',
    question: 'How do I pay with JazzCash or EasyPaisa?',
    answer:
      'Go to Checkout, tap Continue to payment, select JazzCash or EasyPaisa, enter your mobile number and 4-digit MPIN, and approve the prompt on your phone.',
  },
  {
    id: 'faq-2',
    question: 'My payment was deducted but course is locked',
    answer:
      'Course access unlocks within 1–2 minutes. If it remains locked, check Payment history for your Transaction ID and tap Chat now to reach Sir Dilshad Murtaza’s team on WhatsApp.',
  },
  {
    id: 'faq-3',
    question: 'How do I download STBB Biology notes?',
    answer:
      'Open the Notes library, tap any Class 10th Biology chapter or STBB notes item, and tap the download button to open the Google Drive PDF directly.',
  },
  {
    id: 'faq-4',
    question: 'How do I get my certificate?',
    answer:
      'Complete 100% of a course’s lectures and pass the final quiz to unlock your downloadable Certificate of Completion.',
  },
  {
    id: 'faq-5',
    question: 'Are lectures available in Sindhi & English?',
    answer:
      'Yes! All Dreams Virtual Academy courses and notes are explained in clear Sindhi and English for STBB, STS, IBA Sukkur, and JST preparation.',
  },
];

export function getCourseById(id?: string): UiCourse {
  return UI_COURSES.find(c => c.id === id) ?? UI_COURSES[0]!;
}

export function getFacultyById(id?: string): UiFaculty {
  return UI_FACULTY.find(f => f.id === id) ?? UI_FACULTY[0]!;
}

export function getQuizById(id?: string): UiQuiz {
  return UI_QUIZZES.find(q => q.id === id) ?? UI_QUIZZES[0]!;
}

export function getNoteById(id?: string): UiNote {
  return UI_NOTES.find(n => n.id === id) ?? UI_NOTES[0]!;
}
