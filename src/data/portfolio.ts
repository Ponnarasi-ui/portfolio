// =========================================================================
//  EDIT THIS FILE TO UPDATE YOUR PORTFOLIO ANYTIME
//  Profile photo is stored at:  public/profile.jpg
//  Resume PDF is stored at:     public/resume.pdf
// =========================================================================

export interface SkillCategory {
  title: string
  items: string[]
}

export interface ProjectItem {
  id: string
  number: string
  title: string
  description: string
  // Optional extra interview fields (fill these in anytime to display them!)
  problem?: string
  myPart?: string
  tools?: string[]
  result?: string
}

export interface EducationItem {
  level: string
  institution: string
  duration?: string
  scores: {
    label: string
    value: string
  }[]
}

export interface CertificationItem {
  title: string
  event: string
  type: string
  issuer: string
  date: string
  certificateNo?: string
  link?: string
}

// -------------------------------------------------------------------------
// 1. PROFILE & CONTACT DETAILS
// -------------------------------------------------------------------------
export const PROFILE = {
  name: 'Ponnarasi P',
  initials: 'PP',
  course: 'B.E. Computer Science and Design',
  college: 'Kongu Engineering College',
  year: '2nd Year',
  // Update this once you pick your preferred role!
  targetRole: 'Open to Internships',

  intro:
    'B.E. Computer Science and Design student at Kongu Engineering College, with academic foundations in C programming, Python programming, and data structures. Interested in developing practical digital solutions and user-focused designs while strengthening problem-solving and collaboration skills.',

  profilePhoto: '/profile.jpg',
  resumePdf: '/resume.pdf',

  phone: '7708812759',
  email: 'ponnarasiponmalai2007@gmail.com',
  linkedin: 'https://www.linkedin.com/in/ponnarasi-ponmalai-206611387',
  github: 'https://github.com/Ponnarasi-ui',
}

// -------------------------------------------------------------------------
// 2. SKILLS (Directly from Resume)
// -------------------------------------------------------------------------
export const SKILLS: SkillCategory[] = [
  {
    title: 'Programming & Core Skills',
    items: ['C Programming', 'Python Programming', 'Data Structures'],
  },
  {
    title: 'Design Tools',
    items: ['Figma', 'Framer', 'Blender', 'Adobe Illustrator'],
  },
  {
    title: 'Soft Skills',
    items: [
      'Basic Problem Solving',
      'Teamwork',
      'Adaptability',
      'Communication',
      'Time Management',
      'Leadership',
    ],
  },
]

// -------------------------------------------------------------------------
// 3. PROJECTS (No images or links — clean text cards)
// -------------------------------------------------------------------------
export const PROJECTS: ProjectItem[] = [
  {
    id: 'campus-connect',
    number: '01',
    title: 'Campus Connect',
    description:
      'A platform designed to connect students with college activities. It helps students access campus information, including event details, announcements, and student activities, making communication between students and the college easier.',
  },
  {
    id: 'event-attendance',
    number: '02',
    title: 'Event Attendance Management System',
    description:
      'A digital event attendance system using QR codes. Participants register and receive a unique QR code, which organisers scan to record attendance. GPS verification ensures attendance is recorded only within the event venue.',
  },
]

// -------------------------------------------------------------------------
// 4. EDUCATION (CGPA & School Marks)
// -------------------------------------------------------------------------
export const EDUCATION: EducationItem[] = [
  {
    level: 'B.E. Computer Science and Design',
    institution: 'Kongu Engineering College',
    scores: [
      { label: 'First Year CGPA', value: '8.60' },
      { label: 'Second Year CGPA', value: '8.73' },
    ],
  },
  {
    level: 'Higher Secondary (12th)',
    institution: 'Sri Saraswathy Matric Higher Secondary School',
    scores: [{ label: 'Marks', value: '554 (92.3%)' }],
  },
  {
    level: 'Secondary School (10th)',
    institution: 'Sri Saraswathy Matric Higher Secondary School',
    scores: [{ label: 'Marks', value: '449 (89.8%)' }],
  },
]

// -------------------------------------------------------------------------
// 5. CERTIFICATIONS & ACHIEVEMENTS
// -------------------------------------------------------------------------
export const CERTIFICATIONS: CertificationItem[] = [
  {
    event: 'Optimus Technocrates (India) Pvt. Ltd.',
    title: 'Data Structure and Algorithm',
    type: 'Internship Training Certificate',
    issuer: 'Optimus Technocrates (India) Pvt. Ltd., Bangalore',
    date: '02 July 2026 – 15 July 2026',
    certificateNo: 'OPTIN7327',
    link: '/certificates/optimus-dsa-internship.pdf',
  },
  {
    event: 'Training Trains Software Technologies',
    title: 'Artificial Intelligence',
    type: 'Inplant Training Certificate',
    issuer: 'Training Trains (Powered by W3AppDevelopers & DomainHostly), Erode / Coimbatore',
    date: '08 Dec 2026 – 18 Dec 2026',
    certificateNo: 'IPC-07122026-006',
    link: '/certificates/training-trains-ai-inplant.jpg',
  },
  {
    event: "Techbyte Summit '26",
    title: 'Coding Contest',
    type: 'Certificate of Participation',
    issuer: 'Department of Computer Science and Engineering, KPR Institute of Engineering and Technology, Coimbatore',
    date: '15 October 2026',
  },
  {
    event: "Techbyte Summit '26",
    title: 'Project Presentation',
    type: 'Certificate of Participation',
    issuer: 'Department of Computer Science and Engineering, KPR Institute of Engineering and Technology, Coimbatore',
    date: '14 October 2026',
  },
]
