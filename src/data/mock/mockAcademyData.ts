import type {
  Announcement,
  Course,
  PracticeAssessment,
  StudyNote,
  SubjectCategory,
  VideoLecture,
} from '../../domain/models/academy';

export const SUBJECT_CATEGORIES: SubjectCategory[] = [
  'All',
  'Science',
  'Physics',
  'Biology',
  'Chemistry',
  'Mathematics',
  'English',
  'Pedagogy',
  'Ecology',
  'Test Prep',
];

export const MOCK_ANNOUNCEMENTS: Announcement[] = [
  {
    id: 'ann-1',
    title: 'Guest Preview Access Open',
    body: 'Explore public STBB Science lectures, notes, and daily quizzes without an account. Sign in will sync personal progress once Supabase is connected.',
    publishedLabel: 'Academy Notice',
  },
  {
    id: 'ann-2',
    title: 'STS / IBA Sukkur & JST Batch',
    body: 'New structured preparation batch covering Pedagogy, General Science, English, and Mathematics. Contact admission support on WhatsApp for schedule details.',
    publishedLabel: 'Admissions',
  },
];

export const MOCK_COURSES: Course[] = [
  {
    id: 'course-sts-jst',
    title: 'STS / IBA Sukkur & JST Preparation',
    category: 'Test Prep',
    targetExamOrClass: 'BPS 5–15 • JST / PST',
    deliveryMode: 'Live Online Batch',
    durationLabel: '12 Weeks',
    summary:
      'Focused preparation for IBA Sukkur (STS), JST, and PST covering STBB Science, English, Mathematics, and Pedagogy.',
    outcomes: [
      'Master core STBB Science concepts from Classes 4 to 10',
      'Build speed and accuracy on STS-style MCQs',
      'Practice Pedagogy and classroom assessment fundamentals',
    ],
    accessPolicy: 'public',
    instructorName: 'Dreams Academy Faculty',
    instructorRole: 'Competitive Exam & Science Team',
    scheduleNote: 'Admission & batch timings confirmed via WhatsApp support',
    featured: true,
    lessons: [
      {
        id: 'les-sts-1',
        courseId: 'course-sts-jst',
        title: 'Orientation: STS & JST Exam Blueprint',
        durationLabel: '14 min',
        isPublicPreview: true,
        summary:
          'Overview of subject weightage, STBB textbook alignment, and effective daily MCQ practice habits.',
        language: 'Sindhi / English',
        keyPoints: [
          'STBB Science chapters frequently tested in STS',
          'Time management for 100-MCQ papers',
          'Avoiding common distractors in Pedagogy',
        ],
      },
      {
        id: 'les-sts-2',
        courseId: 'course-sts-jst',
        title: 'Cell Structure & Organelles (STBB)',
        durationLabel: '22 min',
        isPublicPreview: true,
        summary:
          'Clear breakdown of plant vs animal cells, mitochondria, chloroplasts, and nucleus functions.',
        language: 'Sindhi / English',
        keyPoints: [
          'Key differences between prokaryotic and eukaryotic cells',
          'Functions of cell membrane and cell wall',
          'High-yield diagram labels for exams',
        ],
      },
      {
        id: 'les-sts-3',
        courseId: 'course-sts-jst',
        title: 'Pedagogy: Bloom’s Taxonomy & Assessment',
        durationLabel: '26 min',
        isPublicPreview: false,
        summary:
          'Enrolled batch session covering cognitive domains, formative vs summative assessment, and lesson planning.',
        language: 'English',
        keyPoints: [
          'Six levels of Bloom’s Taxonomy',
          'Diagnostic vs formative evaluation',
          'Classroom management scenarios',
        ],
      },
    ],
  },
  {
    id: 'course-stbb-9-10',
    title: 'Sindh Board Class 9th & 10th Science',
    category: 'Science',
    targetExamOrClass: 'STBB Class 9–10',
    deliveryMode: 'Recorded + Live Support',
    durationLabel: 'Full Syllabus',
    summary:
      'Concept-first Physics, Chemistry, and Biology aligned strictly with Sindh Textbook Board chapters and board patterns.',
    outcomes: [
      'Understand core formulas and laws instead of rote memorization',
      'Review labelled diagrams and chapter-wise solved questions',
      'Test readiness with chapter MCQs',
    ],
    accessPolicy: 'public',
    instructorName: 'Dreams Academy Faculty',
    instructorRole: 'STBB Science Specialists',
    featured: true,
    lessons: [
      {
        id: 'les-stbb-1',
        courseId: 'course-stbb-9-10',
        title: 'Kinematics: Speed, Velocity & Acceleration',
        durationLabel: '19 min',
        isPublicPreview: true,
        summary:
          'Visual explanation of motion graphs, scalar vs vector quantities, and equations of motion.',
        language: 'Sindhi / English',
        keyPoints: [
          'Distance vs displacement with real examples',
          'Reading velocity-time graphs',
          'Unit conversions (km/h to m/s)',
        ],
      },
      {
        id: 'les-stbb-2',
        courseId: 'course-stbb-9-10',
        title: 'Chemical Bonding & Valency Basics',
        durationLabel: '24 min',
        isPublicPreview: false,
        summary:
          'Ionic and covalent bonds explained with dot-and-cross diagrams from STBB Chemistry.',
        language: 'Sindhi / English',
        keyPoints: [
          'Octet rule and valence shell electrons',
          'Properties of ionic vs covalent compounds',
        ],
      },
    ],
  },
  {
    id: 'course-english-mastery',
    title: 'English Mastery: Grammar & Comprehension',
    category: 'English',
    targetExamOrClass: 'Classes 7–12 & Test Prep',
    deliveryMode: 'Recorded Series',
    durationLabel: '8 Weeks',
    summary:
      'Parts of speech, tenses, active/passive voice, narration, and reading comprehension for school & competitive tests.',
    outcomes: [
      'Eliminate common tense and preposition errors',
      'Solve sentence correction and synonym/antonym items',
      'Improve reading speed for unseen passages',
    ],
    accessPolicy: 'public',
    instructorName: 'Dreams Academy Faculty',
    instructorRole: 'English Language Team',
    featured: true,
    lessons: [
      {
        id: 'les-eng-1',
        courseId: 'course-english-mastery',
        title: 'Tenses Map: Present, Past & Future',
        durationLabel: '18 min',
        isPublicPreview: true,
        summary:
          'A single structured timeline to master all 12 English tenses with practical test examples.',
        language: 'Sindhi / English',
        keyPoints: [
          'Simple vs continuous aspect',
          'Perfect tense signal words',
          'Common exam traps in subject-verb agreement',
        ],
      },
    ],
  },
  {
    id: 'course-chemistry-master',
    title: 'Chemistry Masterclass (STBB)',
    category: 'Chemistry',
    targetExamOrClass: 'Classes 9–12',
    deliveryMode: 'Recorded + Live Support',
    durationLabel: '10 Weeks',
    summary:
      'Atomic structure, periodic trends, stoichiometry, acids-bases, and organic chemistry fundamentals.',
    outcomes: [
      'Balance chemical equations confidently',
      'Calculate molar mass and mole ratios step-by-step',
    ],
    accessPolicy: 'enrolled',
    instructorName: 'Dreams Academy Faculty',
    instructorRole: 'Chemistry Department',
    featured: false,
    lessons: [
      {
        id: 'les-chem-1',
        courseId: 'course-chemistry-master',
        title: 'Mole Concept & Avogadro’s Number',
        durationLabel: '21 min',
        isPublicPreview: true,
        summary:
          'Step-by-step numericals converting grams, moles, and particles.',
        language: 'English',
        keyPoints: ['Definition of mole', 'Molar mass calculation'],
      },
    ],
  },
  {
    id: 'course-math-foundation',
    title: 'Mathematics Foundation',
    category: 'Mathematics',
    targetExamOrClass: 'Classes 7–10 & STS',
    deliveryMode: 'Recorded Series',
    durationLabel: '8 Weeks',
    summary:
      'Percentages, ratios, linear equations, algebraic identities, and geometry essentials for school and BPS 5–15 tests.',
    outcomes: [
      'Solve percentage and ratio word problems quickly',
      'Build strong algebra fundamentals without calculators',
    ],
    accessPolicy: 'public',
    instructorName: 'Dreams Academy Faculty',
    instructorRole: 'Mathematics Team',
    featured: false,
    lessons: [
      {
        id: 'les-math-1',
        courseId: 'course-math-foundation',
        title: 'Percentage & Ratio Shortcuts',
        durationLabel: '16 min',
        isPublicPreview: true,
        summary:
          'Mental math techniques for percentage increase/decrease and proportion questions.',
        language: 'Sindhi / English',
        keyPoints: ['Fraction-to-percentage table', 'Direct vs inverse ratio'],
      },
    ],
  },
];

