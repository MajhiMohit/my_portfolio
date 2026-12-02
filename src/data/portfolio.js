export const portfolioConfig = {
  email: 'mohittmajhii@gmail.com',
  phone: '+91 8260826865',
  linkedinUrl: 'https://www.linkedin.com/in/mohit-majhi-92510a335',
  resumeEnabled: false,
  resumeUrl: '/resume.pdf',
  availability: {
    enabled: false,
    label: 'Open to SWE Internships',
  },
  githubUsername: 'MajhiMohit',
  githubUrl: 'https://github.com/MajhiMohit',
};

export const profileData = {
  name: 'MOHIT MAJHI',
  displayName: 'Mohit Majhi',
  headline: 'Building Digital Products. Exploring Intelligent Systems.',
  subtitle: 'Computer Science Engineer | Full-Stack Development | AI, Cloud & Cybersecurity',
  heroSummary:
    'Building full-stack applications and scalable Spring Boot services while exploring AI, cloud computing, and secure software engineering.',
  aboutSummary:
    'I am a third-year B.Tech CSE student at KL University specializing in AI for Computational Intelligence. I build full-stack applications with React and Spring Boot, explore REST microservices and AWS cloud fundamentals, and completed the EduSkills virtual 8-week Ethical Hacking internship.',
  cgpa: '8.56',
  cgpaScale: '/10',
  degreeLine: 'B.Tech CSE — Year 3, Sem 3-1',
  institution: 'KL University',
};

export const navSections = [
  { id: 'about', label: 'about' },
  { id: 'projects', label: 'projects' },
  { id: 'skills', label: 'skills' },
  { id: 'certifications', label: 'training' },
  { id: 'education', label: 'education' },
  { id: 'contact', label: 'contact' },
];

export const projectFilters = [
  'All',
  'Full-Stack',
  'Microservices',
  'Frontend-only',
  'Cloud / IaC',
  'Security',
];

