/*
 * All portfolio content lives in this file.
 * Replace any value written as [PLACEHOLDER] and the site updates automatically.
 * Images: place files in /public/images and reference them as '/images/file-name.jpg'.
 */

const baseUrl = import.meta.env.BASE_URL
const profilePhoto = `${baseUrl}images/bhanu-profile.webp`

export const profile = {
  firstName: 'Bhanu',
  lastName: 'Aravapalli',
  tagline: 'Full-Stack Developer | Software Engineer | AI/ML',
  institution: 'IIITDM Kancheepuram',
  // Edit this text, or set it to '' to hide the availability indicator.
  availability: 'Open to opportunities',
  heroPhoto: profilePhoto,
  aboutImage: profilePhoto,
  // Primary resume source served from /public so downloads are fast and reliable.
  resumePdf: `${baseUrl}Bhanu_Aravapalli_Resume.pdf`,
  // Google Drive backup link (kept as fallback reference only).
  resumeBackupUrl: 'https://drive.google.com/file/d/1GSnPPOeSEn7fsknv3ugSd-jT6nRQH2HP/view?usp=sharing',
  // A plain email address is also accepted; it becomes a mailto: link automatically.
  email: 'bhanuaravapalli1@gmail.com',
  phone: '+91 7337312316',
  linkedin: 'https://www.linkedin.com/in/bhanu-aravapalli/',
  github: 'https://github.com/bhanu07052007',
}

export const navigation = [
  // Exactly five primary index groups; `id` must match the target section's id attribute.
  { id: 'home', label: 'Home', index: '01' },
  { id: 'about', label: 'About', index: '02' },
  { id: 'expertise-projects', label: 'Expertise & Projects', index: '03' },
  { id: 'experience', label: 'Experience', index: '04' },
  { id: 'contact', label: 'Contact', index: '05' },
] as const

export const hero = {
  description: [
    'From developing complete web applications and managing backend systems to exploring machine learning and embedded solutions, I enjoy transforming complex problems into meaningful, working products.',
  ],
  labels: ['Full-Stack Development', 'Software Engineering', 'AI / Machine Learning'],
}

export const about = {
  intro:
    "I'm interested in understanding how technology works beneath the surface, from frontend interfaces and backend architecture to databases, authentication, and intelligent systems.",
  supporting:
    'I enjoy developing practical applications, understanding software architecture, solving complex problems, and continuously improving my engineering skills.',
  pillars: [
    { word: 'Build', text: 'Developing complete applications and transforming ideas into working products.' },
    { word: 'Understand', text: 'Exploring software architecture, backend systems, and efficient problem-solving.' },
    { word: 'Explore', text: 'Learning machine learning, data science, and emerging technologies.' },
  ],
}

export type SkillGroup = { title: string; layer: string; items: string[] }

export const skills = {
  frontend: { title: 'Frontend', layer: 'Client', items: ['HTML', 'CSS', 'React.js'] },
  backend: {
    title: 'Backend',
    layer: 'Server',
    items: ['Node.js', 'Express.js', 'REST APIs', 'JWT Authentication', 'Nodemailer'],
  },
  databases: { title: 'Databases', layer: 'Data', items: ['MongoDB', 'Mongoose', 'MySQL'] },
  ai: {
    title: 'AI / Machine Learning',
    layer: 'Intelligence',
    items: ['NumPy', 'Pandas', 'Scikit-learn', 'Matplotlib', 'Data Preprocessing', 'Machine Learning Algorithms'],
  },
  tools: {
    title: 'Development Tools',
    layer: 'Workflow',
    items: ['Git', 'GitHub', 'Postman', 'VS Code', 'MongoDB Atlas'],
  },
  programming: { title: 'Programming Languages', layer: 'Foundation', items: ['C++', 'Python', 'JavaScript'] },
} satisfies Record<string, SkillGroup>

export type Project = {
  name: string
  category: string
  description: string
  technologies: string[]
  details: string
  // Up to three images. The first image is the main visual.
  images: string[]
  // Optional accessible alt text for project screenshots, indexed to match `images`.
  imageAlts?: string[]
  // Remove a key to hide that button. Leave a [PLACEHOLDER] to keep the button visible until a link is added.
  links: { github?: string; demo?: string; project?: string }
  detailsUrl: string
  // Optional: when set, the Case Study button opens this URL directly in a new tab.
  caseStudyUrl?: string
  // Optional: shows a status tag when set.
  status?: 'Completed' | 'In development'
}

