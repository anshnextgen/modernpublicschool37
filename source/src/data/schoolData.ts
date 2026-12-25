export const SCHOOL = {
  name: 'Modern Public School',
  shortName: 'MPS Sector 37',
  tagline: 'Light! Life!! Love!!!',
  established: 1974,
  yearsOfExcellence: 52,
  affiliationNo: '530780',
  schoolCode: '40753',
  board: 'Central Board of Secondary Education (CBSE), New Delhi',
  address: 'Sector 37, Faridabad, Haryana – 121003',
  originText: 'Sarai Khwaja, Faridabad, Haryana',
  email: 'modernpublicschool37@hotmail.com',
  website: 'https://www.modernpublicschool37.in/',
  campusProUrl: 'https://app.campuspro.in/',
  campusProSupportName: 'Mr. Vijay',
  campusProSupportPhone: '9910036615',
  youtubeInspectionUrl: 'https://www.youtube.com/watch?v=3F8pvYOvehw',
  receptionHours: '8:30 a.m. – 3:00 p.m. (Working Days)',
  primaryPhone: '0129-2272727',
  // Configurable WhatsApp admissions enquiry number (international format, no + or spaces)
  whatsappNumber: '919811575643',
  phones: [
    { display: '0129-2272727', tel: '+911292272727', label: 'Main Reception' },
    { display: '0129-4136037', tel: '+911294136037', label: 'Admissions Desk' },
    { display: '0129-2276373', tel: '+911292276373', label: 'Office Line 2' },
    { display: '0129-2252525', tel: '+911292252525', label: 'Office Line 3' },
    { display: '0129-2254112', tel: '+911292254112', label: 'Accounts & Admin' },
  ],
  principal: {
    name: 'Mr. Yogesh Kaushik',
    qualification: 'M.A., B.Ed.',
    role: 'Principal & Principal Secretary',
  },
  president: {
    name: 'Mr. Sohan Lal Gupta',
    role: 'President, Managing Committee',
    background: 'Retired Educator & Visionary',
  },
  motto: [
    {
      word: 'Light',
      sanskrit: 'Prakash',
      meaning:
        'Knowledge is “light” as it prevails over the darkness of ignorance — illuminating curiosity, clarity, and lifelong learning.',
      color: '#DFB95E',
    },
    {
      word: 'Life',
      sanskrit: 'Jeevan',
      meaning:
        '“Life” does not stand merely for existing, but signifies the perfection of knowledge, understanding, patience, perseverance, and mutual coexistence.',
      color: '#296B50',
    },
    {
      word: 'Love',
      sanskrit: 'Vasudhaiva Kutumbakam',
      meaning:
        'To nurture a world beyond war with Peace, Universal Brotherhood, Prosperity, and Divine Happiness — the whole world as one family.',
      color: '#8C3036',
    },
  ],
}

