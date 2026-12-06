export interface UiCourse {
  id: string;
  title: string;
  fullTitle: string;
  teacherId: string;
  teacherName: string;
  teacherCredentials: string;
  category: 'Matric' | 'FSc' | 'ECAT' | 'English' | 'Computer';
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
  progressPercent?: number;
  completedLectures?: number;
  whatYouGet: string;
  chapters: Array<{
    id: string;
    title: string;
    duration: string;
    status: 'done' | 'current' | 'locked';
    progress?: number;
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
  courseIds: string[];
}

export interface UiNote {
  id: string;
  title: string;
  subject: string;
  format: string;
  size: string;
  pagesCount: number;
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
  level: 'FSc Pre-Medical',
  city: 'Ghotki, Sindh',
  coursesCount: 5,
  quizzesCount: 18,
  certificatesCount: 2,
};

export const UI_COURSES: UiCourse[] = [
  {
    id: 'matric-math',
    title: 'Matric Mathematics',
    fullTitle: 'Matric Mathematics:\nComplete Course',
    teacherId: 'ahmed-raza',
    teacherName: 'Sir Ahmed Raza',
    teacherCredentials: 'M.Sc Mathematics, 12 yrs experience',
    category: 'Matric',
    price: 2500,
    priceLabel: 'Rs 2,500',
    rating: 4.8,
    reviewsCount: '1.2k',
    lecturesCount: 48,
    hoursLabel: '36 hrs',
    badge: 'Bestseller',
    letter: 'M',
    thumbColor: '#232329',
    thumbTextColor: '#FFFFFF',
    progressPercent: 62,
    completedLectures: 30,
    whatYouGet:
      'Full video lectures, downloadable notes, 10 chapter quizzes, certificate on completion and teacher support in Q&A.',
    chapters: [
      { id: 'c1', title: '1. Introduction to the course', duration: '05:12 min', status: 'done', progress: 100 },
      { id: 'c2', title: '2. Real numbers', duration: '18:40 min', status: 'done', progress: 100 },
      { id: 'c3', title: '3. Quadratic equations', duration: '24:05 min', status: 'current', progress: 70 },
      { id: 'c4', title: '4. Factorisation methods', duration: '21:30 min', status: 'locked', progress: 20 },
      { id: 'c5', title: '5. Practice session 1', duration: '32:10 min', status: 'locked', progress: 0 },
      { id: 'c6', title: '6. Sets and functions', duration: '19:55 min', status: 'locked', progress: 0 },
    ],
  },
  {
    id: 'fsc-physics-1',
    title: 'FSc Physics Part 1',
    fullTitle: 'FSc Physics Part 1:\nComplete Course',
    teacherId: 'hina-malik',
    teacherName: 'Ms. Hina Malik',
    teacherCredentials: 'M.Phil Physics, 9 yrs experience',
    category: 'FSc',
    price: 3000,
    priceLabel: 'Rs 3,000',
    rating: 4.9,
    reviewsCount: '980',
    lecturesCount: 54,
    hoursLabel: '42 hrs',
    badge: 'Video + Notes',
    letter: 'F',
    thumbColor: '#E9BC2B',
    thumbTextColor: '#181818',
    progressPercent: 45,
    completedLectures: 24,
    whatYouGet:
      'Full video lectures, numericals workbook, chapter MCQs, and live doubt sessions.',
    chapters: [
      { id: 'p1', title: '1. Measurements & Units', duration: '14:20 min', status: 'done', progress: 100 },
      { id: 'p2', title: '2. Vectors & Equilibrium', duration: '26:10 min', status: 'current', progress: 60 },
      { id: 'p3', title: '3. Motion & Force', duration: '29:00 min', status: 'locked', progress: 0 },
    ],
  },
  {
    id: 'english-spoken',
    title: 'English Spoken Course',
    fullTitle: 'English Spoken Course:\nFluency & Grammar',
    teacherId: 'bilal-khan',
    teacherName: 'Sir Bilal Khan',
    teacherCredentials: 'MA English, 10 yrs experience',
    category: 'English',
    price: 1800,
    priceLabel: 'Rs 1,800',
    rating: 4.7,
    reviewsCount: '840',
    lecturesCount: 32,
    hoursLabel: '22 hrs',
    badge: 'Video + Notes',
    letter: 'E',
    thumbColor: '#33415C',
    thumbTextColor: '#FFFFFF',
    progressPercent: 88,
    completedLectures: 28,
    whatYouGet:
      'Daily speaking drills, grammar cheat sheets, vocabulary decks, and certificate.',
    chapters: [
      { id: 'e1', title: '1. Sentence Structure', duration: '12:15 min', status: 'done', progress: 100 },
      { id: 'e2', title: '2. Tenses in Daily Life', duration: '19:45 min', status: 'done', progress: 100 },
    ],
  },
  {
    id: 'ecat-prep',
    title: 'ECAT Complete Prep',
    fullTitle: 'ECAT Complete Prep:\nEngineering Entry Test',
    teacherId: 'usman-ali',
    teacherName: 'Dr. Usman Ali',
    teacherCredentials: 'PhD Engineering, 14 yrs experience',
    category: 'ECAT',
    price: 4500,
    priceLabel: 'Rs 4,500',
    rating: 4.9,
    reviewsCount: '1.5k',
    lecturesCount: 80,
    hoursLabel: '64 hrs',
    badge: 'Video + Notes',
    letter: 'E',
    thumbColor: '#0E8A78',
    thumbTextColor: '#FFFFFF',
    progressPercent: 30,
    completedLectures: 24,
    whatYouGet:
      'Complete ECAT syllabus, 1000+ past paper MCQs, timed mock tests, and formula sheets.',
    chapters: [
      { id: 'ec1', title: '1. ECAT Strategy & Pattern', duration: '10:00 min', status: 'done', progress: 100 },
      { id: 'ec2', title: '2. Calculus & Limits', duration: '31:20 min', status: 'current', progress: 45 },
    ],
  },
  {
    id: 'cs-ics',
    title: 'Computer Science ICS',
    fullTitle: 'Computer Science ICS:\nProgramming & Logic',
    teacherId: 'sana-tariq',
    teacherName: 'Ms. Sana Tariq',
    teacherCredentials: 'MS Computer Science, 8 yrs experience',
    category: 'Computer',
    price: 2200,
    priceLabel: 'Rs 2,200',
    rating: 4.6,
    reviewsCount: '620',
    lecturesCount: 40,
    hoursLabel: '28 hrs',
    badge: 'Video + Notes',
    letter: 'C',
    thumbColor: '#A92B22',
    thumbTextColor: '#FFFFFF',
    progressPercent: 50,
    completedLectures: 20,
    whatYouGet:
      'C programming labs, database concepts, solved board papers, and notes.',
    chapters: [
      { id: 'cs1', title: '1. Data Basics', duration: '15:10 min', status: 'done', progress: 100 },
      { id: 'cs2', title: '2. Algorithms & Flowcharts', duration: '22:00 min', status: 'current', progress: 50 },
    ],
  },
];

export const UI_FACULTY: UiFaculty[] = [
  {
    id: 'ahmed-raza',
    initials: 'AR',
    name: 'Sir Ahmed Raza',
    subject: 'Mathematics',
    credentials: 'M.Sc Mathematics · 12 years teaching',
    rating: 4.8,
    coursesCount: 12,
    studentsLabel: '8.4k',
    about:
      'Sir Ahmed makes algebra and geometry simple with step-by-step examples and board-style solved papers.',
    courseIds: ['matric-math', 'ecat-prep'],
  },
  {
    id: 'hina-malik',
    initials: 'HM',
    name: 'Ms. Hina Malik',
    subject: 'Physics',
    credentials: 'M.Phil Physics · 9 years teaching',
    rating: 4.9,
    coursesCount: 11,
    studentsLabel: '6.2k',
    about:
      'Ms. Hina breaks down mechanics, optics, and numericals with visual derivations for FSc and ECAT students.',
    courseIds: ['fsc-physics-1'],
  },
  {
    id: 'bilal-khan',
    initials: 'BK',
    name: 'Sir Bilal Khan',
    subject: 'English',
    credentials: 'MA English · 10 years teaching',
    rating: 4.7,
    coursesCount: 14,
    studentsLabel: '7.1k',
    about:
      'Sir Bilal helps students master English grammar, comprehension, and confident spoken communication.',
    courseIds: ['english-spoken'],
  },
  {
    id: 'usman-ali',
    initials: 'UA',
    name: 'Dr. Usman Ali',
    subject: 'ECAT Prep',
    credentials: 'PhD Engineering · 14 years teaching',
    rating: 4.9,
    coursesCount: 17,
    studentsLabel: '11.2k',
    about:
      'Dr. Usman specializes in university entry test preparation, shortcut tricks, and past paper analysis.',
    courseIds: ['ecat-prep'],
  },
  {
    id: 'sana-tariq',
    initials: 'ST',
    name: 'Ms. Sana Tariq',
    subject: 'Computer',
    credentials: 'MS Computer Science · 8 years teaching',
    rating: 4.6,
    coursesCount: 20,
    studentsLabel: '5.4k',
    about:
      'Ms. Sana teaches programming fundamentals, databases, and ICS board exam preparation.',
    courseIds: ['cs-ics'],
  },
];

export const UI_NOTES: UiNote[] = [
  { id: 'n1', title: 'Chapter 4: Quadratic equations', subject: 'Mathematics', format: 'PDF', size: '1.2 MB', pagesCount: 14 },
  { id: 'n2', title: "Newton's laws summary", subject: 'Physics', format: 'PDF', size: '860 KB', pagesCount: 9 },
  { id: 'n3', title: 'Grammar rules cheat sheet', subject: 'English', format: 'PDF', size: '540 KB', pagesCount: 6 },
  { id: 'n4', title: 'ECAT past papers 2019-24', subject: 'ECAT', format: 'PDF', size: '4.8 MB', pagesCount: 48 },
  { id: 'n5', title: 'Algorithms basics', subject: 'Computer', format: 'PDF', size: '2.1 MB', pagesCount: 18 },
  { id: 'n6', title: 'Trigonometry formulas', subject: 'Mathematics', format: 'PDF', size: '300 KB', pagesCount: 4 },
  { id: 'n7', title: 'Organic chemistry map', subject: 'Chemistry', format: 'PDF', size: '1.7 MB', pagesCount: 12 },
];

export const UI_QUIZZES: UiQuiz[] = [
  { id: 'q1', title: 'Algebra Test 3', questionsCount: 20, durationMinutes: 30, scheduleBadge: 'Tomorrow', status: 'upcoming' },
  { id: 'q2', title: 'Physics: Motion', questionsCount: 15, durationMinutes: 20, scheduleBadge: 'Fri', status: 'upcoming' },
  { id: 'q3', title: 'English Grammar', questionsCount: 25, durationMinutes: 25, scheduleBadge: 'Sun', status: 'upcoming' },
  { id: 'q4', title: 'ECAT Mock 1', questionsCount: 100, durationMinutes: 120, scheduleBadge: 'Open', status: 'upcoming' },
  { id: 'q5', title: 'Chemistry: Bonds', questionsCount: 15, durationMinutes: 15, scheduleBadge: 'Open', status: 'upcoming' },
  { id: 'q6', title: 'Quadratic Equations Quiz', questionsCount: 20, durationMinutes: 25, scheduleBadge: '85%', status: 'completed', score: 17, timeTaken: '18:42' },
  { id: 'q7', title: 'Vectors & Scalars Test', questionsCount: 15, durationMinutes: 20, scheduleBadge: '93%', status: 'completed', score: 14, timeTaken: '14:10' },
];

export const UI_PAYMENTS: UiPaymentRecord[] = [
  { id: 'pay-1', title: 'Matric Math + ECAT Prep', dateLabel: '07 Dec', method: 'JazzCash', amountLabel: 'Rs 6,300', status: 'Paid' },
  { id: 'pay-2', title: 'English Spoken Course', dateLabel: '02 Nov', method: 'EasyPaisa', amountLabel: 'Rs 1,800', status: 'Paid' },
  { id: 'pay-3', title: 'FSc Physics Part 1', dateLabel: '15 Sep', method: 'JazzCash', amountLabel: 'Rs 3,000', status: 'Paid' },
  { id: 'pay-4', title: 'Computer Basics', dateLabel: '28 Aug', method: 'EasyPaisa', amountLabel: 'Rs 1,200', status: 'Paid' },
  { id: 'pay-5', title: 'Chemistry Notes Pack', dateLabel: '10 Aug', method: 'JazzCash', amountLabel: 'Rs 500', status: 'Paid' },
];

export const UI_NOTIFICATIONS: UiNotification[] = [
  { id: 'notif-1', title: 'Algebra Test 3 starts tomorrow', subtitle: 'Tomorrow, 4:00 PM', icon: 'quiz', unread: true },
  { id: 'notif-2', title: 'Payment received', subtitle: 'Rs 6,300 via JazzCash', icon: 'payment', unread: true },
  { id: 'notif-3', title: 'New lecture added', subtitle: 'Matric Math: Lecture 13', icon: 'video', unread: false },
  { id: 'notif-4', title: 'Certificate ready', subtitle: 'English Spoken Course', icon: 'certificate', unread: false },
  { id: 'notif-5', title: 'New notes uploaded', subtitle: 'ECAT past papers 2024', icon: 'notes', unread: false },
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
      'Course access unlocks within 1–2 minutes. If it remains locked, check Payment history for your Transaction ID and tap Chat now to reach support.',
  },
  {
    id: 'faq-3',
    question: 'How do I download notes?',
    answer:
      'Open any course or the Notes library, tap the download icon next to any PDF, and it will be saved for offline reading.',
  },
  {
    id: 'faq-4',
    question: 'How do I get my certificate?',
    answer:
      'Complete 100% of a course’s lectures and pass the final quiz to unlock your downloadable Certificate of Completion.',
  },
  {
    id: 'faq-5',
    question: 'Can I watch lectures offline?',
    answer:
      'Yes, you can download lectures over Wi-Fi (configured in Settings) and watch them anytime without internet.',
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