const projectPlaceholders = {
  description: '[ADD_PROJECT_DESCRIPTION]',
  technologies: ['[ADD_TECHNOLOGIES]'],
  details: '[ADD_PROJECT_DETAILS]',
  images: [] as string[],
  detailsUrl: '[PASTE_PROJECT_DETAILS_LINK_HERE]',
}

export const projects: Project[] = [
  {
    name: 'Attendance Manager',
    category: 'Full-Stack Web Application',
    description:
      'A full-stack attendance management platform designed for students to manage academic attendance, monitor attendance percentages, and calculate safe bunk limits through an intuitive interface.',
    technologies: [
      'React',
      'TypeScript',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Mongoose',
      'JWT',
      'Nodemailer',
    ],
    details:
      'Implemented OTP-based authentication using college email addresses, student-specific data isolation, timetable management, attendance tracking, attendance percentage calculations, and a safe bunk calculator. Includes REST APIs, MongoDB integration, and a responsive frontend.',
    images: [`${baseUrl}images/attendance-manager.webp`],
    imageAlts: [
      'Attendance Manager dashboard showing 66.7% overall attendance, registered subjects, weekly timetable, and navigation sidebar',
    ],
    links: {
      github: 'https://github.com/bhanu07052007/Attendance_Manager',
      demo: 'https://attendance-manager-v2fu.onrender.com/',
    },
    detailsUrl: 'https://github.com/bhanu07052007/Attendance_Manager#readme',
  },

  {
    name: 'Krikbuzz Live',
    category: 'AI-Powered Real-Time Application',
    description:
      'An interactive real-time cricket match centre combining live ball-by-ball updates, AI-powered commentary, match predictions, and conversational match insights.',
    technologies: [
      'React',
      'JavaScript',
      'Node.js',
      'Express.js',
      'MongoDB',
      'WebSockets',
      'REST APIs',
      'LLM Integration',
    ],
    details:
      'Developed a real-time match simulation and communication architecture using WebSockets. Implemented asynchronous AI commentary, persistent ball-by-ball updates, live prediction probabilities, and an Ask the Match AI assistant. Includes backend APIs and MongoDB persistence.',
    images: [`${baseUrl}images/krikbuzz-live.webp`],
    imageAlts: [
      'Krikbuzz Live real-time cricket match centre displaying live scorecard, recent balls, win probability, and AI-moderated live chat',
    ],
    links: {
      github:
        'https://github.com/bhanu07052007/Krikbuzz-Live-a-live-cricket-match-centre-with-AI',
      demo: 'https://krikbuzz-live-frontend-q5x9.onrender.com',
    },
    detailsUrl:
      'https://github.com/bhanu07052007/Krikbuzz-Live-a-live-cricket-match-centre-with-AI#readme',
  },

  {
    name: 'ADHD and Gender Prediction Using Brain Connectivity',
    category: 'Machine Learning / Pattern Recognition',
    description:
      'A machine learning research project exploring ADHD and gender prediction using brain connectivity features and structured subject-level datasets.',
    technologies: [
      'Python',
      'NumPy',
      'Pandas',
      'Scikit-learn',
      'Machine Learning',
      'Brain Connectivity Analysis',
      'Data Preprocessing',
    ],
    details:
      'Worked with brain connectivity datasets containing approximately 19,900 connectivity features. The project includes subject-level dataset preparation, feature processing, machine learning experimentation, and model evaluation using separate training and testing datasets.',
    images: [`${baseUrl}images/adhd-gender-prediction.webp`],
    imageAlts: [
      'ADHD and Gender Prediction Using Brain Connectivity pipeline diagram showing fMRI scans, correlation heatmap, 19,900 features with PCA and LDA, SVM classification, and ADHD and gender predictions',
    ],
    links: {
      github:
        'https://github.com/bhanu07052007/Predicting-ADHD-and-Gender-from-Brain-Connectivity',
    },
    detailsUrl:
      'https://github.com/bhanu07052007/Predicting-ADHD-and-Gender-from-Brain-Connectivity/blob/main/README.md',
    caseStudyUrl:
      'https://github.com/bhanu07052007/Predicting-ADHD-and-Gender-from-Brain-Connectivity/blob/main/README.md',
  },

  {
    name: 'LAN Collaborative Whiteboard',
    category: 'Networking / Python Application',
    description:
      'A LAN-based collaborative whiteboard application designed to enable multiple users to interact and collaborate through a shared drawing interface.',
    technologies: [
      'Python',
      'PySide6',
      'Networking',
      'Socket Programming',
      'Real-Time Communication',
    ],
    details:
      'Developed a desktop-based collaborative whiteboard concept using Python and PySide6, focusing on network-based communication and shared interactive drawing functionality.',
    images: [`${baseUrl}images/lan-collaborative-whiteboard.webp`],
    imageAlts: [
      'LAN Collaborative Whiteboard desktop app with drawing toolbar, shared canvas, participants list, and group chat panel',
    ],
    links: {
      github:
        'https://github.com/bhanu07052007/LAN-Collaborative-Whiteboard',
    },
    detailsUrl:
      'https://github.com/bhanu07052007/LAN-Collaborative-Whiteboard#readme',
  },
]

