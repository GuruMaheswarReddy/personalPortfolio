
import { Project, Job, TechCategory, EducationItem, Publication, Service, ExpertiseArea } from './types';

export const SOCIAL_LINKS = {
  github: "https://github.com/GuruMaheswarReddy",
  linkedin: "https://www.linkedin.com/in/endla-guru-maheswar-reddy-30a374320/",
  email: "gurumahesh478@gmail.com"
};

export const TECH_STACK: TechCategory[] = [
  {
    category: "Frontend Development",
    skills: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "React.js",
      "Responsive Web Design"
    ]
  },
  {
    category: "Backend & Databases",
    skills: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "MySQL",
      "MariaDB"
    ]
  },
  {
    category: "Shopify & WordPress",
    skills: [
      "Shopify Store Development",
      "Shopify Liquid",
      "Theme Customization",
      "Custom Sections",
      "Shopify App Integrations",
      "WordPress Customization"
    ]
  },
  {
    category: "ERP & Business Applications",
    skills: [
      "School ERP",
      "CRM Systems",
      "Payroll Systems",
      "LMS Development",
      "Business Management Systems"
    ]
  },
  {
    category: "DevOps, Hosting & Deployment",
    skills: [
      "VPS Management",
      "Ubuntu Linux",
      "Hostinger",
      "Coolify",
      "Vercel",
      "Cloudflare",
      "Domains, DNS & SSL",
      "Git & GitHub"
    ]
  }
];

export const EXPERTISE: ExpertiseArea[] = [
  {
    title: 'Full-Stack Web Development',
    description: 'Responsive business websites and web applications with React frontends, Node.js/Express backends, REST APIs and MySQL/MariaDB databases.',
    skills: ['React.js', 'Node.js', 'Express.js', 'REST APIs', 'MySQL', 'MariaDB']
  },
  {
    title: 'ERP & Business Applications',
    description: 'Customized ERP, CRM, Payroll and LMS solutions — including School ERP platforms — with database-driven functionality and API integrations.',
    skills: ['School ERP', 'CRM', 'Payroll Systems', 'LMS', 'API Integrations']
  },
  {
    title: 'Production Deployment & Server Management',
    description: 'VPS and cloud infrastructure on Hostinger, Coolify and Vercel — Ubuntu Linux servers, domains, DNS, SSL certificates and Cloudflare, with monitoring and troubleshooting.',
    skills: ['VPS', 'Ubuntu Linux', 'Coolify', 'Hostinger', 'Vercel', 'Cloudflare']
  },
  {
    title: 'Shopify & E-Commerce Development',
    description: 'Shopify store development, Liquid theme customization and custom sections, with payment gateway, shipping and third-party app integrations.',
    skills: ['Shopify', 'Liquid', 'Theme Customization', 'Custom Sections', 'WordPress']
  }
];

