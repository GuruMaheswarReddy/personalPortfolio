
import { Project, Job, TechCategory, EducationItem, Publication, Service } from './types';

export const SOCIAL_LINKS = {
  github: "https://github.com/GuruMaheswarReddy",
  linkedin: "https://www.linkedin.com/in/guru-maheswar-reddy-30a374320",
  email: "gurumahesh478@gmail.com"
};

export const TECH_STACK: TechCategory[] = [
  {
    category: "Frontend Development",
    skills: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "Responsive Web Design",
      "Bootstrap"
    ]
  },
  {
    category: "Shopify Development",
    skills: [
      "Shopify Store Development",
      "Shopify Liquid",
      "Theme Customization",
      "Custom Sections",
      "Shopify Store Management",
      "Shopify App Integrations"
    ]
  },
  {
    category: "CMS Development",
    skills: [
      "WordPress",
      "Theme Customization",
      "Plugin Integration"
    ]
  },
  {
    category: "Backend & Database",
    skills: [
      "Node.js",
      "Express.js",
      "MySQL",
      "MariaDB",
      "REST API Integration"
    ]
  },
  {
    category: "Tools & Deployment",
    skills: [
      "Git",
      "GitHub",
      "VS Code",
      "Hostinger",
      "Vercel",
      "Domain & DNS Configuration"
    ]
  }
];

export const ABOUT = {
  intro: "I am a Web Developer passionate about building modern, responsive websites, powerful e-commerce experiences, and business web applications. I specialize in Shopify development, WordPress, custom website development, and web application deployment. I enjoy transforming business requirements into functional, user-friendly digital solutions.",
  intro2: "Since April 2024, I have worked professionally as a Web Developer â€” first at Arshith Fresh India Pvt. Ltd. and currently at The Website Makers. My day-to-day work covers business websites and e-commerce stores, custom Shopify themes and sections, WordPress development, business management systems built with Node.js and MySQL, and the full deployment cycle of hosting, domains, DNS and third-party integrations including payment gateways and shipping services.",
  bullets: [
    { title: "Shopify Development", desc: "Store development, custom Liquid themes and sections, app integrations and ongoing store management." },
    { title: "Web Applications", desc: "Custom business websites and management systems using Node.js, MySQL and REST API integrations." },
    { title: "Deployment & Maintenance", desc: "Hosting, domain and DNS configuration, deployment on Hostinger, Vercel and GitHub, plus debugging and performance optimisation." }
  ],
  funFact: "I enjoy transforming business requirements into functional, user-friendly digital solutions."
};

export const EDUCATION: EducationItem[] = [
  {
    institution: "Sree Dattha Institute of Engineering and Science",
    degree: "B.Tech in Computer Science and Engineering",
    period: "JUN 2022 - MAY 2025",
    grade: "7.16 CGPA",
    desc: "Built a strong foundation in computer science including programming, database management systems, and software development. Gained hands-on experience through academic projects and practical training in frontend and backend technologies.",
    skills: [
      "Java",
      "HTML5",
      "CSS3",
      "JavaScript",
      "SQL",
      "Object-Oriented Programming",
      "DBMS"
    ]
  },
  {
    institution: "Loyola Polytechnic (YSR College), Pulivendula, Cuddapah",
    degree: "Diploma in Engineering",
    period: "JUN 2019 - May 2022",
    grade: "Completed",
    desc: "Completed diploma education with a focus on engineering fundamentals, practical learning, and technical problem-solving.",
    skills: [
      "Engineering Fundamentals",
      "Basic Programming",
      "Mathematics",
      "Technical Problem Solving"
    ]
  }
];