export interface NavItem {
  label: string
  to: string
  description?: string
  children?: {
    label: string
    to: string
    description: string
  }[]
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', to: '/' },
  {
    label: 'Our Strength',
    to: '/our-strength',
    children: [
      {
        label: 'Organisational Structure',
        to: '/organisational-structure',
        description: 'School Management Committee (SMC) & leadership',
      },
      {
        label: 'Faculty & Staff',
        to: '/faculty',
        description: '95 qualified educators across PGT, TGT & PRT wings',
      },
      {
        label: 'Evaluation & Assessment',
        to: '/evaluation-and-assessment',
        description: 'CCE, formative & summative evaluation framework',
      },
      {
        label: 'Board Results 2026',
        to: '/result',
        description: 'Class X & XII toppers, 90%+ & subject analytics',
      },
      {
        label: 'Achievements',
        to: '/achievements',
        description: 'Scholastic & co-scholastic state/national honors',
      },
      {
        label: 'Students & Discipline',
        to: '/students',
        description: 'Moral values, self-discipline & holistic ethos',
      },
      {
        label: '52 Years of Legacy',
        to: '/legacy',
        description: 'Journey of excellence since 1974 in Sarai Khwaja',
      },
    ],
  },
  {
    label: 'At School',
    to: '/at-school',
    children: [
      {
        label: 'Book List (2026–27)',
        to: '/book-list',
        description: 'Searchable class-wise lists & DOCX downloads',
      },
      {
        label: 'Administrative Block',
        to: '/administrative-block',
        description: 'Reception, Director, Principal & Accounts wing',
      },
      {
        label: 'School Building & Premises',
        to: '/school-building',
        description: '3-floor campus, 81 classrooms, lush lawns & stage',
      },
      {
        label: 'Pre-Primary Wing',
        to: '/pre-primary-wing',
        description: 'Air-conditioned learning haven for tiny tots',
      },
      {
        label: 'Labs & Library',
        to: '/labs-and-library',
        description: '3 Computer, Science, Maths, Geography labs & library',
      },
      {
        label: 'Games & Sports',
        to: '/games-and-sports',
        description: 'Cricket, basketball, volleyball, skating & coaching',
      },
      {
        label: 'School Conveyance',
        to: '/school-conveyance',
        description: 'Safe bus fleet & 15 zone fare schedule',
      },
      {
        label: 'Photo Gallery',
        to: '/gallery',
        description: 'Events, stage celebrations & campus life',
      },
    ],
  },
  { label: 'Admission', to: '/admission' },
  { label: 'Homework', to: '/homework' },
  {
    label: 'Disclosures',
    to: '/mandatory-public-disclosure',
    children: [
      {
        label: 'A. General Information',
        to: '/disclosure/general-information',
        description: 'Affiliation, school code, Principal & contacts',
      },
      {
        label: 'B. Documents & Certificates',
        to: '/disclosure/documents-and-information',
        description: 'NOC, Safety, Fire, Sanitation & Affiliation PDFs',
      },
      {
        label: 'C. Results & Academics',
        to: '/disclosure/results-and-academics',
        description: 'Fee structure, calendar, SMC, PTA & 3-yr results',
      },
      {
        label: 'D. Staff (Teaching)',
        to: '/disclosure/staff-teaching',
        description: 'PGT, TGT, PRT strength & ratio statements',
      },
      {
        label: 'E. School Infrastructure',
        to: '/disclosure/school-infrastructure',
        description: '5,792 sq. mtr. campus metrics & inspection video',
      },
      {
        label: 'F. Appendix – IX (CBSE)',
        to: '/disclosure/appendix-ix-cbse',
        description: 'All 7 scanned Appendix-IX compliance sheets',
      },
      {
        label: 'Transfer Certificate',
        to: '/transfer-certificate',
        description: 'Search & verify issued Transfer Certificate IDs',
      },
    ],
  },
  { label: 'Contact', to: '/contact' },
]

export const ANNOUNCEMENTS = [
  {
    id: 'aff',
    badge: 'Affiliation',
    title: 'CBSE Senior Secondary Affiliated',
    detail: 'Affiliated to CBSE New Delhi up to Class XII under Affiliation No. 530780 (School Code 40753).',
    date: 'Permanent',
    to: '/mandatory-public-disclosure',
  },
  {
    id: 'adm',
    badge: 'Admissions',
    title: 'Admission Open for Session 2027–28',
    detail: 'Registrations open for classes Pre-Nursery to VIII on first-come, first-served basis.',
    date: 'Open Now',
    to: '/admission',
  },
  {
    id: 'ptm',
    badge: 'Notice',
    title: 'Parent–Teacher Meeting (PTM)',
    detail: 'PTM scheduled to be held on 26 December 2026.',
    date: '26 Dec 2026',
    to: '/contact',
  },
  {
    id: 'sports',
    badge: 'Sports',
    title: 'Annual Sports Day Celebrations',
    detail: 'Held from 3rd December 2026 (Thursday) to 5th December 2026 (Saturday).',
    date: '03–05 Dec 2026',
    to: '/games-and-sports',
  },
  {
    id: 'test',
    badge: 'Academics',
    title: 'Periodic / Assessment Tests',
    detail: 'To be conducted as per the published academic date sheet.',
    date: 'As Scheduled',
    to: '/evaluation-and-assessment',
  },
]

