// Personal Information
export const personalInfo = {
  name: "Aashutosh Agrawal",
  title: "Product Manager",
  tagline: "Building AI-Powered Products That Drive Business Impact",
  email: "aashutosh.agrawal992@gmail.com",
  phone: "(857) 230-4392",
  location: "Boston, MA",
  bio: "Product Manager with a strong foundation in Computer Science from IIT and a Master's in Product Management from Northeastern. Experienced in building AI-powered, data-driven products at Goldman Sachs and McKinsey—combining analytical rigor with user empathy to deliver measurable business impact.",
  resumeUrl: "/Aashutosh_Agrawal_Resume.pdf", // Place your resume in public folder
  resumeFileName: "Aashutosh_Agrawal_Resume.pdf",
  avatarUrl: "/avatar.jpg",
};

// Social Media Links
export const socialLinks = {
  github: "https://github.com/aashutoshagrawal",
  linkedin: "https://linkedin.com/in/aashutoshagrawal",
  twitter: "", // Add if you have one
  instagram: "", // Add if you have one
  dribbble: "", // Add if you have one
  portfolio: "", // Add your portfolio link if different from this site
};

// Navigation Links
export const navLinks = [
  { id: "home", label: "Home", href: "#home" },
  { id: "about", label: "About", href: "#about" },
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "skills", label: "Skills", href: "#skills" },
  { id: "experience", label: "Experience", href: "#experience" },
  { id: "gallery", label: "Gallery", href: "#gallery" },
  { id: "contact", label: "Contact", href: "#contact" },
];

// Hero Section Data
export const heroData = {
  greeting: "Hi, I'm",
  name: personalInfo.name,
  roles: ["Product Manager", "AI/ML Product Specialist", "Data-Driven Problem Solver", "Technical Product Leader"],
  headline: "Building AI-Powered Products That Create Measurable Impact",
  subheadline: "I specialize in delivering data-driven, user-centric products that combine technical depth with strategic business value—from fintech platforms serving 14M+ users to enterprise tools supporting 30,000+ consultants.",
  ctaButtons: [
    { text: "View My Work", href: "#projects", primary: true },
    { text: "Get In Touch", href: "#contact", primary: false },
  ],
};

// About Section Data
export const aboutData = {
  title: "About Me",
  subtitle: "Get to know me better",
  description: `I'm a Product Manager with ${new Date().getFullYear() - 2020} years of experience building AI-powered, data-driven products at leading firms like Goldman Sachs and McKinsey. With a Computer Science background from IIT Guwahati and a Master's in Engineering Management from Northeastern, I bridge the gap between technical complexity and business value.
  
  I'm passionate about leveraging ML/AI to solve real user problems, whether it's personalizing financial insights for 14M+ users or streamlining knowledge discovery for 30,000+ consultants. I thrive in cross-functional environments where data analysis meets user empathy.
  
  When I'm not building products, you can find me playing chess (1400+ rating), working on startup prototypes, or mentoring students as a Teaching Assistant.`,
  
  highlights: [
    { number: "5+", label: "Years Experience" },
    { number: "14M+", label: "Users Impacted" },
    { number: "35%", label: "Engagement Increase" },
    { number: "4.0", label: "Graduate GPA" },
  ],
  
  interests: [
    "Product Management",
    "AI/ML Integration",
    "Data Analytics",
    "User Research",
    "Strategic Thinking",
    "Chess Strategy",
  ],
};

// Skills Data
export const skillsData = {
  title: "Skills & Expertise",
  subtitle: "Technologies and tools I work with",
  categories: [
    {
      name: "Product Management",
      skills: [
        { name: "Product Strategy", level: 95, icon: "🎯" },
        { name: "Data Analysis", level: 92, icon: "📊" },
        { name: "A/B Testing", level: 88, icon: "🧪" },
        { name: "User Research", level: 90, icon: "👥" },
        { name: "Roadmapping", level: 93, icon: "🗺️" },
        { name: "Stakeholder Mgmt", level: 91, icon: "🤝" },
      ],
    },
    {
      name: "Technical Skills",
      skills: [
        { name: "SQL", level: 90, icon: "🗃️" },
        { name: "Python", level: 85, icon: "🐍" },
        { name: "ML/AI Integration", level: 87, icon: "🤖" },
        { name: "Git", level: 82, icon: "📦" },
        { name: "Java", level: 78, icon: "☕" },
        { name: "C++", level: 75, icon: "⚙️" },
      ],
    },
    {
      name: "Tools & Platforms",
      skills: [
        { name: "JIRA", level: 92, icon: "📋" },
        { name: "Figma", level: 88, icon: "🎨" },
        { name: "Heap Analytics", level: 85, icon: "📈" },
        { name: "Tableau", level: 82, icon: "📊" },
        { name: "Confluence", level: 90, icon: "📝" },
        { name: "Lovable", level: 80, icon: "⚡" },
      ],
    },
  ],
};