export const MOCK_VIDEOS: VideoLecture[] = [
  {
    id: 'vid-1',
    title: 'Human Digestive System & Enzymes',
    category: 'Biology',
    durationLabel: '17:40',
    language: 'Sindhi / English',
    topicTag: 'STBB Biology • Digestion',
    description:
      'Walkthrough of mouth, stomach, small intestine, and key digestive enzymes with labelled diagram cues.',
    accessPolicy: 'public',
    instructorName: 'Dreams Academy Faculty',
    keyTakeaways: [
      'Amylase, pepsin, and lipase roles',
      'Absorption in small intestine villi',
      'Common STS biology MCQs',
    ],
  },
  {
    id: 'vid-2',
    title: 'Newton’s Laws of Motion Explained',
    category: 'Physics',
    durationLabel: '21:15',
    language: 'Sindhi / English',
    topicTag: 'STBB Physics • Mechanics',
    description:
      'Inertia, F = ma, and action-reaction pairs illustrated with everyday examples and board numericals.',
    accessPolicy: 'public',
    instructorName: 'Dreams Academy Faculty',
    keyTakeaways: [
      'First law & inertia',
      'Second law unit derivation (Newton)',
      'Third law force pairs',
    ],
  },
  {
    id: 'vid-3',
    title: 'Ecosystems, Food Chains & Biomes',
    category: 'Ecology',
    durationLabel: '15:20',
    language: 'English',
    topicTag: 'Ecology • Environment',
    description:
      'Producers, consumers, decomposers, and energy pyramid flow in terrestrial and aquatic ecosystems.',
    accessPolicy: 'public',
    keyTakeaways: [
      '10% energy transfer rule',
      'Abiotic vs biotic components',
    ],
  },
  {
    id: 'vid-4',
    title: 'JST / PST Pedagogy: Child-Centered Learning',
    category: 'Pedagogy',
    durationLabel: '24:05',
    language: 'Sindhi / English',
    topicTag: 'Pedagogy • Teaching Methods',
    description:
      'Active learning strategies, scaffolding, and classroom questioning techniques for PST/JST candidates.',
    accessPolicy: 'enrolled',
    instructorName: 'Dreams Academy Faculty',
    keyTakeaways: [
      'Constructivist classroom principles',
      'Formative feedback techniques',
    ],
  },
  {
    id: 'vid-5',
    title: 'Periodic Table Trends: Ionization & Electronegativity',
    category: 'Chemistry',
    durationLabel: '19:50',
    language: 'English',
    topicTag: 'STBB Chemistry • Periodicity',
    description:
      'How atomic radius, ionization energy, and electronegativity vary across periods and down groups.',
    accessPolicy: 'public',
    keyTakeaways: [
      'Shielding effect down a group',
      'Nuclear charge across a period',
    ],
  },
];

