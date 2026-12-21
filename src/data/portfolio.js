import tricogTriage from '../assets/projects/tricog-triage.svg';
import goatInventory from '../assets/projects/goat-inventory.svg';
import goatPricing from '../assets/projects/goat-pricing.svg';
import goatIntegrations from '../assets/projects/goat-integrations.svg';
import crioQuality from '../assets/projects/crio-quality.svg';
import masaiFullstack from '../assets/projects/masai-fullstack.svg';

export const profile = {
  name: 'Abhishek Dewangan',
  shortName: 'AD',
  role: 'Software Engineer',
  specialties: ['Backend Engineer', 'Cloud Engineer', 'GenAI Engineer', 'Full Stack Developer'],
  location: 'Bengaluru, Karnataka, India',
  email: 'abhishekdewangan06@gmail.com',
  phone: '+91 8770189098',
  phoneHref: 'tel:+918770189098',
  resumeUrl:
    'https://drive.google.com/file/d/10yAXi51-349ZbNbiQ-8df4mjTM25JHfH/view?usp=sharing',
  availability: 'Open to new opportunities',
  heroTitle: 'I build scalable backends, cloud-native systems & AI-powered products.',
  heroSubtitle:
    'Full Stack Engineer with 4+ years of experience crafting production-grade applications, secure APIs, and high-volume data platforms.',
  summary: [
    'Full Stack Engineer with 4+ years of experience designing and developing scalable, production-grade applications and backend systems. Strong expertise in JavaScript, TypeScript, Python, Node.js, React.js, microservices, REST APIs, and AWS cloud infrastructure.',
    'Experienced in system design, third-party integrations, database optimization, application security, and high-volume data processing. Hands-on experience building AI-driven solutions and leveraging LLMs, prompt engineering, and AI-powered development tools. Proficient in Claude Code, Cursor AI, and ChatGPT for accelerating development, debugging, automation, and feature delivery.',
  ],
};

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export const socials = [
  { label: 'GitHub', url: 'https://github.com/Abhishek-Dewangan', icon: 'github' },
  {
    label: 'LinkedIn',
    url: 'https://www.linkedin.com/in/abhishek-dewangan-319345218/',
    icon: 'linkedin',
  },
  { label: 'Email', url: 'mailto:abhishekdewangan06@gmail.com', icon: 'mail' },
];

export const stats = [
  { value: '4+', label: 'Years of experience' },
  { value: '4', label: 'Companies worked with' },
  { value: '6', label: 'Production projects' },
];

export const highlights = [
  {
    icon: 'server',
    title: 'Backend Engineering',
    text: 'Scalable microservices, BFF APIs, REST design, authentication, and database optimization.',
  },
  {
    icon: 'cloud',
    title: 'Cloud & DevOps',
    text: 'AWS infrastructure, CI/CD pipelines, Linux, Nginx, PM2, and production observability.',
  },
  {
    icon: 'cpu',
    title: 'GenAI & Automation',
    text: 'LLM APIs, prompt engineering, AI-assisted development, and workflow automation.',
  },
  {
    icon: 'layers',
    title: 'System Design',
    text: 'Distributed systems, event-driven architecture, third-party integrations, and secure APIs.',
  },
];

