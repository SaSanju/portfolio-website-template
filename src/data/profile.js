export const profile = {
  name: 'Sayak Bhattacharya',
  shortName: 'Sayak.',
  roleLineOne: 'Senior Software Engineer',
  roleLineTwo: 'Node.js & Cloud',
  status: 'Open to opportunities',
  caption: 'Engineering scalable web & cloud systems since 2015',
  summary:
    'Senior Software Engineer experienced across logistics, fintech, ed-tech, and enterprise consulting — building scalable MEAN/MERN, Vue, and AWS microservice systems.',
  location: 'India',
  phone: '+91 79803 87409',
  email: 'sayakbhattacharyyya@gmail.com',
  avatar: '/images/sayak.jpg',
  socials: {
    github: 'https://github.com/SaSanju',
    linkedin: 'https://www.linkedin.com/in/sayakbhattacharyyya/',
    email: 'mailto:sayakbhattacharyyya@gmail.com',
    phone: 'tel:+917980387409',
    website: 'https://portfolio-website-template-ten.vercel.app/',
  },
  navLinks: [
    { label: 'About', href: '#about' },
    { label: 'Experience', href: '#experience' },
    { label: 'Work', href: '#work' },
    { label: 'Stack', href: '#stack' },
    { label: 'Contact', href: '#contact' },
  ],
};

export const about = {
  heading: 'Building clean, scalable software that lasts.',
  paragraphs: [
    'I am Sayak Bhattacharya, a Senior Software Engineer based in India with over a decade of experience designing and shipping web applications, APIs, and distributed systems across logistics, commerce, fintech, ed-tech, and enterprise consulting.',
    'My core craft spans Node.js, Angular, React, Vue, MongoDB, SQL, Docker, and AWS. Alongside architecture and performance work, I enjoy mentoring junior engineers, simplifying complex technical specifications, and exploring AI agents and automation on GitHub.',
  ],
  facts: [
    { label: 'Location', value: 'India' },
    { label: 'Experience', value: '10+ years' },
    { label: 'Core Focus', value: 'Node.js, MEAN/MERN, AWS' },
    { label: 'Education', value: 'B.Tech, GCELT' },
    { label: 'Availability', value: 'Open to opportunities' },
  ],
};

export const companyLogos = [
  { name: 'UPS', src: '/images/logos/ups.svg', height: 34 },
  { name: 'Delivery Solutions', src: '/images/logos/deliverysolutions.png', height: 32 },
  { name: 'FactSet', src: '/images/logos/factset.svg', height: 22 },
  { name: 'ValueLabs', src: '/images/logos/valuelabs.svg', height: 28 },
  { name: 'Wipro', src: '/images/logos/wipro.svg', height: 34 },
  { name: 'Microsoft', src: '/images/logos/microsoft.svg', height: 26, label: 'Microsoft' },
];

export const metrics = [
  { value: '10+', label: 'Years building software' },
  { value: '6', label: 'Companies & teams' },
  { value: '37', label: 'Public GitHub repos' },
  { value: '5', label: 'Verified certifications' },
];

export const projectCategories = ['All', 'AI & Automation', 'Backend & Cloud', 'Full-Stack'];