export const MOCK_NOTES: StudyNote[] = [
  {
    id: 'note-1',
    title: 'Cell Organelles Quick Revision Sheet',
    subject: 'Biology',
    classOrExam: 'Class 9 STBB / STS',
    resourceType: 'Diagram',
    fileSizeLabel: '1.4 MB',
    language: 'Sindhi / English',
    accessPolicy: 'public',
    previewExcerpt:
      'Nucleus controls cell activities and stores DNA. Mitochondria generate ATP via aerobic respiration. Ribosomes synthesize proteins.',
  },
  {
    id: 'note-2',
    title: 'Physics Formula Handbook (Mechanics & Optics)',
    subject: 'Physics',
    classOrExam: 'Classes 9–10 STBB',
    resourceType: 'Summary',
    fileSizeLabel: '2.1 MB',
    language: 'English',
    accessPolicy: 'public',
    previewExcerpt:
      'v = u + at | s = ut + ½at² | F = ma | P = W/t | 1/f = 1/p + 1/q. Includes SI units and dimensional checks.',
  },
  {
    id: 'note-3',
    title: 'STS BPS 5–15 Solved Past-Pattern MCQs',
    subject: 'Test Prep',
    classOrExam: 'STS / IBA Sukkur',
    resourceType: 'Solved Questions',
    fileSizeLabel: '3.0 MB',
    language: 'English',
    accessPolicy: 'public',
    previewExcerpt:
      'Curated practice set covering General Science, English Prepositions, Basic Arithmetic, and Pakistan Studies.',
  },
  {
    id: 'note-4',
    title: 'Pedagogy & Educational Psychology Full Pack',
    subject: 'Pedagogy',
    classOrExam: 'JST / PST Batch',
    resourceType: 'PDF Notes',
    fileSizeLabel: '4.6 MB',
    language: 'Sindhi / English',
    accessPolicy: 'enrolled',
    previewExcerpt:
      'Available to enrolled batch learners. Covers Piaget, Vygotsky, Bloom’s Taxonomy, and curriculum design.',
  },
];

