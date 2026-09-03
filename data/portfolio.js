/**
 * Rakshitha L U - Portfolio Data Repository
 * Authoritative content source for personal portfolio website
 */

const PORTFOLIO_DATA = {
  personal: {
    name: "Rakshitha L U",
    title: "Frontend Developer • UI/UX Designer • AI & ML Enthusiast",
    subtitles: [
      "Frontend Developer",
      "UI/UX Designer",
      "AI & ML Enthusiast",
      "Database Engineer",
      "2× International Hackathon Winner"
    ],
    location: "Bengaluru, Karnataka, India",
    email: "rakshithalu05@gmail.com",
    github: "https://github.com/Rakshitha-LU",
    linkedin: "https://linkedin.com/in/rakshitha-lu",
    summary: `Driven Frontend Developer and UI/UX Designer with expertise in building responsive, highly accessible, and performance-optimized web applications. Specialized in modern HTML5, CSS3, JavaScript ES6+, Bootstrap, and database engineering (SQL), with a passionate focus on Machine Learning integration and rapid hackathon prototyping. Proven track record as Co-Leader of Team Technovative and 2× International Hackathon Winner, having built impactful smart city, healthcare, and climate sustainability solutions.`
  },
  
  skills: [
    {
      category: "Frontend",
      icon: "code-slash",
      items: ["HTML5", "CSS3", "JavaScript ES6+", "Bootstrap", "React", "Vite"]
    },
    {
      category: "Design",
      icon: "palette",
      items: ["Figma", "Canva", "UI/UX Design", "Responsive Design"]
    },
    {
      category: "Databases",
      icon: "database",
      items: ["SQL", "SQLite", "MySQL", "PostgreSQL"]
    },
    {
      category: "Machine Learning",
      icon: "cpu",
      items: ["Python", "TensorFlow", "Scikit-learn", "NumPy", "Pandas"]
    },
    {
      category: "Tools",
      icon: "tools",
      items: ["Git", "GitHub", "Netlify", "Vercel"]
    },
    {
      category: "Integrations",
      icon: "diagram-3",
      items: ["LLM APIs", "OpenAI", "Gemini", "RESTful API", "FastAPI"]
    }
  ],

  experience: [
    {
      role: "Campus Ambassador",
      organization: "Unstop",
      period: "August 2025 – Present",
      location: "Bengaluru, Karnataka, India",
      type: "Ambassadorship",
      highlights: [
        "Promoting campus-wide participation in national & international coding hackathons and technical competitions.",
        "Facilitating developer workshops and peer engagement events to cultivate technical problem-solving skills.",
        "Representing Unstop student developer initiatives across collegiate technical communities in Bengaluru."
      ]
    },
    {
      role: "Co-Leader & Core Member",
      organization: "Team Technovative",
      period: "2024 – Present",
      location: "Remote",
      type: "Leadership & Engineering",
      highlights: [
        "Architecting user-centered UI/UX design strategies and highly accessible frontend web applications.",
        "Directing cross-functional project delivery for competitive hackathons across smart city, healthcare, and climate domains.",
        "Mentoring team members on semantic HTML, accessible component architecture, and modern CSS layout techniques.",
        "Spearheading high-impact prototypes including Hospital Copilot, Smart Traffic Systems, and NASA Climate Dashboards."
      ]
    }
  ],

  education: [
    {
      degree: "B.E. in Computer Science",
      institution: "AMC Engineering College",
      university: "Visvesvaraya Technological University (VTU)",
      period: "August 2024 – July 2028",
      location: "Bengaluru, Karnataka, India",
      details: "Focusing on Core Computer Science, Data Structures, Software Engineering, Database Management Systems, and Artificial Intelligence."
    },
    {
      degree: "CCBP 4.0 Academy - Smart",
      institution: "NxtWave",
      period: "July 2024 – September 2027",
      details: "Specialized Full-Stack & Industrial Software Engineering training focusing on modern web development, databases, and algorithm design."
    },
    {
      degree: "PUC - PCMB",
      institution: "Sri Chaitanya College of Education",
      period: "June 2022 – March 2024",
      details: "Physics, Chemistry, Mathematics, and Biology foundation with high academic standing."
    }
  ],

  projects: [
    {
      id: "hospital-copilot",
      title: "Hospital Copilot - AI Healthcare Platform",
      category: ["Healthcare", "AI/ML", "Frontend"],
      technologies: ["HTML", "CSS", "JavaScript"],
      description: "Comprehensive AI-driven medical platform empowering patients, doctors, and emergency responders with real-time health intelligence and virtual care assistance.",
      features: [
        "AI-powered medical diagnostics & symptom triage",
        "HD Video consultations platform",
        "One-click Emergency SOS broadcast system",
        "Smart vitals monitoring & real-time telemetry",
        "Multilingual AI Nurse & interactive voice support",
        "Appointment booking with specialized medical staff",
        "Dedicated Vitals, Doctor, and Patient Dashboards"
      ],
      github: "https://github.com/Rakshitha-LU/Hospital-Copilot",
      demo: "https://rakshitha-lu.github.io/Hospital-Copilot",
      image: "assets/images/hospital-copilot.svg"
    },
    {
      id: "smart-traffic",
      title: "Smart Traffic Management System",
      category: ["Smart City", "AI/ML", "Dashboard"],
      technologies: ["HTML", "CSS", "JavaScript", "Python"],
      description: "Intelligent urban mobility solution integrating computer vision, traffic flow analytics, incident detection, and automated enforcement mechanisms.",
      features: [
        "Role-based Admin & User operational dashboards",
        "Automated traffic violation fine management",
        "Integrated vehicle insurance marketplace",
        "Granular permission & incident history log",
        "Interactive live traffic congestion heatmaps",
        "Emergency vehicle corridor locator & dispatch",
        "Admin chat, automated alert emails & license scanner",
        "Driver drowsiness AI detection feed"
      ],
      github: "https://github.com/Rakshitha-LU/Smart-Traffic-System",
      demo: "https://rakshitha-lu.github.io/Smart-Traffic-System",
      image: "assets/images/traffic-management.svg"
    },
    {
      id: "hackindia-platform",
      title: "HackIndia - AI-Powered Student Learning Platform",
      category: ["AI/ML", "Frontend", "Dashboard"],
      technologies: ["HTML", "CSS", "JavaScript"],
      description: "Personalized educational ecosystem utilizing predictive analytics to tailor learning paths, track academic growth, and mitigate dropout risk.",
      features: [
        "Modular interactive course structures & resource library",
        "Assignment submission portal & gamified achievements",
        "Comprehensive student learning analytics dashboard",
        "AI Smart Scheduling & predictive academic risk engine",
        "24/7 Context-aware AI Learning Assistant",
        "Automated student skill portfolio generator"
      ],
      github: "https://github.com/Rakshitha-LU/HackIndia-Learning",
      demo: "https://rakshitha-lu.github.io/HackIndia-Learning",
      image: "assets/images/hackindia.svg"
    },
    {
      id: "nasa-climate",
      title: "NASA Climate Dashboard",
      category: ["Dashboard", "Frontend", "UI/UX"],
      technologies: ["HTML", "CSS", "JavaScript"],
      description: "Environmental analytics web dashboard processing satellite metrics to visualize global climate anomalies, urban heat trends, and air quality indices.",
      features: [
        "Real-time air quality index monitoring (AQI)",
        "Urban Heat Island (UHI) spatial temperature analysis",
        "Interactive data visualizations with custom JS charts",
        "Secure user authentication & saved location profiles",
        "Fully responsive & high-contrast environmental dark theme"
      ],
      github: "https://github.com/Rakshitha-LU/NASA-Climate-Dashboard",
      demo: "https://rakshitha-lu.github.io/NASA-Climate-Dashboard",
      image: "assets/images/nasa-climate.svg"
    },
    {
      id: "portfolio-website",
      title: "Professional Accessible Portfolio Website",
      category: ["Frontend", "UI/UX"],
      technologies: ["HTML", "CSS", "JavaScript", "Bootstrap"],
      description: "High-performance, WCAG 2.1 AAA accessible developer portfolio built with pure semantic standards, responsive cards, and dynamic filter controls.",
      features: [
        "Animated hero header with dynamic typing effect",
        "Filterable project gallery with live ARIA announcements",
        "Categorized interactive skills visualizer",
        "Accessible contact form with real-time validation",
        "Light/Dark theme switcher with system sync & storage",
        "Smooth keyboard navigation & focus-visible indicators"
      ],
      github: "https://github.com/Rakshitha-LU/Portfolio-Website",
      demo: "https://rakshitha-lu.github.io/Portfolio-Website",
      image: "assets/images/portfolio-website.svg"
    }
  ],

  achievements: [
    {
      title: "UI/UX Design Category Winner",
      event: "HawkHacks'25",
      issuer: "Harper College, USA",
      year: "2025",
      badge: "Winner",
      description: "Awarded 1st place in UI/UX design for crafting intuitive, WCAG-compliant human-computer interfaces."
    },
    {
      title: "2× International Hackathon Winner",
      event: "Global Tech Hackathons",
      year: "2024 - 2025",
      badge: "Double Champion",
      description: "Recognized internationally for rapid prototyping of impactful software solutions under competitive timelines."
    },
    {
      title: "Code For Change Awards",
      event: "Code For Change 2024",
      year: "2024",
      badge: "Honoree",
      description: "Honored for technical contributions creating technology solutions for social good and sustainability."
    },
    {
      title: "Certificate of Participation",
      event: "Mind Installers Hackathon 3.0",
      year: "2024",
      badge: "Participant",
      description: "Built scalable AI/ML prototypes during intensive multi-day hackathon sprint."
    },
    {
      title: "Certificate of Participation",
      event: "ByteVerse 7.0 Hackathon",
      year: "2024",
      badge: "Participant",
      description: "Engineered web dashboard systems collaborating with multi-disciplinary engineering teams."
    },
    {
      title: "30+ Hackathons Participated",
      event: "National & International Sprints",
      year: "2024 - Present",
      badge: "30+ Sprints",
      description: "Demonstrated extreme versatility, problem-solving agility, and product prototyping velocity."
    }
  ],

  certifications: [
    "NxtWave CCBP 4.0 Academy Developer Certification",
    "Unstop Official Campus Ambassador Credentials",
    "Team Technovative Core Leadership Certification",
    "Team Leadership & Agile Project Management Training"
  ],

  languages: [
    { name: "Kannada", proficiency: "Native / Full Proficiency", level: "Native" },
    { name: "English", proficiency: "Full Professional Proficiency", level: "Professional" },
    { name: "Hindi", proficiency: "Limited Working Proficiency", level: "Working" }
  ]
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = PORTFOLIO_DATA;
}