export const projects = [
  {
    id: 'art-gallery',
    title: 'Art Gallery Platform',
    pathSlug: '~/projects/art-gallery',
    status: 'Completed',
    category: 'Full-Stack',
    filterTags: ['Full-Stack', 'Security'],
    stack: ['React', 'Spring Boot', 'MySQL', 'JWT', 'REST API'],
    mockupType: 'browser',
    mockupMeta: {
      url: 'art-gallery-new-seven.vercel.app',
      chips: ['JWT Auth', 'Role Dashboards', 'Cloudinary'],
    },
    summary:
      'Full-stack React and Spring Boot artwork showcase with role dashboards, MySQL persistence, and JWT authentication.',
    liveUrl: 'https://art-gallery-new-seven.vercel.app/',
    repoUrl: 'https://github.com/MajhiMohit/art_gallery_new',
    secondaryRepoUrl: 'https://github.com/MajhiMohit/art_gallery_backendd',
    secondaryRepoLabel: 'Backend Repo',
    details: {
      problem: [
        'Decoupled artwork browsing and multi-role management across visitor, artist, curator, and admin views.',
      ],
      architecture: [
        'React SPA on Vercel calls a Spring Boot REST API backed by MySQL, Cloudinary, and Brevo email.',
      ],
      implementation: [
        'React Router ProtectedRoute guards with Axios Bearer token interceptors.',
        'Spring Boot JwtUtil issuing 24h HMAC-SHA256 tokens and BCryptPasswordEncoder.',
      ],
      challenges: [
        'Aligning CORS, multipart media uploads, and client-side JWT handling with Spring Security filter enforcement.',
      ],
      lessons: [
        'Filter-chain permitAll() should be tightened to route-level JWT validation with externalized secret env vars.',
      ],
      implemented: [
        'Role dashboards, gallery, exhibitions, wishlist, and purchases UI',
        'Spring Boot REST API with MySQL, BCrypt, and JWT generation',
        'Cloudinary image upload and email verification workflow',
      ],
      planned: [
        'Server-side JWT security filter enforcement across protected routes',
        'Environment-injected JWT signing secret rotation',
      ],
    },
  },
  {
    id: 'soa-microservices',
    title: 'SOA & Microservices System',
    pathSlug: '~/projects/soa-microservices',
    status: 'In Progress',
    category: 'Microservices',
    filterTags: ['Microservices'],
    stack: ['Spring Boot', 'Eureka :8761', 'Gateway :8000', 'Book :8083', 'PostgreSQL'],
    mockupType: 'microservices',
    mockupMeta: {
      nodes: ['Client', 'Gateway :8000', 'Book :8083', 'PostgreSQL', 'Eureka :8761'],
    },
    summary:
      'Spring Boot microservices setup with Eureka discovery, API Gateway routing, Book Service REST API, and PostgreSQL.',
    liveUrl: '',
    repoUrl: '',
    secondaryRepoUrl: 'https://github.com/MajhiMohit/soa_project',
    secondaryRepoLabel: 'Related SOA Repo',
    details: {
      problem: [
        'Decoupling domain endpoints from hardcoded hosts using service discovery and a unified API Gateway.',
      ],
      architecture: [
        'Client -> API Gateway (8000) -> Book Service (8083) -> PostgreSQL, registered via Eureka (8761).',
      ],
      implementation: [
        'Eureka discovery server on port 8761 and Spring Cloud Gateway routing on port 8000.',
        'Book Service REST microservice on port 8083 connected to PostgreSQL.',
      ],
      challenges: [
        'Coordinating multi-service startup ordering, port bindings, and local PostgreSQL configuration.',
      ],
      lessons: [
        'Service discovery simplifies routing while highlighting the need to explicitly design gateway auth and resilience.',
      ],
      implemented: [
        'Eureka registry (:8761) and API Gateway (:8000) routing',
        'Book Service (:8083) REST endpoints with PostgreSQL',
      ],
      planned: [
        'Gateway-level JWT validation filter',
        'Distributed tracing and fault-tolerance patterns',
      ],
    },
  },
  {
    id: 'helpconnect',
    title: 'HelpConnect',
    pathSlug: '~/projects/helpconnect',
    status: 'Frontend-only',
    category: 'Frontend-only',
    filterTags: ['Frontend-only'],
    stack: ['React', 'Vite', 'React Router', 'Tailwind CSS', 'Radix UI'],
    mockupType: 'browser',
    mockupMeta: {
      url: 'hk-new-final.vercel.app',
      chips: ['Frontend-only', 'Multi-Role UI'],
    },
    summary:
      'Frontend-only emergency aid UI concept with role views for Admin, Donor, Recipient, and Logistics flows.',
    liveUrl: 'https://hk-new-final.vercel.app/',
    repoUrl: 'https://github.com/MohitMajhi7/hk-new-final',
    details: {
      problem: [
        'Exploring role-separated workflows for emergency aid coordination in a single responsive interface.',
      ],
      architecture: [
        'Static React + Vite SPA deployed on Vercel with client-side AuthContext and DonationContext state.',
      ],
      implementation: [
        'Dashboards for Admin, Donor, Recipient, and Logistics roles guarded by client-side ProtectedRoute.',
        'Built with Tailwind CSS and Radix UI components; no backend or live tracking exists.',
      ],
      challenges: [
        'Structuring clear multi-role navigation flows purely with in-browser state.',
      ],
      lessons: [
        'Client prototypes validate UX quickly, but production aid workflows require real server APIs and persistence.',
      ],
      implemented: [
        'Multi-role dashboards and responsive Tailwind/Radix UI',
        'Client-side context state and Vercel static deployment',
      ],
      planned: [
        'Backend API, database persistence, and real authentication',
        'Live dispatch and delivery tracking workflows',
      ],
    },
  },
  {
    id: 'aws-landing-zone',
    title: 'AWS Landing Zone with Terraform',
    pathSlug: '~/projects/aws-landing-zone',
    status: 'In Progress',
    category: 'Cloud / IaC',
    filterTags: ['Cloud / IaC', 'Security'],
    stack: ['Terraform', 'AWS Orgs', 'SCPs', 'IAM', 'CloudTrail'],
    mockupType: 'terminal',
    mockupMeta: {
      command: 'terraform plan -var-file=environments/dev/terraform.tfvars.example',
      lines: [
        'module.organization -> OU & account baseline',
        'module.state_backend -> S3 remote state locking',
        'module.guardrails -> SCP JSON policies',
      ],
    },
    summary:
      'Modular Terraform IaC repository exploring multi-account AWS structure, remote state locking, IAM, and SCP guardrails.',
    liveUrl: '',
    repoUrl: 'https://github.com/MajhiMohit/aws_project',
    details: {
      problem: [
        'Reducing manual AWS Console configuration drift by expressing multi-account baselines and guardrails in HCL.',
      ],
      architecture: [
        'Modular Terraform layout separating dev/prod environments, core AWS modules, and JSON Service Control Policies.',
      ],
      implementation: [
        'Modules for organization, accounts, IAM, CloudTrail, tagging, drift-demo, and S3 state backend.',
        'SCP templates (deny-disable-security, deny-region, deny-root-actions, require-encryption) with GitHub Actions CI.',
      ],
      challenges: [
        'Structuring state locking and restrictive SCP guardrails safely across dev and prod boundaries.',
      ],
      lessons: [
        'Declarative IaC exposes drift via terraform plan and reinforces least-privilege security design.',
      ],
      implemented: [
        'Modular HCL codebase for AWS Organizations, IAM, CloudTrail, and state backend',
        'Four SCP JSON guardrail templates and CI validation workflow',
      ],
      planned: [
        'Live multi-account deployment validation across AWS environments',
        'Automated policy-as-code checks',
      ],
    },
  },
];