export const INFRASTRUCTURE_STATS = [
  { label: 'Campus Area', value: '5,792.39', unit: 'Sq. Mtrs.', note: 'Lush, pollution-free 3-floor campus' },
  { label: 'Classrooms', value: '81', unit: 'Rooms', note: '38.46 sq. mtrs. each, well-ventilated' },
  { label: 'Laboratories', value: '06', unit: 'Dedicated', note: '3 Computer, Science, Maths & Geography' },
  { label: 'Central Library', value: '91.97', unit: 'Sq. Mtrs.', note: 'Plus special Class I–II reading corners' },
  { label: 'Teaching Staff', value: '95', unit: 'Educators', note: '10 PGT · 39 TGT · 46 PRT + Principal' },
  { label: 'Teacher : Section Ratio', value: '1:1.5', unit: 'Ratio', note: 'Focused personal attention' },
  { label: 'Girls / Boys / CWSN Toilets', value: '18 / 13 / 02', unit: 'Units', note: 'Clean, accessible facilities' },
  { label: 'Internet & Safety', value: '100%', unit: 'Enabled', note: 'Broadband LAN + Fire-fighting system' },
]

export const LAB_BREAKDOWN = [
  { name: 'Composite Science Lab', count: 1, size: '61.45 Sq. mtr.', desc: 'Modern apparatus & fixtures for Class VI onwards practical experiments.' },
  { name: 'Computer Laboratories', count: 3, size: '69.67 Sq. mtr.', desc: 'LCD monitors, LAN, printers & supervised broadband internet from Class I.' },
  { name: 'Mathematics Lab', count: 1, size: '38.46 Sq. mtr.', desc: 'Audio-visual tools & tactile math kits for learning by doing.' },
  { name: 'Geography Lab', count: 1, size: '38.46 Sq. mtr.', desc: 'Maps, globes, models & earth-science demonstration aids.' },
  { name: 'School Library', count: 1, size: '91.974 Sq. mtr.', desc: 'Rich fiction, journals, dailies, encyclopedias & teacher reference section.' },
]

export const CLASS_X_TOPPERS = [
  { name: 'Aniket Kushwaha', pct: 98.4, rank: 1, image: './assets/images/topper-anket.jpg', stream: 'Class X' },
  { name: 'Utkarsh Garg', pct: 97.0, rank: 2, image: './assets/images/topper-utkarsh.jpg', stream: 'Class X' },
  { name: 'Saanvi Pandey', pct: 96.8, rank: 3, image: './assets/images/topper-saanvi.jpg', stream: 'Class X' },
]

export const CLASS_XII_TOPPERS = [
  { name: 'Vanshika Sinha', pct: 95.8, rank: 1, image: './assets/images/topper-vanshika.jpg', stream: 'Class XII' },
  { name: 'Priyanshi', pct: 94.8, rank: 2, image: './assets/images/topper-priyanshi.jpg', stream: 'Class XII' },
  { name: 'Princy', pct: 94.6, rank: 3, image: './assets/images/topper-princy.jpg', stream: 'Class XII' },
]

export const CLASS_X_90_PLUS = [
  { name: 'Aniket Kushwaha', pct: 98.4 }, { name: 'Utkarsh Garg', pct: 97.0 },
  { name: 'Saanvi Pandey', pct: 96.8 }, { name: 'Sabiha Farhat', pct: 96.0 },
  { name: 'Subha Abhishek Rout', pct: 96.0 }, { name: 'Yash Shukla', pct: 96.0 },
  { name: 'Riddhi Belwal', pct: 96.0 }, { name: 'Khushi Poddar', pct: 95.8 },
  { name: 'Abhinav Jha', pct: 95.8 }, { name: 'Agrima Prajapati', pct: 95.6 },
  { name: 'Vansh Chauhan', pct: 95.4 }, { name: 'Pari Agrawal', pct: 95.4 },
  { name: 'Aditi Rawat', pct: 95.4 }, { name: 'Tanishqa Pradhan', pct: 95.2 },
  { name: 'Ashi', pct: 95.0 }, { name: 'Sanjana Das', pct: 94.6 },
  { name: 'Ayush Jaiswal', pct: 94.6 }, { name: 'Priyanka Kumari', pct: 94.6 },
  { name: 'Shiv Ojha', pct: 94.2 }, { name: 'Joel Solanki', pct: 94.0 },
  { name: 'Karthik Tadiyal', pct: 93.6 }, { name: 'Mayank Singh Chauhan', pct: 93.6 },
  { name: 'Naveen Bansal', pct: 93.6 }, { name: 'Suhani', pct: 93.6 },
  { name: 'Disha Karnwal', pct: 93.6 }, { name: 'Aarnav Yadav', pct: 93.4 },
  { name: 'Ansh Kumar Sengar', pct: 93.4 }, { name: 'Divyanshi Rana', pct: 93.0 },
  { name: 'Tisha Rajput', pct: 92.8 }, { name: 'Anushka Singh', pct: 92.6 },
  { name: 'Kunjal', pct: 92.6 }, { name: 'Swarnima Shailani', pct: 92.4 },
  { name: 'Anshuman Kumar', pct: 92.4 }, { name: 'Prem', pct: 92.2 },
  { name: 'Aryan Singh', pct: 92.2 }, { name: 'Anubhav Das', pct: 92.0 },
  { name: 'Suryansh Bindal', pct: 92.0 }, { name: 'Daksh Kumar', pct: 91.0 },
  { name: 'Shresth Choudhary', pct: 90.4 }, { name: 'Naman Kumar', pct: 90.4 },
  { name: 'Vijeta Kumari', pct: 90.2 }, { name: 'Arush Bisht', pct: 90.2 },
  { name: 'Aditi Chauhan', pct: 90.0 }, { name: 'Harshit Verma', pct: 90.0 },
]