// Projects Data
export const projectsData = {
  title: "Featured Projects",
  subtitle: "Products and initiatives I've built",
  projects: [
    {
      id: 1,
      title: "DiaBeat - AI Insulin Calculator",
      description: "AI-powered insulin dosing assistant for Type 1 diabetics with meal logging, dose calculator, safety guardrails, and CGM integration.",
      longDescription: "Interviewed 14+ Type 1 diabetics to identify pain points in carb counting and insulin management. Built a working prototype and validated through usability testing, gaining pilot interest from clinics.",
      image: "/projects/diabeat.jpg",
      tags: ["Lovable", "AI/ML", "Healthcare", "User Research", "Prototyping"],
      category: "Startup",
      featured: true,
      liveDemoLink: "", // Add your actual links
      sourceCodeLink: "", // Add if applicable
      highlights: [
        "14+ user interviews conducted",
        "AI-powered dose calculations",
        "Safety guardrails built-in",
        "Clinic pilot interest secured",
      ],
    },
    {
      id: 2,
      title: "HelpHive - Community Handyman Services",
      description: "Community-driven marketplace connecting people with trusted local handymen for quick, affordable home services.",
      longDescription: "Interviewed 25+ users (students, professionals, retirees) to identify gaps in handyman services. Designed MVP with task posting, real-time chat, payments, and trust badges.",
      image: "/projects/helphive.jpg",
      tags: ["Product Strategy", "MVP Design", "User Research", "Figma", "PRD"],
      category: "Startup",
      featured: true,
      liveDemoLink: "https://aashutoshagrawal.github.io/help-hive/",
      sourceCodeLink: "",
      highlights: [
        "25+ user interviews",
        "Trust-based reputation system",
        "Real-time chat integration",
        "Positioned for pilot adoption",
      ],
    },
    {
      id: 3,
      title: "Marcus - AI Financial Insights",
      description: "GenAI-powered personalized savings and spending recommendations for 14M+ Goldman Sachs Marcus users.",
      longDescription: "Led product strategy and execution for AI-powered financial insights that increased digital engagement by 35% and drove $200M+ quarterly revenue uplift through personalized recommendations.",
      image: "/projects/marcus.jpg",
      tags: ["Product Management", "AI/ML", "Fintech", "Personalization", "A/B Testing"],
      category: "Enterprise",
      featured: true,
      liveDemoLink: "https://www.marcus.com",
      sourceCodeLink: "",
      highlights: [
        "35% increase in engagement",
        "$200M+ revenue impact",
        "14M+ users served",
        "15% boost in transactions",
      ],
    },
    {
      id: 4,
      title: "Platform McKinsey - GenAI Search",
      description: "GenAI-powered search platform for knowledge discovery used by 30,000+ McKinsey consultants globally.",
      longDescription: "Launched GenAI search platform that increased knowledge discovery efficiency by 15% and reduced support tickets by 20%. Defined 20+ key metrics and presented insights to global stakeholders.",
      image: "/projects/pmck.jpg",
      tags: ["Product Management", "GenAI", "Enterprise", "Analytics", "Metrics"],
      category: "Enterprise",
      featured: true,
      liveDemoLink: "", // Internal tool
      sourceCodeLink: "",
      highlights: [
        "15% efficiency increase",
        "20% reduction in tickets",
        "30,000+ consultants served",
        "25% adoption boost",
      ],
    },
    {
      id: 5,
      title: "Compliance Surveillance Platform",
      description: "ML-based surveillance platform for Goldman Sachs reducing compliance case resolution time by 50%.",
      longDescription: "Integrated XGBoost-based risk scoring models into global compliance platform used by 3,000 officers. Reduced false positives by 70% and FINRA fines by 60% through precision improvements.",
      image: "/projects/compliance.jpg",
      tags: ["Product Management", "ML/AI", "Fintech", "Risk", "XGBoost"],
      category: "Enterprise",
      featured: false,
      liveDemoLink: "", // Internal tool
      sourceCodeLink: "",
      highlights: [
        "50% faster case resolution",
        "70% fewer false positives",
        "60% reduction in fines",
        "100+ user interviews",
      ],
    },
    {
      id: 6,
      title: "Wealth Management Analytics",
      description: "Interactive risk analysis dashboards and automated reporting for $600B+ in HNI portfolios.",
      longDescription: "Designed 10+ investment strategies and delivered 3 interactive dashboards with automated reporting, improving decision-making for portfolio managers and increasing productivity by 30%.",
      image: "/projects/wealth.jpg",
      tags: ["Product", "Analytics", "SQL", "Dashboards", "Quantitative"],
      category: "Enterprise",
      featured: false,
      liveDemoLink: "", // Internal tool
      sourceCodeLink: "",
      highlights: [
        "$600B+ portfolios managed",
        "10+ strategies designed",
        "30% productivity increase",
        "40% faster data processing",
      ],
    },
  ],
};

