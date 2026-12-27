import { EducationItem, Job, TechCategory } from './types';

export const SOCIAL_LINKS = {
  github: 'https://github.com/GuruMaheswarReddy',
  linkedin: 'https://www.linkedin.com/in/endla-guru-maheswar-reddy-30a374320/',
  email: 'gurumahesh478@gmail.com',
};

export const TECH_STACK: TechCategory[] = [
  { category: 'Frontend', skills: ['React.js', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'Next.js'] },
  { category: 'Backend & APIs', skills: ['Node.js', 'Express.js', 'Java', 'REST APIs', 'Authentication', 'Authorization'] },
  { category: 'Data & Integrations', skills: ['MySQL', 'MariaDB', 'Razorpay', 'Cashfree', 'Shiprocket', 'SMTP'] },
  { category: 'Applications', skills: ['ERP', 'CRM', 'LMS'] },
  { category: 'Infrastructure & Delivery', skills: ['Hostinger', 'Ubuntu Linux', 'VPS', 'Coolify', 'Cloudflare', 'GitHub', 'CI/CD', 'DNS', 'SSL'] },
];

export const EXPERIENCE: Job[] = [
  {
    role: 'Web Developer', company: 'The Website Makers', period: 'April 2026 – Present',
    summary: 'Develop and maintain web applications and business systems while contributing to production deployment and infrastructure operations.',
    description: [],
    stack: ['React.js', 'TypeScript', 'Node.js', 'Express.js', 'MySQL', 'REST APIs', 'Hostinger', 'GitHub'],
  },
  {
    role: 'Software Developer', company: 'Arshith Fresh India Pvt. Ltd.', period: 'April 2025 – April 2026',
    summary: 'Worked primarily on Shopify and e-commerce development, supporting responsive storefronts and ongoing store improvements.',
    description: [],
    stack: ['Shopify', 'Liquid', 'HTML5', 'CSS3', 'JavaScript', 'Git'],
  },
];

export const PROJECTS = [
  {
    name: 'OnMyAssist', type: 'PRODUCTION WEBSITE · EMAIL DELIVERY',
    description: 'Transactional communication needs dependable configuration and clear delivery behavior in production.',
    contribution: 'Supported production deployment, SMTP setup, and automated transactional email configuration.',
    stack: ['Production deployment', 'SMTP', 'Transactional email'],
  },
  {
    name: 'LearnVixa LMS', type: 'LEARNING PLATFORM · PAYMENTS',
    description: 'A learning platform requiring connected authentication, payment, database, and recovery flows.',
    contribution: 'Worked on Razorpay integration, authentication and password recovery, database configuration, and production deployment.',
    stack: ['Razorpay', 'Authentication', 'MySQL', 'Deployment'],
  },
  {
    name: 'EduGlobal Innovations — School ERP', type: 'SCHOOL ERP · PRODUCTION SYSTEM',
    description: 'A school management application with production environment and operational email requirements.',
    contribution: 'Contributed to application deployment, database configuration, and SMTP integration.',
    stack: ['School ERP', 'Database setup', 'SMTP', 'Deployment'],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    institution: 'Sree Dattha Institute of Engineering and Science',
    degree: 'B.Tech in Computer Science and Engineering', period: 'JUN 2022 – MAY 2025', grade: '7.16 CGPA',
    desc: 'Computer science foundations in programming, database management systems, and software development.',
  },
  {
    institution: 'Loyola Polytechnic (YSR College), Pulivendula, Cuddapah',
    degree: 'Diploma in Engineering', period: 'JUN 2019 – MAY 2022', grade: 'Completed',
    desc: 'Engineering fundamentals, practical learning, and technical problem-solving.',
  },
];