export const experience = [
  {
    id: 1,
    company: 'Tricog',
    role: 'Software Engineer',
    period: 'Aug 2026 – Present',
    location: 'Bengaluru, Karnataka',
    current: true,
    summary:
      'Building reliable healthcare backend systems with a focus on security, performance, and SLA-driven operations.',
    bullets: [
      'Engineered a 90:10 fresh-to-stale case assignment strategy to optimize queue prioritization and minimize SLA risks.',
      'Implemented refresh-token authentication, token rotation, and secure session lifecycle management, strengthening authentication security and preventing unauthorized access.',
      'Identified and remediated multiple VAPT vulnerabilities, addressing security gaps and mitigating authentication risks.',
      'Optimized backend API performance through database query tuning and efficient data processing techniques.',
      'Improved production reliability through structured logging, centralized error handling, and monitoring mechanisms.',
    ],
    tags: ['Node.js', 'PostgreSQL', 'Auth & Security', 'AWS', 'Observability'],
  },
  {
    id: 2,
    company: 'Goat Brand Labs',
    role: 'Software Developer',
    period: 'Nov 2023 – Jul 2026',
    location: 'Bengaluru, Karnataka',
    current: false,
    summary:
      'Architected a multi-channel commerce and inventory platform powering sales, operations, and AI-driven pricing.',
    bullets: [
      'Architected a multi-channel inventory management platform centralizing sales, orders, inventory tracking, demand forecasting, and replenishment across marketplaces.',
      'Designed scalable BFF APIs and microservices architecture to streamline backend operations, optimize data processing, improve API response times, and ensure reliable communication between frontend and backend services.',
      'Integrated Amazon SP-API, Amazon Ads API, UniCommerce ERP, and multiple marketplace APIs to automate data synchronization, centralize order and inventory operations, and enable unified sales and business analytics.',
      'Developed an AI-driven dynamic pricing engine leveraging sales velocity, inventory levels, demand patterns, and configurable pricing rules to automate pricing decisions, optimize stock movement, and reduce manual intervention.',
      'Automated inventory planning through DRR tracking, inventory health scoring, purchase order generation, and AWS-based infrastructure (EC2, Lambda, S3, CloudWatch).',
    ],
    tags: ['Microservices', 'BFF APIs', 'AWS', 'Marketplace APIs', 'GenAI'],
  },
  {
    id: 3,
    company: 'CrioDo',
    role: 'Software Engineer',
    period: 'Apr 2023 – Oct 2023',
    location: 'Bengaluru, Karnataka',
    current: false,
    summary:
      'Focused on production stability, data consistency, and clean, maintainable engineering practices.',
    bullets: [
      'Resolved production bugs and implemented validation mechanisms to prevent duplicate operations, improve application stability, and ensure data consistency.',
      'Collaborated in release management, code reviews, and debugging activities while following clean coding practices and maintainable software development standards.',
    ],
    tags: ['Debugging', 'Validation', 'Code Review', 'Release Management'],
  },
  {
    id: 4,
    company: 'Masai School',
    role: 'Full Stack Developer Trainee',
    period: 'Jan 2022 – Mar 2023',
    location: 'Bengaluru, Karnataka',
    current: false,
    summary:
      'Built full-stack applications end-to-end, from responsive interfaces to REST APIs and database schemas.',
    bullets: [
      'Developed and deployed full-stack web applications featuring authentication, CRUD operations, responsive interfaces, and third-party API integrations.',
      'Built backend services and database schemas, implementing REST APIs, data management, and application deployment workflows.',
    ],
    tags: ['React.js', 'Node.js', 'MongoDB', 'REST APIs'],
  },
];

export const skillGroups = [
  {
    icon: 'code',
    title: 'Languages',
    skills: ['JavaScript (ES6+)', 'TypeScript', 'Python', 'SQL'],
  },
  {
    icon: 'server',
    title: 'Backend',
    skills: [
      'Node.js',
      'Express.js',
      'REST APIs',
      'Microservices',
      'Backend-for-Frontend',
      'JWT',
      'Authentication & Authorization',
    ],
  },
  {
    icon: 'layout',
    title: 'Frontend',
    skills: [
      'React.js',
      'Redux',
      'Redux Toolkit',
      'HTML5',
      'CSS3',
      'Tailwind CSS',
      'Bootstrap',
      'Material UI',
      'Responsive Design',
    ],
  },
  {
    icon: 'database',
    title: 'Databases',
    skills: [
      'PostgreSQL',
      'MongoDB',
      'Sequelize ORM',
      'Mongoose ODM',
      'Database Design',
      'Query Optimization',
      'Indexing',
    ],
  },
  {
    icon: 'cloud',
    title: 'Cloud & DevOps',
    skills: [
      'AWS (EC2, Lambda, S3, API Gateway, CloudWatch)',
      'Linux',
      'Git',
      'GitHub Actions',
      'Nginx',
      'PM2',
      'CI/CD',
    ],
  },
  {
    icon: 'cpu',
    title: 'GenAI & AI Development',
    skills: [
      'LLM APIs',
      'OpenAI API',
      'Prompt Engineering',
      'AI-Assisted Development',
      'Claude Code',
      'Cursor AI',
      'ChatGPT',
    ],
  },
  {
    icon: 'zap',
    title: 'Automation & Integration',
    skills: [
      'Puppeteer',
      'n8n',
      'Third-Party API Integration',
      'Data Extraction',
      'Workflow Automation',
    ],
  },
  {
    icon: 'gitBranch',
    title: 'Architecture & Engineering',
    skills: [
      'System Design',
      'Distributed Systems',
      'Event-Driven Architecture',
      'API Design',
      'Scalable Systems',
      'Authentication Security',
      'Performance Optimization',
    ],
  },
];