export const CLASS_XII_90_PLUS = [
  { name: 'Vanshika Sinha', pct: 95.8 }, { name: 'Priyanshi', pct: 94.8 },
  { name: 'Princy', pct: 94.6 }, { name: 'Jaismeen Kaur', pct: 94.4 },
  { name: 'Kalpana', pct: 93.6 }, { name: 'Shakshi Poddar', pct: 93.4 },
  { name: 'Himanshu Gupta', pct: 93.0 }, { name: 'Mansi Garg', pct: 92.6 },
  { name: 'Prakshi', pct: 92.4 }, { name: 'Ansh Chouhan', pct: 91.0 },
  { name: 'Vikas Sharma', pct: 90.6 }, { name: 'Prince', pct: 90.4 },
  { name: 'Rudraksh Singh', pct: 90.4 },
]

export const CLASS_X_SUBJECT_STATS = [
  { subject: 'English', above95: 45, above90: 99 },
  { subject: 'IT', above95: 36, above90: 82 },
  { subject: 'Hindi', above95: 14, above90: 52 },
  { subject: 'Maths', above95: 19, above90: 41 },
  { subject: 'S.ST', above95: 16, above90: 35 },
  { subject: 'Science', above95: 5, above90: 23 },
]

export const CLASS_XII_SUBJECT_STATS = [
  { subject: 'English', above95: 10, above90: 32 },
  { subject: 'Accounts', above95: 9, above90: 21 },
  { subject: 'B. Studies', above95: 12, above90: 20 },
  { subject: 'Hindi', above95: 2, above90: 20 },
  { subject: 'IT', above95: 10, above90: 17 },
  { subject: 'Economics', above95: 5, above90: 14 },
  { subject: 'Maths', above95: 2, above90: 5 },
  { subject: 'History', above95: 1, above90: 5 },
  { subject: 'Pol. Sc.', above95: 1, above90: 3 },
]

export const FEE_STRUCTURE_2026 = {
  classes: [
    'Pre-Nursery', 'LKG', 'UKG', '1st', '2nd', '3rd', '4th', '5th',
    '6th', '7th', '8th', '9th', '10th', '11th', '12th',
  ],
  admissionFee: {
    'Pre-Nursery': 19000, LKG: 19000, UKG: 19000,
    '1st': 19000, '2nd': 19000, '3rd': 19000, '4th': 19000, '5th': 19000,
    '6th': 19000, '7th': 19000, '8th': 19000,
    '9th': 19500, '10th': 19500, '11th': 20000, '12th': 20000,
  } as Record<string, number>,
  monthlyComposite: {
    'Pre-Nursery': 3810, LKG: 3810, UKG: 3810,
    '1st': 3930, '2nd': 3930, '3rd': 3930, '4th': 3930, '5th': 3930,
    '6th': 4130, '7th': 4130, '8th': 4130,
    '9th': 4350, '10th': 4350, '11th': 4940, '12th': 4940,
  } as Record<string, number>,
  installments: [
    { sno: 1, month: 'April', due: '10th April', multiplier: 1, includesAdmission: true },
    { sno: 2, month: 'May – June', due: '10th May', multiplier: 2, includesAdmission: false },
    { sno: 3, month: 'July', due: '10th July', multiplier: 1, includesAdmission: false },
    { sno: 4, month: 'August', due: '10th August', multiplier: 1, includesAdmission: false },
    { sno: 5, month: 'September', due: '10th September', multiplier: 1, includesAdmission: false },
    { sno: 6, month: 'October', due: '10th October', multiplier: 1, includesAdmission: false },
    { sno: 7, month: 'November', due: '10th November', multiplier: 1, includesAdmission: false },
    { sno: 8, month: 'Dec – Jan', due: '10th December', multiplier: 2, includesAdmission: false },
    { sno: 9, month: 'Feb – March', due: '10th February', multiplier: 2, includesAdmission: false },
  ],
  notes: [
    'Fee accepted via cheque, draft, or online mode as required under Haryana Education Rules, 2003.',
    'Deposit fees strictly on or before the 10th of the specified month.',
    'Late payment fine of ₹5 per day applies beyond the due date until received.',
    'Cheques must be drawn in favour of “Modern Public School” (New Delhi clearing banks only).',
    'Write student name, class, and admission number clearly on the reverse of the cheque.',
    'Dishonoured cheque penalty: ₹200 plus applicable late fee.',
    'Pay online via CampusPro portal or download the “CampusPro” mobile app (Login help: Mr. Vijay — 9910036615).',
    'Fee excludes optional services such as school conveyance, trips, excursions, and CBSE board examination fee.',
  ],
}