export const MOCK_ASSESSMENTS: PracticeAssessment[] = [
  {
    id: 'quiz-daily-science',
    title: 'Daily Science & STBB Quick Quiz',
    kind: 'daily_quiz',
    category: 'Science',
    targetExam: 'Public Daily Practice',
    durationMinutes: null,
    questionCount: 5,
    guestAllowed: true,
    instructions: [
      '5 multiple-choice questions from STBB General Science.',
      'No timer — focus on accuracy and read explanations after submitting.',
      'Guest attempts are stored locally on this device only.',
    ],
    questions: [
      {
        id: 'q1',
        prompt: 'Which organelle is known as the powerhouse of the cell?',
        options: ['Golgi apparatus', 'Mitochondrion', 'Lysosome', 'Ribosome'],
      },
      {
        id: 'q2',
        prompt: 'What is the SI unit of Force?',
        options: ['Joule', 'Watt', 'Newton', 'Pascal'],
      },
      {
        id: 'q3',
        prompt: 'Which gas makes up approximately 78% of Earth’s atmosphere?',
        options: ['Oxygen', 'Carbon dioxide', 'Nitrogen', 'Argon'],
      },
      {
        id: 'q4',
        prompt: 'What is the pH value of pure neutral water at 25°C?',
        options: ['0', '5', '7', '14'],
      },
      {
        id: 'q5',
        prompt: 'In plants, photosynthesis primarily takes place inside the:',
        options: ['Chloroplast', 'Vacuole', 'Centriole', 'Cell wall'],
      },
    ],
  },
  {
    id: 'quiz-english-prep',
    title: 'English Grammar & Prepositions Drill',
    kind: 'daily_quiz',
    category: 'English',
    targetExam: 'STS / Classes 8–12',
    durationMinutes: null,
    questionCount: 4,
    guestAllowed: true,
    instructions: [
      '4 grammar questions tailored for school and STS tests.',
      'Submit to view correct answers and short grammar notes.',
    ],
    questions: [
      {
        id: 'eq1',
        prompt: 'She is proficient _____ mathematics and physics.',
        options: ['at', 'in', 'on', 'with'],
      },
      {
        id: 'eq2',
        prompt: 'Neither the teacher nor the students _____ absent today.',
        options: ['was', 'is', 'were', 'has been'],
      },
      {
        id: 'eq3',
        prompt: 'Choose the correct passive voice: "Ali wrote a letter."',
        options: [
          'A letter is written by Ali.',
          'A letter was written by Ali.',
          'A letter has been written by Ali.',
          'A letter wrote by Ali.',
        ],
      },
      {
        id: 'eq4',
        prompt: 'He has been studying here _____ 2022.',
        options: ['for', 'from', 'since', 'by'],
      },
    ],
  },
  {
    id: 'mock-sts-full',
    title: 'STS / IBA Sukkur Sample Mock Test',
    kind: 'mock_test',
    category: 'Test Prep',
    targetExam: 'BPS 5–15 Screening',
    durationMinutes: 10,
    questionCount: 5,
    guestAllowed: true,
    instructions: [
      'Timed 10-minute sample mock test (5 representative questions).',
      'Answers are graded on submission; review explanations at the end.',
      'Sign in later to save attempt history to your cloud profile.',
    ],
    questions: [
      {
        id: 'mq1',
        prompt: 'If 25% of a number is 45, what is the number?',
        options: ['135', '160', '180', '200'],
      },
      {
        id: 'mq2',
        prompt: 'Which vitamin is produced in the human skin upon sunlight exposure?',
        options: ['Vitamin A', 'Vitamin C', 'Vitamin D', 'Vitamin K'],
      },
      {
        id: 'mq3',
        prompt: 'The speed of light in vacuum is approximately:',
        options: [
          '3 × 10⁶ m/s',
          '3 × 10⁸ m/s',
          '3 × 10⁵ m/s',
          '1.5 × 10⁸ m/s',
        ],
      },
      {
        id: 'mq4',
        prompt: 'Which pedagogy approach emphasizes learning through active inquiry?',
        options: [
          'Rote memorization',
          'Constructivism',
          'Passive lecturing',
          'Dictation only',
        ],
      },
      {
        id: 'mq5',
        prompt: 'What is the chemical formula of Sodium Chloride?',
        options: ['Na₂Cl', 'NaCl', 'KCl', 'CaCl₂'],
      },
    ],
  },
  {
    id: 'mock-jst-enrolled',
    title: 'JST Full Pedagogy & Science Test',
    kind: 'mock_test',
    category: 'Pedagogy',
    targetExam: 'Enrolled Batch Only',
    durationMinutes: 45,
    questionCount: 40,
    guestAllowed: false,
    instructions: [
      'Reserved for enrolled JST/PST batch learners.',
      'Sign in with an enrolled account to unlock this mock test.',
    ],
    questions: [],
  },
];

