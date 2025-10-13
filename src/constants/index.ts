// Personal Information
export const personalInfo = {
  name: "Yash Patel",
  title: "Full Stack Developer",
  tagline: "Building Digital Experiences with Modern Technologies",
  email: "yash@example.com",
  phone: "+1 (555) 123-4567",
  location: "San Francisco, CA",
  bio: "Passionate full-stack developer with expertise in React, Node.js, and cloud technologies. I love creating elegant solutions to complex problems and building applications that make a difference.",
  resumeUrl: "/Yash_Patel_Resume.pdf", // Place your resume in public folder
  resumeFileName: "Yash_Patel_Resume.pdf",
  avatarUrl: "/avatar.jpg",
};

// Social Media Links
export const socialLinks = {
  github: "https://github.com/yashpatel",
  linkedin: "https://linkedin.com/in/yashpatel",
  twitter: "https://twitter.com/yashpatel",
  instagram: "https://instagram.com/yashpatel",
  dribbble: "https://dribbble.com/yashpatel",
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
  roles: ["Full Stack Developer", "UI/UX Enthusiast", "Problem Solver", "Tech Innovation Driver"],
  headline: "Crafting Digital Solutions That Make an Impact",
  subheadline: "I specialize in building exceptional digital experiences that combine beautiful design with powerful functionality.",
  ctaButtons: [
    { text: "View My Work", href: "#projects", primary: true },
    { text: "Get In Touch", href: "#contact", primary: false },
  ],
};

// About Section Data
export const aboutData = {
  title: "About Me",
  subtitle: "Get to know me better",
  description: `I'm a passionate full-stack developer with ${new Date().getFullYear() - 2019} years of experience building web applications. 
  I love working with modern technologies and creating solutions that are not only functional but also aesthetically pleasing.
  
  When I'm not coding, you can find me exploring new technologies, contributing to open-source projects, or sharing my knowledge through technical blog posts.`,
  
  highlights: [
    { number: "50+", label: "Projects Completed" },
    { number: "30+", label: "Happy Clients" },
    { number: "5+", label: "Years Experience" },
    { number: "10+", label: "Technologies" },
  ],
  
  interests: [
    "Web Development",
    "Mobile Apps",
    "UI/UX Design",
    "Cloud Computing",
    "Machine Learning",
    "Open Source",
  ],
};

// Skills Data
export const skillsData = {
  title: "Tech Stack",
  subtitle: "Technologies I work with",
  categories: [
    {
      name: "Frontend",
      skills: [
        { name: "React", level: 95, icon: "⚛️" },
        { name: "TypeScript", level: 90, icon: "📘" },
        { name: "Next.js", level: 85, icon: "▲" },
        { name: "Tailwind CSS", level: 92, icon: "🎨" },
        { name: "Vue.js", level: 75, icon: "💚" },
        { name: "Redux", level: 88, icon: "🔄" },
      ],
    },
    {
      name: "Backend",
      skills: [
        { name: "Node.js", level: 90, icon: "🟢" },
        { name: "Express.js", level: 88, icon: "⚡" },
        { name: "Python", level: 85, icon: "🐍" },
        { name: "PostgreSQL", level: 82, icon: "🐘" },
        { name: "MongoDB", level: 86, icon: "🍃" },
        { name: "GraphQL", level: 78, icon: "◈" },
      ],
    },
    {
      name: "Tools & Others",
      skills: [
        { name: "Git", level: 92, icon: "📦" },
        { name: "Docker", level: 80, icon: "🐳" },
        { name: "AWS", level: 75, icon: "☁️" },
        { name: "Figma", level: 70, icon: "🎨" },
        { name: "Jest", level: 85, icon: "🃏" },
        { name: "CI/CD", level: 82, icon: "🔄" },
      ],
    },
  ],
};

