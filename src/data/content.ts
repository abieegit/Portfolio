export const profile = {
  name: 'Muhammad Abdullah',
  first: 'Muhammad',
  last: 'Abdullah',
  role: 'Software Engineer',
  tagline:
    'Full-stack developer building AI-powered web and mobile products, with a growing focus on enterprise software, ERP, CRM, and process automation.',
  location: 'Lahore, Pakistan',
  email: 'abiezofficial@gmail.com',
  phone: '+92 327 401 4901',
  linkedin: 'https://linkedin.com/in/abdullahhz',
  github: 'https://github.com/abieegit',
  resume: '/Muhammad_Abdullah_SE_Resume.pdf',
}

export const skills = [
  'Python',
  'TypeScript',
  'JavaScript',
  'Java',
  'C++',
  'Dart',
  'SQL',
  'React.js',
  'Tailwind CSS',
  'Flutter',
  'Node.js',
  'Express',
  'FastAPI',
  'MongoDB',
  'PostgreSQL',
  'Neo4j',
  'Supabase',
  'Firebase',
  'PyTorch',
  'OpenCV',
]

export const projects = [
  {
    id: 'codeatlas',
    title: 'CodeAtlas',
    eyebrow: 'Final year project',
    year: '2026',
    description:
      'AI-powered code intelligence platform that turns JavaScript and TypeScript repositories into interactive knowledge graphs, sustainability and risk reports, execution workflows, and change-impact analysis.',
    stack: ['React', 'Node.js', 'TypeScript', 'Neo4j', 'Supabase', 'Cloudflare R2', 'Grok API'],
    live: 'https://code-atlas-abie7.vercel.app/',
    repo: 'https://github.com/abieegit/CodeAtlas',
    image: '/projects/codeatlas-ui.png',
    video: null,
    featured: true,
  },
  {
    id: 'classifier',
    title: 'AI Image Classifier',
    eyebrow: 'Deep learning',
    year: '2025',
    description:
      'Mobile classifier built on a ResNet18 model trained with PyTorch transfer learning on STL-10, served through FastAPI and consumed by a Flutter client.',
    stack: ['Python', 'PyTorch', 'ResNet18', 'FastAPI', 'Flutter'],
    live: null,
    repo: 'https://github.com/abieegit/AI-Image-Classifier-STL10',
    image: '/projects/classifier-ui.png',
    video: null,
    featured: false,
  },
  {
    id: 'tripbuddy',
    title: 'TripBuddy',
    eyebrow: 'Tour management',
    year: '2025',
    description:
      'Full-stack tour management web app with REST APIs, interactive React surfaces, and collaborative delivery as a MERN product.',
    stack: ['MongoDB', 'Express', 'React', 'Node.js'],
    live: null,
    repo: 'https://github.com/abieegit/Tourguide-MERN',
    image: '/projects/tripbuddy-ui.png',
    video: null,
    featured: false,
  },
  {
    id: 'tourguide',
    title: 'Tourguide Mobile',
    eyebrow: 'Role-based booking',
    year: '2025',
    description:
      'Role-based Flutter app for tour booking and management with email/password and Google sign-in via Firebase, plus Cloudinary media storage.',
    stack: ['Flutter', 'Firebase Auth', 'Cloudinary'],
    live: null,
    repo: 'https://github.com/abieegit/Tourguide-Flutter',
    image: '/projects/tourguide-ui.png',
    video: null,
    featured: false,
  },
  {
    id: 'ecommerce',
    title: 'CodeAlpha Ecommerce',
    eyebrow: 'Storefront',
    year: '2026',
    description:
      'Ecommerce storefront built during a development internship track, focused on product browsing, cart flow, and a clean JavaScript frontend.',
    stack: ['JavaScript', 'HTML', 'CSS'],
    live: null,
    repo: 'https://github.com/abieegit/CodeAlpha_Ecommerce',
    image: '/projects/ecommerce-ui.png',
    video: null,
    featured: false,
  },
  {
    id: 'sysinfo',
    title: 'Sysinfo',
    eyebrow: 'Systems utility',
    year: '2026',
    description:
      'Desktop utility that inspects a machine, answers system questions, and returns a complete descriptive report of hardware and software state.',
    stack: ['Systems', 'CLI'],
    live: null,
    repo: 'https://github.com/abieegit/Sysinfo',
    image: '/projects/sysinfo-ui.png',
    video: null,
    featured: false,
  },
]

export const certifications = [
  {
    title: 'Streamline Business Processes with Swimlanes',
    issuer: 'Coursera',
    file: '/certs/swimlanes.pdf',
    image: '/certs/swimlanes.png',
  },
  {
    title: 'RPA Lifecycle: Discovery and Design',
    issuer: 'Coursera',
    file: '/certs/rpa-lifecycle.pdf',
    image: '/certs/rpa-lifecycle.png',
  },
  {
    title: 'Enterprise System',
    issuer: 'Coursera',
    file: '/certs/enterprise-system.pdf',
    image: '/certs/enterprise-system.png',
  },
  {
    title: 'Analysis for Business Systems',
    issuer: 'Coursera',
    file: '/certs/analysis-business-systems.pdf',
    image: '/certs/analysis-business-systems.png',
  },
  {
    title: 'Programming Fundamentals',
    issuer: 'Coursera',
    file: '/certs/programming-fundamentals.pdf',
    image: '/certs/programming-fundamentals.png',
  },
  {
    title: 'Data-Driven Process Improvement',
    issuer: 'Coursera',
    file: '/certs/data-driven-process.pdf',
    image: '/certs/data-driven-process.png',
  },
  {
    title: 'Computer Hardware and Software',
    issuer: 'Coursera',
    file: '/certs/hardware-software.pdf',
    image: '/certs/hardware-software.png',
  },
  {
    title: 'Mathematical Thinking in Computer Science',
    issuer: 'Coursera',
    file: '/certs/mathematical-thinking.pdf',
    image: '/certs/mathematical-thinking.png',
  },
]

export const experience = [
  {
    company: 'Carte Blanche',
    role: 'Frontend Developer Intern',
    period: 'Jan 2026 — Mar 2026',
    place: 'Lahore, Pakistan',
    points: [
      'Built interactive sites with React, modern JavaScript (ES6+), TypeScript, and contemporary UI frameworks.',
      'Shipped polished, component-driven interfaces with attention to motion, layout, and maintainable frontend architecture.',
    ],
  },
  {
    company: 'Printech Lab',
    role: 'Junior Web Designer',
    period: 'Feb 2022 — Jun 2023',
    place: 'Lahore, Pakistan',
    points: [
      'Designed and maintained responsive, cross-device websites with HTML5, Tailwind CSS, and JavaScript.',
      'Collaborated with developers to land design updates and iterate on live marketing and product pages.',
    ],
  },
]

export const education = {
  school: 'Riphah International University',
  degree: 'Bachelor of Science in Software Engineering',
  place: 'Lahore, Pakistan',
}