export const skillCategories = [
  { id: 'languages', title: 'Languages', icon: 'Code2', items: ['Python', 'Java', 'JavaScript'] },
  { id: 'frontend', title: 'Frontend', icon: 'Layout', items: ['HTML5', 'CSS3', 'JavaScript', 'React'] },
  { id: 'backend', title: 'Backend', icon: 'Server', items: ['Java', 'Spring Boot', 'REST APIs', 'Microservices'] },
  { id: 'databases', title: 'Databases', icon: 'Database', items: ['SQL', 'Relational DBs', 'PostgreSQL'] },
  { id: 'cloud', title: 'Cloud & IaC', icon: 'Cloud', items: ['AWS Fundamentals', 'Terraform Concepts'] },
  { id: 'tools', title: 'Systems & Tools', icon: 'Terminal', items: ['Linux', 'Git', 'GitHub'] },
  { id: 'ai', title: 'AI & Data', icon: 'BrainCircuit', items: ['AI/ML Fundamentals', 'Computational Intelligence'] },
  { id: 'security', title: 'Security', icon: 'Shield', items: ['Ethical Hacking Fundamentals', 'Cybersecurity Learning'] },
];

export const experience = [
  {
    id: 'eduskills-ethical-hacking',
    role: 'EduSkills Virtual 8-Week Ethical Hacking Internship',
    organization: 'EduSkills',
    type: 'Virtual Internship',
    duration: '8 Weeks',
    dates: '',
    topicsCovered: [],
    certificateUrl: '',
    summary:
      'Completed the EduSkills virtual 8-week Ethical Hacking internship, building foundational security awareness alongside software engineering studies.',
  },
];

export const certifications = [
  {
    id: 'aws-clf-c02',
    name: 'AWS Certified Cloud Practitioner',
    code: 'CLF-C02',
    category: 'Cloud',
    issuer: '',
    issueDate: '',
    credentialId: '',
    credentialUrl: '',
  },
  {
    id: 'linux-essentials',
    name: 'Linux Essentials',
    code: 'Certified',
    category: 'Systems',
    issuer: '',
    issueDate: '',
    credentialId: '',
    credentialUrl: '',
  },
];

export const learningInterests = [
  'AI / ML',
  'Cloud Architecture',
  'Cybersecurity',
  'Backend Systems',
  'Scalable Apps',
];

export const education = {
  primary: {
    degree: 'B.Tech in Computer Science and Engineering',
    institution: 'KL University',
    specialization: 'AI for Computational Intelligence',
    stage: 'Third Year — Semester 3-1',
    cgpa: '8.56 / 10',
  },
};