// Projects Data
export const projectsData = {
  title: "Featured Projects",
  subtitle: "Some of my recent work",
  projects: [
    {
      id: 1,
      title: "E-Commerce Platform",
      description: "A full-featured e-commerce platform built with React and Node.js. Features include product catalog, shopping cart, secure checkout, and admin dashboard.",
      longDescription: "This comprehensive e-commerce solution handles everything from product browsing to order fulfillment. Built with scalability in mind, it supports thousands of concurrent users.",
      image: "/projects/ecommerce.jpg",
      tags: ["React", "Node.js", "MongoDB", "Stripe", "Redux"],
      category: "Web App",
      featured: true,
      liveDemoLink: "https://demo-ecommerce.com",
      sourceCodeLink: "https://github.com/yashpatel/ecommerce-platform",
      highlights: [
        "Real-time inventory management",
        "Secure payment processing",
        "Mobile-responsive design",
        "Admin analytics dashboard",
      ],
    },
    {
      id: 2,
      title: "Task Management System",
      description: "A collaborative task management application with real-time updates, drag-and-drop functionality, and team collaboration features.",
      longDescription: "Streamline your workflow with this intuitive task management system. Features Kanban boards, Gantt charts, and real-time collaboration.",
      image: "/projects/taskmanager.jpg",
      tags: ["React", "TypeScript", "Socket.io", "PostgreSQL", "Docker"],
      category: "Productivity",
      featured: true,
      liveDemoLink: "https://demo-taskmanager.com",
      sourceCodeLink: "https://github.com/yashpatel/task-manager",
      highlights: [
        "Real-time collaboration",
        "Drag-and-drop interface",
        "Advanced filtering and search",
        "Time tracking integration",
      ],
    },
    {
      id: 3,
      title: "Social Media Dashboard",
      description: "Analytics dashboard for social media management with data visualization, scheduling, and performance tracking across multiple platforms.",
      longDescription: "Manage all your social media accounts from one place. Schedule posts, track engagement, and analyze performance with beautiful visualizations.",
      image: "/projects/socialdash.jpg",
      tags: ["Vue.js", "D3.js", "Python", "FastAPI", "Redis"],
      category: "Analytics",
      featured: false,
      liveDemoLink: "https://demo-socialdash.com",
      sourceCodeLink: "https://github.com/yashpatel/social-dashboard",
      highlights: [
        "Multi-platform support",
        "Advanced analytics",
        "Post scheduling",
        "Competitor analysis",
      ],
    },
    {
      id: 4,
      title: "AI Content Generator",
      description: "An AI-powered content generation tool that creates blog posts, social media content, and marketing copy using advanced language models.",
      longDescription: "Leverage the power of AI to generate high-quality content in seconds. Perfect for marketers, bloggers, and content creators.",
      image: "/projects/aigenerator.jpg",
      tags: ["Next.js", "OpenAI", "Prisma", "PostgreSQL", "Tailwind"],
      category: "AI/ML",
      featured: true,
      liveDemoLink: "https://demo-aicontent.com",
      sourceCodeLink: "https://github.com/yashpatel/ai-content",
      highlights: [
        "Multiple content types",
        "SEO optimization",
        "Tone customization",
        "Plagiarism checking",
      ],
    },
    {
      id: 5,
      title: "Real Estate Platform",
      description: "A modern real estate platform with virtual tours, advanced search filters, and mortgage calculator integration.",
      longDescription: "Find your dream home with our comprehensive real estate platform. Features 3D virtual tours, neighborhood insights, and financing tools.",
      image: "/projects/realestate.jpg",
      tags: ["React", "Three.js", "Node.js", "MongoDB", "Mapbox"],
      category: "Web App",
      featured: false,
      liveDemoLink: "https://demo-realestate.com",
      sourceCodeLink: "https://github.com/yashpatel/real-estate",
      highlights: [
        "3D virtual tours",
        "Interactive maps",
        "Mortgage calculator",
        "Agent matching",
      ],
    },
    {
      id: 6,
      title: "Fitness Tracking App",
      description: "Mobile-first fitness tracking application with workout plans, progress tracking, and social features for fitness enthusiasts.",
      longDescription: "Track your fitness journey with personalized workout plans, nutrition tracking, and community challenges.",
      image: "/projects/fitness.jpg",
      tags: ["React Native", "Firebase", "Redux", "Chart.js", "Expo"],
      category: "Mobile App",
      featured: false,
      liveDemoLink: "https://demo-fitness.com",
      sourceCodeLink: "https://github.com/yashpatel/fitness-tracker",
      highlights: [
        "Custom workout plans",
        "Progress tracking",
        "Social challenges",
        "Nutrition logging",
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
      role: "Senior Full Stack Developer",
      company: "Tech Innovations Inc.",
      location: "San Francisco, CA",
      duration: "2022 - Present",
      description: "Leading development of enterprise web applications using React and Node.js. Mentoring junior developers and implementing best practices.",
      achievements: [
        "Led a team of 5 developers to deliver 3 major projects",
        "Improved application performance by 40%",
        "Implemented CI/CD pipeline reducing deployment time by 60%",
      ],
    },
    {
      id: 2,
      role: "Full Stack Developer",
      company: "Digital Solutions Ltd.",
      location: "Remote",
      duration: "2020 - 2022",
      description: "Developed and maintained multiple client projects using modern web technologies. Collaborated with design team to implement pixel-perfect UIs.",
      achievements: [
        "Built 10+ production-ready applications",
        "Reduced bug reports by 35% through comprehensive testing",
        "Introduced component library saving 20% development time",
      ],
    },
    {
      id: 3,
      role: "Junior Web Developer",
      company: "StartUp Hub",
      location: "New York, NY",
      duration: "2019 - 2020",
      description: "Started my professional journey building responsive websites and learning modern development practices.",
      achievements: [
        "Developed responsive websites for 15+ clients",
        "Learned and implemented React in production",
        "Contributed to open-source projects",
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
      degree: "Bachelor of Science in Computer Science",
      institution: "University of California, Berkeley",
      duration: "2015 - 2019",
      description: "Focused on software engineering, algorithms, and web technologies.",
      gpa: "3.8/4.0",
    },
  ],
  certifications: [
    {
      id: 1,
      name: "AWS Certified Solutions Architect",
      issuer: "Amazon Web Services",
      date: "2023",
    },
    {
      id: 2,
      name: "Google Cloud Professional Developer",
      issuer: "Google Cloud",
      date: "2022",
    },
  ],
};

// Contact Section Data
export const contactData = {
  title: "Get In Touch",
  subtitle: "Let's work together",
  description: "I'm always interested in hearing about new projects and opportunities. Whether you have a question or just want to say hi, feel free to reach out!",
  formFields: [
    { name: "name", label: "Your Name", type: "text", placeholder: "John Doe", required: true },
    { name: "email", label: "Your Email", type: "email", placeholder: "john@example.com", required: true },
    { name: "subject", label: "Subject", type: "text", placeholder: "Project Discussion", required: true },
    { name: "message", label: "Message", type: "textarea", placeholder: "Tell me about your project...", required: true, rows: 5 },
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
      caption: "Speaking at Tech Conference 2024",
      category: "Events",
    },
    {
      id: 2,
      url: "/gallery/photo2.jpg",
      thumbnail: "/gallery/thumb2.jpg",
      caption: "Team celebration after successful project launch",
      category: "Team",
    },
    {
      id: 3,
      url: "/gallery/photo3.jpg",
      thumbnail: "/gallery/thumb3.jpg",
      caption: "Working on my latest project",
      category: "Work",
    },
    {
      id: 4,
      url: "/gallery/photo4.jpg",
      thumbnail: "/gallery/thumb4.jpg",
      caption: "Hackathon winner moment",
      category: "Achievement",
    },
    {
      id: 5,
      url: "/gallery/photo5.jpg",
      thumbnail: "/gallery/thumb5.jpg",
      caption: "Mentoring session with students",
      category: "Community",
    },
    {
      id: 6,
      url: "/gallery/photo6.jpg",
      thumbnail: "/gallery/thumb6.jpg",
      caption: "Office workspace setup",
      category: "Work",
    },
    {
      id: 7,
      url: "/gallery/photo7.jpg",
      thumbnail: "/gallery/thumb7.jpg",
      caption: "Tech meetup presentation",
      category: "Events",
    },
    {
      id: 8,
      url: "/gallery/photo8.jpg",
      thumbnail: "/gallery/thumb8.jpg",
      caption: "Coding bootcamp graduation",
      category: "Achievement",
    },
  ],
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