export const projects = [
  {
    id: 'ai-solution-app',
    title: 'AI Solution App',
    subtitle: 'Kritrim Solutions · Next.js web application',
    description:
      'Production-deployed Next.js application exploring AI-assisted workflows and clean responsive user interfaces, actively updated through late 2026.',
    category: 'AI & Automation',
    year: '2026',
    tags: ['Next.js', 'React', 'JavaScript', 'Vercel'],
    source: 'https://github.com/SaSanju/ai-solution-app',
    live: 'https://ai-solution-app.vercel.app',
    theme: 'aisolution',
    previewImage: '/images/projects/ai-solution-app.png',
  },
  {
    id: 'ai-shorts-generator',
    title: 'AI Shorts Generator',
    subtitle: 'Automated YouTube Shorts pipeline',
    description:
      'End-to-end Python automation fetching trending topics, generating scripts with GPT4All / OpenAI / Hugging Face, synthesizing TTS voiceovers, composing video via FFmpeg & MoviePy, and uploading daily.',
    category: 'AI & Automation',
    year: '2025',
    tags: ['Python', 'OpenAI', 'FFmpeg', 'MoviePy', 'TTS'],
    source: 'https://github.com/SaSanju/ai_shorts_generator',
    live: null,
    theme: 'shorts',
  },
  {
    id: 'splitwise-backend',
    title: 'Splitwise Backend',
    subtitle: 'Scalable NestJS expense-splitting API',
    description:
      'Modular TypeScript backend built on NestJS to model shared group expenses, balances, and settlement logic with clean enterprise architecture.',
    category: 'Backend & Cloud',
    year: '2024',
    tags: ['TypeScript', 'NestJS', 'Node.js', 'REST API'],
    source: 'https://github.com/SaSanju/splitwise-backend',
    live: null,
    theme: 'splitwise',
  },
  {
    id: 'dialogflow-wrapper',
    title: 'Dialogflow Wrapper',
    subtitle: 'Node.js / TypeScript NPM wrapper',
    description:
      'Lightweight developer library simplifying Dialogflow service-account setup and CRUD lifecycle management for conversational intents.',
    category: 'AI & Automation',
    year: '2024',
    tags: ['TypeScript', 'Node.js', 'Dialogflow', 'NPM'],
    source: 'https://github.com/SaSanju/dialogflow-wrapper',
    live: null,
    theme: 'dialogflow',
  },
  {
    id: 'aws-serverless-api',
    title: 'AWS Serverless REST API',
    subtitle: 'DynamoDB & offline cloud workflow',
    description:
      'Serverless REST API blueprint running AWS Lambda-style routes and DynamoDB locally via serverless-offline for fast pre-deployment testing.',
    category: 'Backend & Cloud',
    year: '2021',
    tags: ['AWS', 'DynamoDB', 'Node.js', 'Serverless'],
    source: 'https://github.com/SaSanju/aws-rest-api-serverless-offline',
    live: null,
    theme: 'aws',
  },
  {
    id: 'single-sign-on-saml',
    title: 'Single Sign-On (SAML)',
    subtitle: 'Enterprise identity integration',
    description:
      'Reference Node.js implementation demonstrating SAML-based Single Sign-On flows for secure enterprise authentication.',
    category: 'Backend & Cloud',
    year: '2022',
    tags: ['Node.js', 'SAML', 'SSO', 'Security'],
    source: 'https://github.com/SaSanju/single-sign-on-saml',
    live: null,
    theme: 'saml',
  },
  {
    id: 'apple-pay-node',
    title: 'Apple Pay Node Integration',
    subtitle: 'Server-side payment validation',
    description:
      'Node.js backend reference handling Apple Pay merchant session validation and payment processing flows.',
    category: 'Backend & Cloud',
    year: '2022',
    tags: ['Node.js', 'Apple Pay', 'Payments', 'API'],
    source: 'https://github.com/SaSanju/apple-pay-node',
    live: null,
    theme: 'applepay',
  },
  {
    id: 'electron-screen-recorder',
    title: 'Electron Screen Recorder',
    subtitle: 'Cross-platform desktop capture app',
    description:
      'Desktop screen recording application packaged with Electron and JavaScript for macOS, Linux, and Windows.',
    category: 'Full-Stack',
    year: '2023',
    tags: ['Electron', 'JavaScript', 'Node.js', 'Desktop'],
    source: 'https://github.com/SaSanju/electron-screen-recorder-master',
    live: null,
    theme: 'recorder',
  },
];

// Showcase cards displayed inside the left & right curved 3D rolling hero rails
export const leftRailCards = [
  { id: 'l-1', theme: 'aisolution', label: 'AI Solution App', tag: 'Next.js · Live' },
  { id: 'l-2', theme: 'aws', label: 'AWS Serverless', tag: 'DynamoDB' },
  { id: 'l-3', theme: 'splitwise', label: 'Splitwise API', tag: 'NestJS' },
  { id: 'l-4', theme: 'applepay', label: 'Apple Pay Node', tag: 'Payments' },
  { id: 'l-5', theme: 'recorder', label: 'Screen Recorder', tag: 'Electron' },
];

export const rightRailCards = [
  { id: 'r-1', theme: 'shorts', label: 'AI Shorts Gen', tag: 'Python · AI' },
  { id: 'r-2', theme: 'dialogflow', label: 'Dialogflow SDK', tag: 'TypeScript' },
  { id: 'r-3', theme: 'saml', label: 'SAML SSO', tag: 'Enterprise Auth' },
  { id: 'r-4', theme: 'aisolution', label: 'Cloud Systems', tag: 'Node.js · AWS' },
  { id: 'r-5', theme: 'aws', label: 'Microservices', tag: 'Docker · AWS' },
];