export const ABOUT = {
  intro: "I am a Full Stack Developer with 2+ years of professional experience in building web applications, developing e-commerce platforms, deploying production websites and managing server infrastructure. My experience includes developing ERP, CRM, Payroll and LMS applications, working with modern JavaScript technologies, managing databases, integrating REST APIs and handling VPS and cloud deployments. I have also been involved in 200+ production website and application deployments at The Website Makers.",
  intro2: "At The Website Makers, I specialise in full-stack web application development — React frontends and Node.js/Express backends with MySQL and MariaDB — building ERP, CRM, Payroll and LMS business applications, and managing production infrastructure on VPS and cloud hosting with Coolify, Hostinger and Vercel, including Ubuntu Linux servers, domains, DNS, SSL and Cloudflare. Before that, at Arshith Fresh India Pvt. Ltd., my work focused on Shopify and e-commerce development.",
  bullets: [
    { title: "Full-Stack Development", desc: "React frontends and Node.js/Express backends, REST APIs and MySQL/MariaDB databases for responsive business websites and web applications." },
    { title: "ERP & Business Applications", desc: "Customized School ERP, CRM, Payroll and LMS platforms with database-driven functionality and API integrations." },
    { title: "Production Deployment & DevOps", desc: "VPS and cloud infrastructure on Hostinger, Coolify and Vercel — domains, DNS, SSL, Cloudflare and server monitoring on Ubuntu Linux." }
  ],
  funFact: "I enjoy transforming business requirements into functional, production-ready digital solutions."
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
    summary: 'Working as a Web Developer, specializing in full-stack web application development, production deployments, cloud infrastructure management and business application development.',
    description: [],
    groups: [
      {
        title: 'Full-Stack Web Development',
        items: [
          'Developing and maintaining responsive business websites and web applications.',
          'Building frontend interfaces using HTML, CSS, JavaScript and React.js.',
          'Developing backend applications using Node.js and Express.js.',
          'Building REST APIs and integrating third-party services.',
          'Working with MySQL and MariaDB databases.',
          'Developing and maintaining ERP, CRM, Payroll and LMS applications.'
        ]
      },
      {
        title: 'ERP & Business Application Development',
        items: [
          'Developing customized ERP and business management solutions.',
          'Working on School ERP, Payroll systems, CRM and Learning Management Systems.',
          'Implementing database-driven business functionality.',
          'Developing API integrations and application workflows.',
          'Troubleshooting and maintaining production applications.'
        ]
      },
      {
        title: 'Production Deployment',
        items: [
          'Deploying websites and applications across multiple hosting environments.',
          'Configuring VPS and cloud infrastructure.',
          'Managing production servers using Hostinger, Coolify and Ubuntu Linux.',
          'Configuring domains, DNS records, SSL certificates and Cloudflare.',
          'Managing GitHub repositories and deployment workflows.',
          'Deploying applications using Vercel and Coolify.',
          'Monitoring server resources and application performance.',
          'Troubleshooting deployment failures, server errors and database connectivity issues.'
        ]
      },
      {
        title: 'E-commerce & Shopify Development',
        items: [
          'Developing Shopify e-commerce stores.',
          'Shopify Liquid development and theme customization.',
          'Building custom Shopify sections and storefront functionality.',
          'Integrating payment gateways, shipping services and third-party applications.',
          'Maintaining and optimizing e-commerce websites.'
        ]
      }
    ],
    highlight: {
      value: '200+',
      label: 'production website & application deployments at The Website Makers',
      note: 'A company-wide deployment programme I contributed to managing — not an individual deployment count.'
    },
    stack: [
      'React.js',
      'Node.js',
      'Express.js',
      'MySQL',
      'MariaDB',
      'REST APIs',
      'Shopify Liquid',
      'WordPress',
      'Hostinger',
      'Coolify',
      'Ubuntu Linux',
      'Vercel',
      'Cloudflare',
      'VPS',
      'GitHub'
    ]
  },
  {
    role: 'Web Developer',
    company: 'Arshith Fresh India Pvt. Ltd.',
    period: 'April 2024 – April 2025',
    summary: 'My work at this company was primarily focused on Shopify and e-commerce development.',
    description: [
      'Shopify store development and configuration.',
      'Shopify theme customization.',
      'Shopify Liquid, HTML, CSS and JavaScript development.',
      'Custom storefront section development.',
      'Product and collection management.',
      'Responsive e-commerce website development.',
      'Shopify app and third-party integrations.',
      'Storefront UI/UX improvements.',
      'E-commerce website maintenance and troubleshooting.'
    ],
    stack: [
      'Shopify',
      'Liquid',
      'HTML5',
      'CSS3',
      'JavaScript',
      'Responsive Design',
      'Git'
    ]
  }
];

export const SERVICES: Service[] = [
  {
    title: 'Full-Stack Web Development',
    description: 'Responsive business websites and web applications with React.js frontends, Node.js and Express.js backends, REST APIs and MySQL/MariaDB databases.'
  },
  {
    title: 'ERP & Business Applications',
    description: 'Customized ERP, CRM, Payroll and LMS solutions — including School ERP — with database-driven functionality, API integrations and application workflows.'
  },
  {
    title: 'Production Deployment & Server Management',
    description: 'VPS and cloud infrastructure management on Hostinger, Coolify and Vercel — Ubuntu Linux servers, domains, DNS, SSL certificates and Cloudflare configuration, with monitoring and troubleshooting.'
  },
  {
    title: 'Shopify Development',
    description: 'Shopify store development, Liquid theme customization, custom sections and storefront functionality, with payment gateway and shipping integrations.'
  },
  {
    title: 'WordPress Development',
    description: 'WordPress website development and customization, including theme customization and plugin integration for business websites.'
  },
  {
    title: 'Maintenance & Troubleshooting',
    description: 'Ongoing maintenance and optimisation of live websites and applications, including production troubleshooting across servers, databases and deployments.'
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
    tech: ['React.js', 'Node.js', 'Express.js', 'MySQL', 'REST APIs'],
    category: 'Web Application',
    contribution: 'Web application development as part of professional project work at The Website Makers.',
    link: 'https://www.eduglobalinnovations.com',
    status: 'LIVE'
  },
  {
    id: 'P11',
    title: 'Learnvix LMS',
    description: 'Learning management system (LMS) web application work focused on course delivery and student access.',
    tech: ['React.js', 'Node.js', 'Express.js', 'MySQL', 'REST APIs'],
    category: 'Web Application',
    contribution: 'Web application development delivered as part of professional project work.'
  },
  {
    id: 'P12',
    title: 'One Tax Payroll',
    description: 'Payroll business web application for a CA-led payroll, invoicing and tax compliance services provider.',
    tech: ['React.js', 'Node.js', 'Express.js', 'MySQL', 'REST APIs'],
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
    tech: ['React.js', 'Node.js', 'Express.js', 'MySQL', 'REST APIs'],
    category: 'Web Application',
    contribution: 'Web application development and maintenance as part of professional project work.'
  },
  {
    id: 'P15',
    title: 'XPORTE',
    description: 'Business web application development work delivered as part of professional client project experience.',
    tech: ['React.js', 'Node.js', 'Express.js', 'MySQL', 'REST APIs'],
    category: 'Web Application',
    contribution: 'Website and web application development as part of professional project work at The Website Makers.'
  }
];