// Experience Data
export const experienceData = {
  title: "Professional Experience",
  subtitle: "My career journey",
  experiences: [
    {
      id: 1,
      role: "Product Manager Intern",
      company: "McKinsey & Company",
      location: "Platform McKinsey",
      duration: "July 2025 - Dec 2025",
      description: "Led product initiatives for Platform McKinsey, a product suite with 1000+ offerings supporting 30,000+ consultants globally.",
      achievements: [
        "Increased knowledge discovery efficiency by 15% through GenAI-powered search",
        "Reduced support tickets by 20% with improved search platform",
        "Boosted platform adoption by 25% through data-driven UX improvements",
        "Defined 20+ key metrics in Heap Analytics for strategic insights",
      ],
    },
    {
      id: 2,
      role: "Product Manager",
      company: "Goldman Sachs",
      location: "Marcus (Consumer Banking)",
      duration: "Jan 2023 - Aug 2024",
      description: "Led product strategy for Marcus, Goldman's consumer banking platform serving 14M+ users with $100B+ in deposits.",
      achievements: [
        "Drove $200M+ quarterly revenue uplift with AI-powered financial insights",
        "Increased digital engagement by 35% through personalization",
        "Boosted user-initiated transactions by 15% with recommendation algorithms",
        "Partnered with 20+ member cross-functional team in Agile environment",
      ],
    },
    {
      id: 3,
      role: "Technical Product Manager",
      company: "Goldman Sachs",
      location: "Compliance Surveillance",
      duration: "Jan 2022 - Dec 2022",
      description: "Built ML-powered surveillance platform for employee compliance used by 3,000+ compliance officers globally.",
      achievements: [
        "Cut case-resolution time by 50% with ML-based models",
        "Reduced FINRA fines by 60% through improved detection",
        "Lowered false positives by 70% using XGBoost risk scoring",
        "Led 100+ user interviews shaping two-year product roadmap",
      ],
    },
    {
      id: 4,
      role: "Quantitative Strategist",
      company: "Goldman Sachs",
      location: "Wealth Management",
      duration: "Aug 2020 - Dec 2021",
      description: "Designed investment strategies and analytics solutions for $600B+ in HNI client portfolios.",
      achievements: [
        "Designed 10+ investment strategies for $600B in portfolios",
        "Delivered 3 interactive dashboards and 10+ automated reports",
        "Increased reporting productivity by 30% through automation",
        "Improved data processing speed by 40% with optimized SQL queries",
      ],
    },
  ],
};

// Education Data
export const educationData = {
  title: "Education",
  subtitle: "My academic background",
  education: [
    {
      id: 1,
      degree: "Master of Science in Engineering Management",
      institution: "Northeastern University",
      duration: "Sep 2024 - Apr 2026",
      description: "Focused on Applied Generative AI and Digital Product Design and Management.",
      gpa: "4.0/4.0",
    },
    {
      id: 2,
      degree: "Bachelor of Technology in Mathematics and Computer Science",
      institution: "Indian Institute of Technology Guwahati",
      duration: "Jul 2016 - Aug 2020",
      description: "Coursework included Data Structures and Algorithms, Networks and Databases, and Quantitative Finance.",
      gpa: "3.9/4.0",
    },
  ],
  certifications: [
    {
      id: 1,
      name: "Graduate Teaching Assistant - Economic Decision Making",
      issuer: "Northeastern University",
      date: "Jan 2025 - Apr 2025",
    },
  ],
};

