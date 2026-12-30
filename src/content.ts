/*
 * All portfolio content lives in this file.
 * Replace any value written as [PLACEHOLDER] and the site updates automatically.
 * Images: place files in /public/images and reference them as '/images/file-name.jpg'.
 */

export const profile = {
  firstName: 'Bhanu',
  lastName: 'Aravapalli',
  tagline: 'Full-Stack Developer | Software Engineer | AI/ML',
  institution: 'IIITDM Kancheepuram',
  // Edit this text, or set it to '' to hide the availability indicator.
  availability: 'Open to opportunities',
  heroPhoto: '',
  aboutImage: '',
  resumePdf: '[PASTE_RESUME_PDF_LINK_HERE]',
  // A plain email address is also accepted; it becomes a mailto: link automatically.
  email: '[PASTE_EMAIL_LINK_HERE]',
  linkedin: '[PASTE_LINKEDIN_URL_HERE]',
  github: '[PASTE_GITHUB_URL_HERE]',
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
  // Remove a key to hide that button. Leave a [PLACEHOLDER] to keep the button visible until a link is added.
  links: { github?: string; demo?: string; project?: string }
  detailsUrl: string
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
    ...projectPlaceholders,
    name: 'Attendance Manager',
    category: 'Full-Stack Web Application',
    links: { github: '[PASTE_GITHUB_LINK_HERE]', demo: '[PASTE_LIVE_DEMO_LINK_HERE]' },
  },
  {
    ...projectPlaceholders,
    name: 'Krikbuzz Live',
    category: 'Full-Stack Development',
    links: { github: '[PASTE_GITHUB_LINK_HERE]', demo: '[PASTE_LIVE_DEMO_LINK_HERE]' },
  },
  {
    ...projectPlaceholders,
    name: 'Mental Energy Monitoring System',
    category: 'IoT / Smart Product Design',
    links: { project: '[PASTE_PROJECT_LINK_HERE]' },
  },
  {
    ...projectPlaceholders,
    name: 'Travel Planning & Budget Management System',
    category: 'C++ / Object-Oriented Programming',
    links: { github: '[PASTE_GITHUB_LINK_HERE]' },
  },
  {
    ...projectPlaceholders,
    name: 'ADHD and Sex Prediction Using Brain Connectivity',
    category: 'Machine Learning / Pattern Recognition',
    links: { github: '[PASTE_GITHUB_LINK_HERE]' },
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