export const PUBLICATIONS: Publication[] = [
  {
    title: "Investigation of Machine Learning Algorithms in Detecting Chronic Kidney Disorder",
    publisher: "SPRINGER",
    date: "JUN 7, 2025",
    description: "A non-trivial effort made in the direction of advancement in machine learning (ML) through the past decade has brought us much ahead in clinical and research settings. This research explores traditional ML algorithms for improving of diagnosis and prognosis of chronic kidney disease (CKD). We study decision trees, support vector machines, and Naive Bayes to arrive at an accurate, robust, and explainable model for predicting the progression of CKD. The comparative study invokes analysis of the proposed models in uncovering patterns, extracting vital components from the diverse patient information and medical imaging to generate accurate prognostic insights.",
    link: "https://link.springer.com/chapter/10.1007/978-981-96-4241-0_11"
  },
  {
    title: "AI Powered Resource Management System",
    publisher: "IEEE",
    date: "JAN 15, 2025",
    description: "The ongoing problem of manual data entry in education has a novel answer in the form of the AI-Powered Resource Management System. Through the use of cutting-edge technologies and deep learning, it transforms the processing of invoices while lowering errors and streamlining operations. The Vosk speech recognition toolkit makes voice querying simple, increasing automation and accessibility. The system additionally incorporates liveness detection using OpenCV for authentication in order to guarantee robust security.",
    link: "https://ieeexplore.ieee.org/document/10837375/references#references"
  },
  {
    title: "Speech-enabled machine learning-based automated attendance monitoring system through face recognition",
    publisher: "IEEE",
    date: "SEP 30, 2023",
    description: "Verification, and validation are important issues in computerized systems for security in almost every domain. Face recognition plays a huge role in authenticity. To make this attendance monitoring system more hassle-free, in this paper, we have proposed and implemented an automated speech-recognized attendance monitoring system primarily based on image processing, speech recognition, and the machine learning algorithm LBPH. Our proposed system has been tested robust and efficient in automating the monitoring task.",
    link: "https://ieeexplore.ieee.org/document/10263205"
  },
  {
    title: "Survey of Regression-Driven Stock-Market-Price-Predictors",
    publisher: "International Journal of Scientific Research in Science, Engineering and Technology",
    date: "JUN 17, 2022",
    description: "The Stock market price prediction is a sophisticated task intrinsically involving the company’s earnings, the market competition, demand, and stability apart from the extrinsic parameters. Thus, multiple algorithms have been written to predict the non-linear and fluctuating Stock price sensitized by the market emotions. Different algorithms have different principles and varying degrees of accuracy.",
    link: "https://ijsrset.com/IJSRSET22991540"
  }
];

export const EXPERIENCE: Job[] = [
  {
    role: 'Web Developer',
    company: 'The Website Makers',
    period: 'April 2025 – Present',
    description: [
      'Developing professional business websites and custom web applications.',
      'Building and customizing Shopify e-commerce stores.',
      'Developing custom Shopify sections, Liquid templates and storefront functionality.',
      'Developing ERP systems, CRM systems and business management applications.',
      'Working on School ERP, LMS, Payroll and other business web applications.',
      'Developing backend functionality using Node.js, Express.js and MySQL.',
      'Database design, configuration and integration.',
      'REST API development and third-party API integrations.',
      'Payment gateway and shipping integration.',
      'Deploying websites and web applications to production servers.',
      'Managing Hostinger hosting, Node.js applications, domains and DNS configurations.',
      'Managing GitHub repositories, code updates and deployment workflows.',
      'Deploying applications through Hostinger and Vercel.',
      'Troubleshooting production issues, server errors, database connection issues and deployment failures.',
      'Maintaining and optimizing live websites and applications.'
    ],
    stack: [
      'Shopify',
      'Liquid',
      'HTML5',
      'CSS3',
      'JavaScript',
      'Node.js',
      'Express.js',
      'MySQL',
      'REST APIs',
      'GitHub',
      'Hostinger',
      'Vercel'
    ]
  },
  {
    role: 'Web Developer',
    company: 'Arshith Fresh India Pvt. Ltd.',
    period: 'April 2024 – April 2025',
    description: [
      'Primarily focused on Shopify and e-commerce website development.',
      'Shopify store development and configuration.',
      'Shopify theme customization.',
      'Shopify Liquid, HTML, CSS and JavaScript development.',
      'Creating custom storefront sections and layouts.',
      'Product, collection and category management.',
      'Responsive e-commerce website development.',
      'Shopify app and third-party integrations.',
      'Improving storefront UI/UX and shopping experiences.',
      'Website maintenance and troubleshooting.',
      'Supporting e-commerce website launches and deployments.'
    ],
    stack: [
      'Shopify',
      'Liquid',
      'HTML5',
      'CSS3',
      'JavaScript',
      'Responsive Design',
      'Git'
    ],
    companyAchievement: 'Arshith Fresh India Pvt. Ltd. has completed 200+ deployments.'
  }
];