export const experience = [
  {
    id: 'ups',
    company: 'UPS',
    role: 'Associate Application Developer',
    period: 'Nov 2024 – Present',
    duration: '2 yrs 2 mos',
    location: 'Enterprise Logistics',
    logo: '/images/logos/ups.svg',
    logoPad: '6px',
    highlights: [
      'Build dynamic, responsive user interfaces using the Angular framework.',
      'Deliver seamless integration of frontend and backend components across an end-to-end MEAN stack application.',
      'Design and optimize MongoDB schemas for efficient data storage and retrieval.',
    ],
    tags: ['Angular', 'Node.js', 'MongoDB', 'MEAN Stack'],
  },
  {
    id: 'delivery-solutions',
    company: 'Delivery Solutions',
    role: 'Senior Software Engineer',
    period: 'Aug 2023 – Present',
    duration: '3 yrs 5 mos',
    location: 'Commerce & Fulfillment',
    logo: '/images/logos/deliverysolutions.png',
    logoPad: '6px',
    highlights: [
      'Partnered with stakeholders on application design feasibility and roadmaps, improving delivery alignment.',
      'Integrated React.js and Angular frontends with Node.js/Express APIs to raise performance and user experience.',
      'Designed and optimized MongoDB schemas for faster, more reliable data processing.',
      'Led faster production support, mentored junior developers, and contributed actively to backlog grooming.',
    ],
    tags: ['React.js', 'Angular', 'Node.js', 'Express', 'MongoDB'],
  },
  {
    id: 'factset',
    company: 'FactSet',
    role: 'API Engineer · Senior Software Engineer',
    period: 'Jun 2022 – Aug 2023',
    duration: '1 yr 3 mos',
    location: 'Hyderabad, Telangana, India',
    logo: '/images/logos/factset.svg',
    logoWide: true,
    highlights: [
      'Collaborated with PMs, developers, QA, and customers to resolve complex technical issues and boost reliability.',
      'Engineered scalable Node.js and Vue.js applications, improving code efficiency and cutting development time.',
      'Reviewed project specifications and architected solutions that met or exceeded performance targets.',
    ],
    tags: ['Node.js', 'Vue.js', 'REST APIs', 'System Design'],
  },
  {
    id: 'valuelabs',
    company: 'ValueLabs',
    role: 'Associate Architect · Senior Software Engineer',
    period: 'Jan 2020 – Jun 2022',
    duration: '2 yrs 6 mos',
    location: 'Greater Hyderabad Area',
    logo: '/images/logos/valuelabs.svg',
    logoWide: true,
    highlights: [
      'Developed microservice architecture applications using Docker and AWS for ed-tech and e-commerce clients.',
      'Built feature-rich React.js and HTML5 interfaces while maintaining architectural compliance.',
      'Participated in sprint planning, code compliance evaluations, and mentored junior engineers in MEAN/MERN.',
    ],
    tags: ['AWS', 'Docker', 'Microservices', 'React.js', 'MEAN / MERN'],
  },
  {
    id: 'wipro',
    company: 'Wipro Limited',
    role: 'Associate Consultant',
    period: 'Feb 2018 – Jan 2020',
    duration: '2 yrs',
    location: 'Greater Hyderabad Area · Microsoft Account',
    logo: '/images/logos/wipro.svg',
    logoPad: '5px',
    clientBadge: {
      name: 'Microsoft account',
      logo: '/images/logos/microsoft.svg',
    },
    highlights: [
      'Served as a MEAN Stack developer on the Microsoft account, building a hackathon platform with Node.js & AngularJS.',
      'Modernized legacy codebases and translated customer requirements into structured engineering use cases.',
      'Designed intuitive graphical user interfaces using Vue.js to elevate user satisfaction.',
    ],
    tags: ['Node.js', 'AngularJS', 'Vue.js', 'Microsoft'],
  },
  {
    id: 'apnastudy',
    company: 'ApnaStudy.Com',
    role: 'Web Developer',
    period: 'Oct 2015 – Mar 2017',
    duration: '1 yr 6 mos',
    location: 'Greater Kolkata Area',
    logo: null,
    monogram: 'AS',
    highlights: [
      'Built and maintained early-stage web platform features across frontend and backend layers.',
    ],
    tags: ['Web Development', 'JavaScript', 'SQL'],
  },
];