export type JourneyEntry = {
  organisation: string
  kind: 'Education' | 'Development' | 'Exploration' | 'Prototyping' | 'Internship' | 'Employment'
  position: string
  start: string
  end: string
  description: string
  technologies: string[]
  link: string
}

// Add internships or roles by adding entries with kind 'Internship' or 'Employment'.
export const journey: JourneyEntry[] = [
  {
    organisation: 'IIITDM Kancheepuram',
    kind: 'Education',
    position: 'B.Tech Computer Science and Engineering',
    start: '',
    end: '',
    description: '',
    technologies: [],
    link: '',
  },
  {
    organisation: 'Full-Stack Development',
    kind: 'Development',
    position: '',
    start: '',
    end: '',
    description: 'Practical application development, APIs, authentication, and database integration.',
    technologies: [],
    link: '',
  },
  {
    organisation: 'AI & Machine Learning',
    kind: 'Exploration',
    position: '',
    start: '',
    end: '',
    description: 'Academic learning and practical experimentation.',
    technologies: [],
    link: '',
  },
  {
    organisation: 'Smart Product Development',
    kind: 'Prototyping',
    position: '',
    start: '',
    end: '',
    description: 'Hardware prototyping and sensor-based projects.',
    technologies: [],
    link: '',
  },
]

export const education = {
  institution: 'Indian Institute of Information Technology, Design and Manufacturing, Kancheepuram',
  degree: 'Bachelor of Technology — Computer Science and Engineering',
  cgpa: '8.85',
}

export type Certification = {
  title: string
  organisation: string
  date: string
  image: string
  verificationUrl: string
  // Use 'In progress' for ongoing certifications. Only 'Completed' is shown as completed.
  status: 'Completed' | 'In progress' | 'Not specified'
}

const certificationPlaceholder: Certification = {
  title: '[CERTIFICATION_TITLE]',
  organisation: '[ISSUING_ORGANISATION]',
  date: '[COMPLETION_DATE]',
  image: '',
  verificationUrl: '[PASTE_VERIFICATION_URL_HERE]',
  status: 'Not specified',
}

export const certifications: Certification[] = [
  {
    title: 'The Web Developer Bootcamp 2026',
    organisation: 'Udemy',
    date: 'December 8, 2026',
    image: 'https://drive.google.com/thumbnail?id=1f_OtZyXB3mqw-FaO3EmbvPfeJwosDAYZ&sz=w1000',
    verificationUrl: 'https://drive.google.com/file/d/1f_OtZyXB3mqw-FaO3EmbvPfeJwosDAYZ/view?usp=drive_link',
    status: 'Completed',
  },

  {
    title: 'SQL (Intermediate)',
    organisation: 'HackerRank',
    date: 'March 14, 2026',
    image: 'https://drive.google.com/thumbnail?id=1YcOf8Hr5_EMV5zIWzcghuSe3SOZRA5sj&sz=w1000',
    verificationUrl: 'https://drive.google.com/file/d/1YcOf8Hr5_EMV5zIWzcghuSe3SOZRA5sj/view?usp=sharing',
    status: 'Completed',
  },
  {
    title: 'Certificate of Merit – Young Turks 2026',
    organisation: 'Naukri Campus',
    date: 'October 19, 2026',
    image: 'https://drive.google.com/thumbnail?id=1FI5KqbaSvBhzSKyNE9G3UWS66XI5SpX9&sz=w1000',
    verificationUrl: 'https://drive.google.com/file/d/1FI5KqbaSvBhzSKyNE9G3UWS66XI5SpX9/view?usp=sharing',
    status: 'Completed',
  },
]

export const contact = {
  text: "I'm always interested in connecting with people building meaningful technology, solving challenging problems, and exploring new opportunities.",
}