export const SERVICES: Service[] = [
  {
    title: 'Shopify Development',
    description: 'Shopify store development, custom Liquid theme development, custom sections, theme customization and app integrations for e-commerce businesses.'
  },
  {
    title: 'WordPress Development',
    description: 'WordPress website development and customization, including theme customization and plugin integration for business websites.'
  },
  {
    title: 'Custom Website Development',
    description: 'Professional, responsive business websites built with HTML5, CSS3 and JavaScript with modern UI/UX and clean, maintainable code.'
  },
  {
    title: 'Web Applications & Business Systems',
    description: 'Custom web applications and business management systems built with Node.js, Express.js and MySQL, with REST API and database integrations.'
  },
  {
    title: 'Deployment, Hosting & DNS',
    description: 'Application deployment on Hostinger, Vercel and GitHub, along with website hosting management, domain configuration and DNS setup.'
  },
  {
    title: 'Maintenance & Optimisation',
    description: 'Ongoing website maintenance, debugging, performance optimisation and third-party integrations including payment gateways and shipping services.'
  }
];

export const PROJECTS: Project[] = [
  {
    id: 'P01',
    title: 'Woodara Furniture & Decor',
    description: 'Shopify e-commerce store for furniture and home decor, with room-wise product collections for living room, bedroom, dining and office ranges.',
    tech: ['Shopify', 'Liquid', 'HTML5', 'CSS3', 'JavaScript'],
    category: 'E-commerce',
    contribution: 'Shopify store development and theme customization as part of professional project work at The Website Makers.',
    link: 'https://woodaraindia.com',
    status: 'LIVE'
  },
  {
    id: 'P02',
    title: 'Ariiston',
    description: 'Online apparel store for men\u2019s clothing, built on Shopify with product collections, sizing and pan-India delivery options.',
    tech: ['Shopify', 'Liquid', 'HTML5', 'CSS3', 'JavaScript'],
    category: 'E-commerce',
    contribution: 'Shopify store development and customization delivered as part of professional client work.',
    link: 'https://ariiston.com',
    status: 'LIVE'
  },
  {
    id: 'P03',
    title: 'Suti Sancha',
    description: 'Shopify storefront for a handloom and cotton saree label, presenting its catalogue through a themed Shopify storefront.',
    tech: ['Shopify', 'Liquid', 'Theme Customization'],
    category: 'E-commerce',
    contribution: 'Shopify storefront development and theme customization as professional development work.',
    link: 'https://sutisancha.com',
    status: 'LIVE'
  },
  {
    id: 'P04',
    title: 'Twamev',
    description: 'Online store for a luxury men\u2019s occasion-wear label offering sherwanis, kurta sets and Indo-western collections.',
    tech: ['Shopify', 'Liquid', 'HTML5', 'CSS3', 'JavaScript'],
    category: 'E-commerce',
    contribution: 'Shopify e-commerce development work delivered as part of professional client project experience.',
    link: 'https://www.twamev.com',
    status: 'LIVE'
  },
  {
    id: 'P05',
    title: 'Vellanki Foods',
    description: 'Online storefront for a Hyderabad-based sweets, snacks and pickles retailer, presenting traditional products for online ordering.',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design'],
    category: 'E-commerce',
    contribution: 'Website development and customization delivered as part of professional project work.',
    link: 'https://vellankifoods.com',
    status: 'LIVE'
  },
  {
    id: 'P06',
    title: 'ArshithFresh.com \u2013 E-Commerce Website',
    description: 'Responsive e-commerce website developed and maintained with HTML5, CSS3, JavaScript and Shopify, including UI/UX improvements, product filters, promotional banners and form validations.',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'Shopify'],
    category: 'E-commerce',
    contribution: 'Development and maintenance during my tenure as Web Developer at Arshith Fresh India Pvt. Ltd.',
    link: 'https://arshithfresh.com',
    status: 'LIVE'
  },
  {
    id: 'P07',
    title: 'ISU Fashion \u2013 Shopify Store',
    description: 'Shopify fashion e-commerce store customized with Liquid, JavaScript and HTML/CSS, with responsive design, product sliders, filtering and optimized navigation.',
    tech: ['Shopify Liquid', 'JavaScript', 'HTML5', 'CSS3', 'Responsive Design'],
    category: 'E-commerce',
    contribution: 'Shopify theme customization and storefront development as professional development work.',
    link: 'https://isufashion.com',
    status: 'LIVE'
  },
  {
    id: 'P08',
    title: 'C-Tech Electronics',
    description: 'E-commerce website development work for an electronics business, delivered as part of professional web development responsibilities.',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design'],
    category: 'E-commerce',
    contribution: 'Website development and maintenance as part of professional project work at The Website Makers.'
  },
  {
    id: 'P09',
    title: 'Mamayya Ruchulu \u2013 Pickles E-commerce',
    description: 'E-commerce website development for a traditional pickles business, presenting products through a responsive online storefront.',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design'],
    category: 'E-commerce',
    contribution: 'Website development and customization delivered as part of professional e-commerce project work.'
  },
  {
    id: 'P10',
    title: 'School ERP \u2013 EduGlobal Innovations',
    description: 'School ERP web application work for an education solutions provider partnering with schools across India.',
    tech: ['JavaScript', 'Node.js', 'MySQL', 'REST API Integration'],
    category: 'Web Application',
    contribution: 'Web application development as part of professional project work at The Website Makers.',
    link: 'https://www.eduglobalinnovations.com',
    status: 'LIVE'
  },
  {
    id: 'P11',
    title: 'Learnvix LMS',
    description: 'Learning management system (LMS) web application work focused on course delivery and student access.',
    tech: ['JavaScript', 'Node.js', 'MySQL', 'Responsive Design'],
    category: 'Web Application',
    contribution: 'Web application development delivered as part of professional project work.'
  },
  {
    id: 'P12',
    title: 'One Tax Payroll',
    description: 'Business website and compliance platform for a CA-led payroll, invoicing and tax compliance services provider.',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'Node.js', 'MySQL'],
    category: 'Web Application',
    contribution: 'Website and web application development as professional project work at The Website Makers.',
    link: 'https://onetaxpayroll.com',
    status: 'LIVE'
  },
  {
    id: 'P13',
    title: 'Industrial Solutions',
    description: 'Business website development for an industrial solutions company, delivered as part of professional client project work.',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design'],
    category: 'Web Application',
    contribution: 'Website development and deployment as part of professional project work at The Website Makers.'
  },
  {
    id: 'P14',
    title: 'OnMyAssist',
    description: 'Business web platform development work delivered as part of professional client project experience.',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'Node.js', 'MySQL'],
    category: 'Web Application',
    contribution: 'Web application development and maintenance as part of professional project work.'
  },
  {
    id: 'P15',
    title: 'XPORTE',
    description: 'Business web application development work delivered as part of professional client project experience.',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'Node.js', 'MySQL'],
    category: 'Web Application',
    contribution: 'Website and web application development as part of professional project work at The Website Makers.'
  }
];