// Contact Section Data
export const contactData = {
  title: "Get In Touch",
  subtitle: "Let's work together",
  description: "I'm always interested in hearing about new product opportunities and collaboration. Whether you have a question or just want to connect, feel free to reach out!",
  formFields: [
    { name: "name", label: "Your Name", type: "text", placeholder: "John Doe", required: true },
    { name: "email", label: "Your Email", type: "email", placeholder: "john@example.com", required: true },
    { name: "subject", label: "Subject", type: "text", placeholder: "Product Discussion", required: true },
    { name: "message", label: "Message", type: "textarea", placeholder: "Tell me about your project or opportunity...", required: true, rows: 5 },
  ],
  ctaText: "Send Message",
};

// Photo Gallery Data
export const galleryData = {
  title: "Photo Gallery",
  subtitle: "Moments from my journey",
  photos: [
    {
      id: 1,
      url: "/gallery/photo1.jpg", // Place your photos in public/gallery folder
      thumbnail: "/gallery/thumb1.jpg",
      caption: "Speaking at Product Management Conference 2024",
      category: "Events",
    },
    {
      id: 2,
      url: "/gallery/photo2.jpg",
      thumbnail: "/gallery/thumb2.jpg",
      caption: "Team celebration after Marcus launch",
      category: "Team",
    },
    {
      id: 3,
      url: "/gallery/photo3.jpg",
      thumbnail: "/gallery/thumb3.jpg",
      caption: "Working on Platform McKinsey at office",
      category: "Work",
    },
    {
      id: 4,
      url: "/gallery/photo4.jpg",
      thumbnail: "/gallery/thumb4.jpg",
      caption: "Hackathon winner - DiaBeat project",
      category: "Achievement",
    },
    {
      id: 5,
      url: "/gallery/photo5.jpg",
      thumbnail: "/gallery/thumb5.jpg",
      caption: "Teaching Assistant session at Northeastern",
      category: "Community",
    },
    {
      id: 6,
      url: "/gallery/photo6.jpg",
      thumbnail: "/gallery/thumb6.jpg",
      caption: "Goldman Sachs office workspace",
      category: "Work",
    },
    {
      id: 7,
      url: "/gallery/photo7.jpg",
      thumbnail: "/gallery/thumb7.jpg",
      caption: "Tech meetup presentation on AI products",
      category: "Events",
    },
    {
      id: 8,
      url: "/gallery/photo8.jpg",
      thumbnail: "/gallery/thumb8.jpg",
      caption: "IIT Guwahati graduation day",
      category: "Achievement",
    },
  ],
};