export const education = [
  {
    institution: 'Government College of Engineering and Leather Technology',
    degree: 'Bachelor of Technology — Computer Engineering',
    period: 'Jan 2013 – Jan 2017',
    logo: '/images/logos/gcelt.png',
  },
  {
    institution: 'Purulia Zilla School',
    degree: 'Higher Secondary Education',
    period: 'Alumni',
    logo: null,
    monogram: 'PZ',
  },
];

export const certifications = [
  { title: 'Building AI Agents with MongoDB', issuer: 'MongoDB' },
  { title: 'HackerRank Node.js (Intermediate)', issuer: 'HackerRank Coding Challenge' },
  { title: 'Machine Learning with Python', issuer: 'Python & ML' },
  { title: 'Data Analysis with Python', issuer: 'Python & Data' },
  { title: 'Data Visualization with Python', issuer: 'Python & Analytics' },
];

export const skillGroups = [
  {
    category: 'Backend & APIs',
    accent: '#0EA5E9',
    description: 'High-throughput Node.js services, APIs, auth, and databases.',
    skills: [
      { name: 'Node.js', logo: '/images/tech/nodejs.svg' },
      { name: 'Express.js', logo: '/images/tech/express.svg' },
      { name: 'NestJS', logo: '/images/tech/nestjs.svg' },
      { name: 'TypeScript', logo: '/images/tech/typescript.svg' },
      { name: 'JavaScript', logo: '/images/tech/javascript.svg' },
      { name: 'MongoDB', logo: '/images/tech/mongodb.svg' },
      { name: 'MySQL', logo: '/images/tech/mysql.svg' },
      { name: 'DynamoDB', logo: '/images/tech/dynamodb.svg' },
      { name: 'Redis', logo: '/images/tech/redis.svg' },
      { name: 'GraphQL', logo: '/images/tech/graphql.svg' },
    ],
  },
  {
    category: 'Frontend & Desktop',
    accent: '#10B981',
    description: 'Responsive enterprise interfaces and cross-platform apps.',
    skills: [
      { name: 'Angular', logo: '/images/tech/angular.svg' },
      { name: 'React.js', logo: '/images/tech/react.svg' },
      { name: 'Vue.js', logo: '/images/tech/vuejs.svg' },
      { name: 'Next.js', logo: '/images/tech/nextjs.svg' },
      { name: 'Electron', logo: '/images/tech/electron.svg' },
      { name: 'Ionic', logo: '/images/tech/ionic.svg' },
      { name: 'HTML5', logo: '/images/tech/html5.svg' },
      { name: 'CSS3', logo: '/images/tech/css3.svg' },
    ],
  },
  {
    category: 'Cloud, DevOps & Payments',
    accent: '#2B21D8',
    description: 'Microservices, serverless workflows, version control, and payments.',
    skills: [
      { name: 'AWS', logo: '/images/tech/aws.svg', wide: true },
      { name: 'Docker', logo: '/images/tech/docker.svg' },
      { name: 'Serverless', logo: '/images/tech/serverless.svg' },
      { name: 'Git', logo: '/images/tech/git.svg' },
      { name: 'GitHub', logo: '/images/tech/github.svg' },
      { name: 'Apple Pay', logo: '/images/tech/applepay.svg', wide: true },
    ],
  },
  {
    category: 'AI, Data & Automation',
    accent: '#F59E0B',
    description: 'AI agents, conversational bots, ML, and automated pipelines.',
    skills: [
      { name: 'Python', logo: '/images/tech/python.svg' },
      { name: 'OpenAI', logo: '/images/tech/openai.svg' },
      { name: 'Dialogflow', logo: '/images/tech/dialogflow.svg' },
      { name: 'Scikit-learn', logo: '/images/tech/scikitlearn.svg', wide: true },
      { name: 'Pandas', logo: '/images/tech/pandas.svg' },
      { name: 'NumPy', logo: '/images/tech/numpy.svg' },
      { name: 'FFmpeg', logo: '/images/tech/ffmpeg.svg' },
      { name: 'HackerRank', logo: '/images/tech/hackerrank.svg' },
    ],
  },
];