export const CONVEYANCE_ZONES = [
  { sno: 1, stops: ['Sector 37', 'Ashoka Enclave 2', 'Jharya Market', 'Sarai Khwaja'], monthlyFee: 1650 },
  { sno: 2, stops: ['Ashoka Enclave Part I, III & Main', 'Power House'], monthlyFee: 1750 },
  { sno: 3, stops: ['By-Pass NHPC', 'I.P. Colony 30–31', 'Spring Field'], monthlyFee: 1950 },
  { sno: 4, stops: ['Sector 28, 29, 19', 'Bhoor Colony', 'Police Line'], monthlyFee: 2070 },
  { sno: 5, stops: ['Palla Chowk', 'Palla Pul', 'Palla Mandir'], monthlyFee: 1750 },
  { sno: 6, stops: ['Chajjan Nagar', 'Tilpat'], monthlyFee: 1800 },
  { sno: 7, stops: ['Shiv Colony', 'Tarun Niketan School'], monthlyFee: 1800 },
  { sno: 8, stops: ['Agwanpur', 'Roshan Nagar Road', 'Ismile Pur'], monthlyFee: 2020 },
  { sno: 9, stops: ['Sibbal Cinema', 'Badarpur Red Light', 'Tajpur Pahari'], monthlyFee: 1900 },
  { sno: 10, stops: ['Gate No. 02 & 03', 'Molar Band Ext.', 'Meetha Pur Pul'], monthlyFee: 1950 },
  { sno: 11, stops: ['Sourav Vihar', 'Tanki Road'], monthlyFee: 2020 },
  { sno: 12, stops: ['Harkesh Colony'], monthlyFee: 1900 },
  { sno: 13, stops: ['Dheeraj Nagar'], monthlyFee: 1950 },
  { sno: 14, stops: ['Sehat Pur Village', 'Surya Nagar'], monthlyFee: 1950 },
  { sno: 15, stops: ['Molar Band Ext. (1st, 2nd & 3rd 60ft)'], monthlyFee: 1400 },
]

export const ADMISSION_DOCUMENTS = [
  'Self-Attested Copy of Student’s Aadhaar Card',
  'Self-Attested Copy of Date of Birth Certificate (with student & parents’ names)',
  'Caste Certificate (if applicable)',
  '4 Latest Passport-Size Photographs of the Candidate',
  'Parents / Guardian Photograph',
  'Self-Attested Copy of Family ID (PPP — Haryana residents only)',
  'Self-Attested Copy of Father’s Aadhaar Card',
  'Self-Attested Copy of Mother’s Aadhaar Card',
]