// Kept internal to the repository layer so client UI never sees answer keys before submission.
export const MOCK_ANSWER_KEYS: Record<
  string,
  Record<string, { correctIndex: number; explanation: string }>
> = {
  'quiz-daily-science': {
    q1: {
      correctIndex: 1,
      explanation: 'Mitochondria produce ATP energy through cellular respiration.',
    },
    q2: {
      correctIndex: 2,
      explanation: 'Force is measured in Newtons (N = kg·m/s²).',
    },
    q3: {
      correctIndex: 2,
      explanation: 'Dry air is roughly 78% Nitrogen and 21% Oxygen.',
    },
    q4: {
      correctIndex: 2,
      explanation: 'Pure water has a neutral pH of 7 at 25°C.',
    },
    q5: {
      correctIndex: 0,
      explanation: 'Chloroplasts contain chlorophyll and carry out photosynthesis.',
    },
  },
  'quiz-english-prep': {
    eq1: {
      correctIndex: 1,
      explanation: '"Proficient in" is the standard collocation for a subject or skill.',
    },
    eq2: {
      correctIndex: 2,
      explanation:
        'With "neither...nor", the verb agrees with the nearer subject ("students" -> plural "were").',
    },
    eq3: {
      correctIndex: 1,
      explanation: 'Simple past active ("wrote") becomes "was written" in passive voice.',
    },
    eq4: {
      correctIndex: 2,
      explanation: '"Since" is used with a specific starting point in time (2022).',
    },
  },
  'mock-sts-full': {
    mq1: {
      correctIndex: 2,
      explanation: '45 ÷ 0.25 = 45 × 4 = 180.',
    },
    mq2: {
      correctIndex: 2,
      explanation: 'UVB sunlight triggers Vitamin D synthesis in the skin.',
    },
    mq3: {
      correctIndex: 1,
      explanation: 'Speed of light c ≈ 3 × 10⁸ m/s.',
    },
    mq4: {
      correctIndex: 1,
      explanation: 'Constructivism centers on active learner inquiry and building knowledge.',
    },
    mq5: {
      correctIndex: 1,
      explanation: 'Sodium (Na⁺) and Chloride (Cl⁻) combine in a 1:1 ratio as NaCl.',
    },
  },
};