export const projects = [
  {
    id: 1,
    name: 'Case Triage & Queue Prioritization',
    company: 'Tricog',
    period: 'Aug 2026 – Present',
    featured: true,
    description:
      'Engineered a 90:10 fresh-to-stale case assignment strategy to prioritize queues and minimize SLA risks. Strengthened the platform with refresh-token rotation, secure session management, VAPT remediation, query tuning, and centralized logging.',
    tags: ['Node.js', 'PostgreSQL', 'Auth & Security', 'AWS', 'Observability', 'SLA Optimization'],
    image: tricogTriage,
  },
  {
    id: 2,
    name: 'Multi-Channel Inventory Management Platform',
    company: 'Goat Brand Labs',
    period: 'Nov 2023 – Jul 2026',
    featured: true,
    description:
      'Architected a centralized platform for sales, orders, inventory tracking, demand forecasting, and replenishment across marketplaces. Built scalable BFF APIs and microservices with AWS-backed inventory planning, DRR tracking, inventory health scoring, and purchase order generation.',
    tags: [
      'Node.js',
      'Microservices',
      'BFF APIs',
      'PostgreSQL',
      'AWS (EC2, Lambda, S3)',
      'DRR Tracking',
    ],
    image: goatInventory,
  },
  {
    id: 3,
    name: 'AI-Driven Dynamic Pricing Engine',
    company: 'Goat Brand Labs',
    period: 'Nov 2023 – Jul 2026',
    description:
      'Built an AI-driven pricing engine that combines sales velocity, inventory levels, demand patterns, and configurable pricing rules to automate pricing decisions, optimize stock movement, and reduce manual intervention.',
    tags: ['Node.js', 'AI Engine', 'Pricing Rules', 'Demand Forecasting', 'Automation', 'PostgreSQL'],
    image: goatPricing,
  },
  {
    id: 4,
    name: 'Marketplace & ERP Integration Hub',
    company: 'Goat Brand Labs',
    period: 'Nov 2023 – Jul 2026',
    description:
      'Integrated Amazon SP-API, Amazon Ads API, UniCommerce ERP, and multiple marketplace APIs to automate data synchronization, centralize order and inventory operations, and unlock unified sales and business analytics.',
    tags: [
      'Amazon SP-API',
      'Amazon Ads API',
      'UniCommerce ERP',
      'REST APIs',
      'Data Sync',
      'Marketplace APIs',
    ],
    image: goatIntegrations,
  },
  {
    id: 5,
    name: 'Production Reliability & Data Integrity',
    company: 'CrioDo',
    period: 'Apr 2023 – Oct 2023',
    description:
      'Resolved production bugs and implemented validation mechanisms that prevented duplicate operations, improved application stability, and ensured data consistency. Collaborated on release management, code reviews, and debugging with clean, maintainable engineering practices.',
    tags: ['Debugging', 'Validation', 'Code Reviews', 'Release Management', 'Data Integrity'],
    image: crioQuality,
  },
  {
    id: 6,
    name: 'Full-Stack Web Applications',
    company: 'Masai School',
    period: 'Jan 2022 – Mar 2023',
    description:
      'Developed and deployed full-stack web applications with authentication, CRUD operations, responsive interfaces, and third-party API integrations. Built REST APIs, database schemas, and deployment workflows end-to-end.',
    tags: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs', 'Authentication'],
    image: masaiFullstack,
  },
];

export const education = [
  {
    id: 1,
    institution: 'Guru Ghasidas University',
    degree: 'Master of Science',
    period: 'Jul 2018 – May 2020',
    location: 'Bilaspur, India',
    type: 'degree',
  },
  {
    id: 2,
    institution: 'Guru Ghasidas University',
    degree: 'Bachelor of Science',
    period: 'Jul 2015 – May 2018',
    location: 'Bilaspur, India',
    type: 'degree',
  },
  {
    id: 3,
    institution: 'Masai School',
    degree: 'Full Stack Web Development Program',
    period: 'Dec 2021 – Mar 2023',
    location: 'Bengaluru, India',
    type: 'training',
  },
];

export const emailjsConfig = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || '',
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || '',
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || '',
};

export const isEmailjsConfigured = Boolean(
  emailjsConfig.serviceId && emailjsConfig.templateId && emailjsConfig.publicKey
);