export const DISCLOSURE_DOCUMENTS = [
  { sno: 1, title: 'Copies of Affiliation / Upgradation Letter (2026)', url: './assets/docs/extension-of-affiliation2026.pdf', category: 'Affiliation' },
  { sno: 2, title: 'Copies of Society Registration', url: './assets/docs/B2-Registration-of-society2025.pdf', category: 'Legal' },
  { sno: 3, title: 'Copy of No Objection Certificate (NOC)', url: './assets/docs/B3-NOC2025.pdf', category: 'Legal' },
  { sno: 4, title: 'Copies of Recognition Certificate', url: './assets/docs/B4-Recong-Letter2025.pdf', category: 'Recognition' },
  { sno: 5, title: 'Copy of Valid Building Safety Certificate', url: './assets/docs/B5-Building-Safety2025.pdf', category: 'Safety' },
  { sno: 6, title: 'Copy of Valid Fire Safety Certificate (2026–27)', url: './assets/docs/copy-of-valid-fire-safety-certificate-26-27.pdf', category: 'Safety' },
  { sno: 7, title: 'Self-Certification / Affidavit Submitted for CBSE Affiliation', url: './assets/docs/B7-Self-declration-affidavit2025.pdf', category: 'Affiliation' },
  { sno: 8, title: 'Valid Water, Health & Sanitation Certificate (2026–29)', url: './assets/docs/copies-of-valid-water-health-and-sanitation-certificate-26-29.pdf', category: 'Safety' },
]

export const RESULTS_ACADEMICS_DOCS = [
  { sno: 1, title: 'Fee Structure of the School (2026–27)', url: './assets/docs/C1-fee-structure-2026.pdf' },
  { sno: 2, title: 'Annual Academic Calendar', url: './assets/docs/C2-Annual-Calender2025.pdf' },
  { sno: 3, title: 'List of School Management Committee (SMC)', url: './assets/docs/C3-school-management-committee2025.pdf' },
  { sno: 4, title: 'List of Parents Teachers Association (PTA)', url: './assets/docs/C4-Parents-teachers-association2025.pdf' },
  { sno: 5, title: 'Last Three Years Board Examination Result (2026)', url: './assets/docs/Last-three-year-result-2026.pdf' },
]

export const STAFF_STATEMENTS_DOCS = [
  { title: 'Total Teaching Staff Summary (Sept 2026)', count: '95 Teachers', url: './assets/docs/no-of-teaching-staff-sept-2026.pdf' },
  { title: 'PGT Faculty List (2026)', count: '10 PGT', url: './assets/docs/staffteaching-PGT2026.pdf' },
  { title: 'TGT Faculty List (2026)', count: '39 TGT', url: './assets/docs/staffteaching-TGT2026.pdf' },
  { title: 'PRT Faculty List (2026)', count: '46 PRT', url: './assets/docs/staffteaching-PRT2026.pdf' },
]