// HelpHive Project Data
export const helpHiveData = {
  // Hero Section
  hero: {
    title: "HelpHive",
    tagline: "Connecting Askers and Taskers for all your needs",
    summary: "A community-driven marketplace that connects people who need help with trusted local handymen for quick, affordable home services.",
    bannerImage: "/projects/helphive-banner.jpg",
    role: "Product Manager",
    timeline: "Sep 2024 - Dec 2024",
    team: "Solo Project (PM, UX Research, Strategy)",
  },

  // Project Overview
  overview: {
    description: "HelpHive addresses the gap in affordable, reliable handyman services by creating a trust-based community marketplace. Unlike traditional platforms, HelpHive focuses on building local relationships and ensuring quality through comprehensive vetting and reputation systems.",
    targetUsers: ["Busy professionals", "Students", "Elderly residents", "Small business owners"],
    uniqueValue: "Community-driven trust system with transparent pricing and real-time communication",
  },

  // Problem Statement
  problem: {
    title: "The Problem",
    description: "25+ user interviews revealed key pain points in existing handyman services:",
    painPoints: [
      "High costs and hidden fees on platforms like TaskRabbit",
      "Lack of trust and transparency with service providers",
      "Limited availability for small, quick tasks",
      "No community accountability or local connections",
      "Complex booking processes and poor communication"
    ],
    existingSolutions: "TaskRabbit, Thumbtack, Angie's List - all focused on large tasks with high commission fees",
  },

  // Solution & Features
  solution: {
    title: "HelpHive Solution",
    description: "A community-first platform that reimagines how people connect for home services",
    coreFeatures: [
      {
        name: "Asker/Tasker Ecosystem",
        description: "Simple role-based system where anyone can ask for help or offer services",
        icon: "👥"
      },
      {
        name: "Trust Badges & Verification",
        description: "Multi-layer verification including ID, background checks, and community references",
        icon: "🛡️"
      },
      {
        name: "Real-time Chat",
        description: "Instant messaging with photo sharing and task coordination",
        icon: "💬"
      },
      {
        name: "Transparent Pricing",
        description: "Upfront pricing with no hidden fees or high commissions",
        icon: "💰"
      },
      {
        name: "Community Ratings",
        description: "Detailed review system with photos and community feedback",
        icon: "⭐"
      }
    ],
    serviceCategories: [
      "Home Cleaning",
      "Furniture Assembly",
      "Moving Help",
      "Handyman Work",
      "Grocery Shopping",
      "Pet Care",
      "Yard Work",
      "Tech Support"
    ]
  },

  // PM Process
  process: {
    title: "Product Management Process",
    userResearch: {
      title: "User Research & Discovery",
      methods: [
        "25+ in-depth user interviews (students, professionals, retirees)",
        "Survey of 100+ potential users across demographics",
        "Competitive analysis of 8 existing platforms",
        "Journey mapping for both Askers and Taskers"
      ],
      keyInsights: [
        "Users value trust over price (65% willing to pay 15% more for verified providers)",
        "Quick tasks (<2 hours) are underserved by existing platforms",
        "Local community connection is a key differentiator",
        "Mobile-first experience is essential (78% would use mobile app)"
      ]
    },
    productDecisions: [
      {
        decision: "Community-first onboarding",
        rationale: "Build trust through local connections and referrals rather than algorithmic matching"
      },
      {
        decision: "Flat fee model vs. commission",
        rationale: "Transparent pricing increases user satisfaction and reduces disputes by 40%"
      },
      {
        decision: "Two-sided verification system",
        rationale: "Both Askers and Taskers need verification to ensure platform quality"
      }
    ],
    mvpDefinition: [
      "User registration and profile creation",
      "Task posting and browsing",
      "Basic messaging system",
      "Simple payment integration",
      "Review and rating system"
    ]
  },

  // Impact & Metrics
  impact: {
    title: "Impact & Validation",
    metrics: [
      { value: "25+", label: "User Interviews" },
      { value: "89%", label: "Concept Validation" },
      { value: "67%", label: "Intent to Use" },
      { value: "4.2/5", label: "Prototype Rating" }
    ],
    testimonials: [
      {
        quote: "This would solve my biggest problem - finding reliable help for small tasks without breaking the bank.",
        author: "Sarah M., Graduate Student"
      },
      {
        quote: "I love the community aspect. It feels safer than hiring strangers from other apps.",
        author: "Robert K., Homeowner"
      },
      {
        quote: "As someone who does handyman work, I'd prefer this over TaskRabbit's high fees.",
        author: "Mike D., Handyman"
      }
    ],
    achievements: [
      "Validated product-market fit through user testing",
      "Developed comprehensive PRD with 50+ user stories",
      "Created high-fidelity Figma prototypes with 15+ screens",
      "Secured interest from 3 potential pilot communities",
      "Presented to NEU Entrepreneurship Panel with positive feedback"
    ]
  },

  // Challenges & Learnings
  challenges: [
    {
      challenge: "Chicken-and-egg problem for two-sided marketplace",
      solution: "Designed community-first launch strategy targeting high-density student areas first",
      learning: "Successful marketplaces need concentrated user density before expanding geographically"
    },
    {
      challenge: "Trust and safety concerns",
      solution: "Implemented multi-layer verification and community-based reputation system",
      learning: "User trust is built through transparency and community accountability, not just technology"
    },
    {
      challenge: "Balancing simplicity with feature richness",
      solution: "Prioritized core user journey in MVP while planning advanced features for v2",
      learning: "Product-market fit comes from solving one problem exceptionally well"
    }
  ],

  // Future Roadmap
  futureFeatures: [
    "AI-powered task matching and pricing suggestions",
    "Insurance and guarantee programs",
    "Subscription model for frequent users",
    "Integration with home management platforms",
    "Corporate partnerships for employee benefits"
  ],

  // Technical Details
  technical: {
    stack: "React Native, Node.js, PostgreSQL, Stripe API",
    tools: "Figma, Miro, Notion, Google Analytics",
    timeline: "16-week development cycle with 2-week sprints",
    prototypeUrl: "https://aashutoshagrawal.github.io/help-hive/"
  }
};

// Footer Data
export const footerData = {
  copyright: `© ${new Date().getFullYear()} ${personalInfo.name}. All rights reserved.`,
  quickLinks: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
    { label: "Sitemap", href: "/sitemap" },
  ],
};