export const GALLERY_PHOTOS = [
  { src: './assets/images/hero-campus.jpg', title: 'Modern Public School Facade', category: 'Campus', caption: 'Main entrance & three-floor campus, Sector 37, Faridabad' },
  { src: './assets/images/campus-garden.jpg', title: 'Lush Green Lawns', category: 'Campus', caption: 'Pollution-free green perimeter surrounding academic blocks' },
  { src: './assets/images/campus-park.jpg', title: 'Children’s Park & Swings', category: 'Campus', caption: 'Dedicated play zone for young learners' },
  { src: './assets/images/campus-courtyard.jpg', title: 'School Courtyard Entrance', category: 'Campus', caption: 'Bright sunlit walkways and landscaped planters' },
  { src: './assets/images/lab-computer-1.jpg', title: 'Senior Computer Lab', category: 'Labs', caption: 'Networked LCD workstations with supervised internet' },
  { src: './assets/images/lab-computer-2.jpg', title: 'Junior Computer Lab', category: 'Labs', caption: 'Hands-on ICT instruction starting from Class I' },
  { src: './assets/images/lab-library.jpg', title: 'School Library & Reading Hall', category: 'Labs', caption: 'Rich collection of books, dailies & reference encyclopedias' },
  { src: './assets/images/preprimary-class-1.jpg', title: 'Illustrated Pre-Primary Classroom', category: 'Pre-Primary', caption: 'Colorful AC rooms designed for joyful early learning' },
  { src: './assets/images/preprimary-class-2.jpg', title: 'Interactive Learning Session', category: 'Pre-Primary', caption: 'Confidence building and learning-by-doing pedagogy' },
  { src: './assets/images/preprimary-corridor.jpg', title: 'Pre-Primary Wing Corridor', category: 'Pre-Primary', caption: 'Festive, child-friendly decorated hallways' },
  { src: './assets/images/admin-entrance.jpg', title: 'Administrative Block Entry', category: 'Admin', caption: 'Modern glass entry leading to reception & offices' },
  { src: './assets/images/admin-reception-1.jpg', title: 'Main School Reception', category: 'Admin', caption: 'Welcoming visitor desk & parent waiting lounge' },
  { src: './assets/images/admin-reception-2.jpg', title: 'Parent Assistance Counter', category: 'Admin', caption: 'Dedicated admissions & enquiry support 8:30 AM – 3:00 PM' },
  { src: './assets/gallery/dsc00216.jpg', title: 'Christmas & New Year Parade', category: 'Events', caption: 'Tiny tots celebrating Christmas & New Year 2027 on stage' },
  { src: './assets/gallery/dsc00220.jpg', title: 'Stage Celebration Moment', category: 'Events', caption: 'Annual winter festivity at the school auditorium' },
  { src: './assets/gallery/dsc00233.jpg', title: 'Cultural Dance Ensemble', category: 'Events', caption: 'Students performing with joy and rhythm' },
  { src: './assets/gallery/dsc00239.jpg', title: 'Pre-Primary Musical Showcase', category: 'Events', caption: 'Vibrant red & white themed celebration' },
  { src: './assets/gallery/dsc00243.jpg', title: 'Festive Stage Formation', category: 'Events', caption: 'Teamwork and stage confidence in action' },
  { src: './assets/gallery/dsc00245.jpg', title: 'Winter Gala Performance', category: 'Events', caption: 'Choreographed group dance celebrating New Year 2027' },
  { src: './assets/gallery/dsc00251.jpg', title: 'Auditorium Cultural Programme', category: 'Events', caption: 'Warm acoustic auditorium filled with music and applause' },
  { src: './assets/gallery/dsc00255.jpg', title: 'Young Performers in Spotlight', category: 'Events', caption: 'Nurturing expressive talent from the earliest years' },
  { src: './assets/gallery/dsc00262.jpg', title: 'Holiday Spirit at MPS', category: 'Events', caption: 'Students radiating happiness during the winter event' },
  { src: './assets/gallery/dsc00264.jpg', title: 'Joyful Chorus', category: 'Events', caption: 'Celebrating togetherness & universal brotherhood' },
  { src: './assets/gallery/dsc00265.jpg', title: 'Grand Group Finale', category: 'Events', caption: 'Primary wing students performing a synchronized finale' },
  { src: './assets/gallery/dsc00277.jpg', title: 'Festive Moments on Stage', category: 'Events', caption: 'Christmas cheer meets Indian cultural values' },
  { src: './assets/gallery/dsc00279.jpg', title: 'Cultural Expression', category: 'Events', caption: 'Encouraging every child to step forward with confidence' },
  { src: './assets/gallery/dsc00300.jpg', title: 'Tulsi Pujan Diwas & New Year 2027', category: 'Events', caption: 'Honoring both Indian heritage and global festivities' },
  { src: './assets/gallery/dsc00302.jpg', title: 'Event Backdrop & Decor', category: 'Events', caption: 'Handcrafted student & faculty stage artwork' },
  { src: './assets/gallery/dsc00304.jpg', title: 'Celebration Highlights', category: 'Events', caption: 'Shared smiles across students, staff and parents' },
  { src: './assets/gallery/dsc00311.jpg', title: 'Senior Primary Performance', category: 'Events', caption: 'Dynamic group choreography at MPS auditorium' },
  { src: './assets/gallery/dsc00335.jpg', title: 'Student Ensemble Showcase', category: 'Events', caption: 'Rhythm, grace and discipline on the main stage' },
  { src: './assets/gallery/dsc00336.jpg', title: 'New Year 2027 Welcome Dance', category: 'Events', caption: 'Welcoming a bright new academic horizon together' },
]

export const HOMEWORK_CLASSES = [
  'Pre-Nursery', 'LKG', 'UKG', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII',
  'IX', 'X', 'XI Arts', 'XI Commerce', 'XII Arts', 'XII Commerce',
]

export const SPORTS_LIST = [
  'Volleyball', 'Badminton', 'Cricket', 'Handball', 'Netball',
  'Basketball', 'Kho-Kho', 'Kabaddi', 'Skating', 'Track & Field Athletics',
]
