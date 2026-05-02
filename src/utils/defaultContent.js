export const defaultHomepageContent = {
  images: {
    header: {
      logo: { src: "/assets/riclab-logo.jpeg", alt: "RICLAB logo" },
      favicon: { src: "/assets/riclab-logo.jpeg", alt: "RICLAB favicon" }
    },
    hero: {
      main: { src: "", alt: "Students building a robot" },
      background: {
        src: "/uploads/1777146303161-chatgpt-image-apr-26,-2026,-01_04_55-am.png",
        alt: "RICLAB students building a robot"
      },
      qr: { src: "/assets/riclab-qr.jpeg", alt: "RICLAB WhatsApp QR code" },
      whatsappIcon: { src: "", alt: "WhatsApp" }
    },
    serve: {
      courses: { src: "", alt: "Courses icon" },
      schools: { src: "", alt: "Schools icon" },
      college: { src: "", alt: "College icon" },
      shop: { src: "", alt: "Shop icon" },
      rd: { src: "", alt: "R&D Automation icon" }
    },
    curriculum: {
      foundation: { src: "", alt: "Foundation icon" },
      explorer: { src: "", alt: "Explorer icon" },
      innovator: { src: "", alt: "Innovator icon" },
      expert: { src: "", alt: "Expert icon" }
    },
    skills: {
      robotics: { src: "", alt: "Robotics icon" },
      ai: { src: "", alt: "AI icon" },
      coding: { src: "", alt: "Coding icon" },
      iot: { src: "", alt: "IoT icon" },
      app: { src: "", alt: "App Development icon" },
      web: { src: "", alt: "Web Development icon" },
      sensors: { src: "", alt: "Sensors icon" },
      design3d: { src: "", alt: "3D Design icon" }
    },
    builds: {
      aiRobot: { src: "/assets/build-ai-robot.svg", alt: "AI Robot with Face Recognition" },
      robotCar: { src: "/assets/build-robot-car.svg", alt: "Voice Controlled Robot Car" },
      smartApp: { src: "/assets/build-smart-app.svg", alt: "Smart App Development" },
      webDevelopment: { src: "/assets/build-web-dev.svg", alt: "Web Development" },
      smartHome: { src: "/assets/build-smart-home.svg", alt: "Smart Home Automation" }
    },
    shop: {
      basicElectronics: { src: "/assets/shop-basic-electronics-kit.svg", alt: "Basic Electronics Learning Kit" },
      starterRobotics: { src: "/assets/shop-starter-robotics-kit.svg", alt: "Starter Robotics Kit" },
      advanceRobotics: { src: "/assets/shop-advance-robotics-kit.svg", alt: "Advance Robotics Kit" },
      expertRobotics: { src: "/assets/shop-expert-robotics-kit.svg", alt: "Expert Robotics Kit" },
      arduinoUno: { src: "/assets/shop-arduino-uno.svg", alt: "Arduino Uno" },
      esp32: { src: "/assets/shop-esp32.svg", alt: "ESP32" }
    },
    solutions: {
      school: { src: "/assets/school-solutions-lab.png", alt: "School robotics lab setup" },
      rd: { src: "/assets/rd-automation-robot.png", alt: "R&D automation robot arm" }
    },
    testimonials: {
      profileFallback: { src: "", alt: "Student testimonial profile" }
    },
    finalCta: {
      robot: { src: "/assets/footer-robot.png", alt: "RICLAB robot mascot" },
      background: { src: "", alt: "RICLAB final CTA background" }
    },
    footer: {
      logo: { src: "/assets/riclab-logo.jpeg", alt: "RICLAB footer logo" }
    }
  },
  navigation: {
    logoText: "RICLAB",
    logoImage: "/assets/riclab-logo.jpeg",
    contact: {
      phone: "+91 7838332305",
      email: "riclab.india@gmail.com"
    },
    menu: ["Home", "Courses", "Schools", "College", "Shop", "R&D", "Contact"],
    ctaButtons: ["Login", "Sign Up", "Cart", "Book Demo"]
  },
  hero: {
    heading: "Build Future-Ready Innovators With Practical Robotics",
    subheading: "RICLAB Robotics & Innovation Center",
    description:
      "Hands-on programs, school partnerships, product kits, and prototype development tailored for students, educators, and industry teams.",
    buttonText: "Book a Free Demo",
    backgroundImage: "/uploads/1777146303161-chatgpt-image-apr-26,-2026,-01_04_55-am.png",
    image: "",
    qrImage: "/assets/riclab-qr.jpeg",
    whatsappLink: "https://wa.me/919999999999",
    stats: [
      { label: "Learners Trained", value: "5,000+" },
      { label: "School Labs", value: "120+" },
      { label: "Projects Built", value: "850+" }
    ]
  },
  sectionCopy: {
    serveEyebrow: "What We Serve",
    serveTitle: "A multi-channel robotics business platform",
    serveDescription:
      "Each service area is editable from the admin dashboard so the platform can grow without touching source code.",
    journeyEyebrow: "Journey",
    journeyTitle: "Curriculum that grows with every learner",
    skillsEyebrow: "Skills",
    skillsTitle: "Only 8 essential skills",
    buildsEyebrow: "Student Builds",
    buildsTitle: "What students build",
    shopEyebrow: "Shop",
    shopTitle: "Preview the product catalog",
    galleryEyebrow: "Gallery",
    galleryTitle: "Snapshots from labs and project builds",
    reviewsEyebrow: "Reviews",
    reviewsTitle: "What families and partners say",
    finalEyebrow: "Book Demo"
  },
  whatWeServe: [
    {
      title: "Courses",
      description: "Modular robotics and coding pathways for school students and hobbyists."
    },
    {
      title: "Schools",
      description: "Innovation lab setup, teacher training, and annual engagement models."
    },
    {
      title: "College",
      description: "Applied embedded systems, AI, and prototype acceleration programs."
    },
    {
      title: "Shop",
      description: "Curated kits, boards, sensors, and project tools for fast experimentation."
    },
    {
      title: "R&D",
      description: "Automation, prototype builds, and proof-of-concept engineering support."
    }
  ],
  curriculum: [
    { title: "Foundation", description: "Electronics basics, safe tools, circuit thinking." },
    { title: "Explorer", description: "Sensors, motors, logical control, beginner coding." },
    { title: "Innovator", description: "IoT systems, app control, automation workflows." },
    { title: "Expert", description: "AI projects, advanced robotics, portfolio-ready builds." }
  ],
  skills: [
    "Robotics",
    "AI",
    "Coding",
    "IoT",
    "App Dev",
    "Web Dev",
    "Sensors",
    "3D Design"
  ],
  studentBuilds: ["AI Robot", "Voice Robot", "App Development", "Web Development", "Smart Home"],
  schoolSection: {
    title: "Future-Ready Labs For Schools",
    points: ["Lab setup", "Teacher training", "Curriculum alignment"],
    ctaText: "Book School Demo"
  },
  rdSection: {
    title: "R&D and Industrial Innovation Support",
    points: ["Automation", "Prototype", "Rapid concept validation"],
    ctaText: "Start an R&D Conversation"
  },
  reviewSettings: {
    googleReviewUrl: "",
    googlePlaceId: "",
    googleEmbedUrl: ""
  },
  finalCta: {
    heading: "Launch your next robotics journey with RICLAB",
    description: "Talk to our team for courses, lab partnerships, kits, or innovation projects.",
    buttonText: "Speak to RICLAB"
  },
  footer: {
    address: "RICLAB Innovation Campus, Chennai, India",
    email: "hello@riclab.com",
    phone: "+91 99999 99999",
    copyright: "RICLAB Robotics & Innovation Center"
  },
  futureFeatures: [
    "Payment Gateway (Razorpay)",
    "Student Dashboard",
    "Course Booking Calendar",
    "Order Tracking",
    "Certificate Download",
    "Blog System",
    "CRM Integration",
    "Email/SMS/WhatsApp Notifications"
  ]
};

export const defaultSecondaryContent = {
  "courses-page": {
    title: "Industry-aligned robotics courses",
    subtitle: "From beginner kits to expert AI systems",
    description:
      "Configure, promote, and refresh courses from the admin panel without editing code.",
    ctaText: "Send Inquiry",
    highlights: [
      "Beginner to expert progression",
      "Project-first learning model",
      "School and hobby learner batches",
      "Portfolio-ready capstone outcomes"
    ]
  },
  "schools-page": {
    title: "School robotics labs and teacher enablement",
    subtitle: "Setup, training, and execution support",
    description: "Manage school offering details and lead messaging directly from the dashboard.",
    ctaText: "Book School Demo",
    highlights: [
      "Lab setup planning",
      "Teacher training",
      "Annual curriculum support",
      "Student competition preparation"
    ]
  },
  "college-page": {
    title: "College innovation and advanced prototyping",
    subtitle: "Applied embedded systems, AI, and maker workflows",
    description: "Use this page to position hackathon, lab, or department programs.",
    ctaText: "Request Program Details",
    highlights: [
      "Embedded systems workshops",
      "Final-year project acceleration",
      "Startup prototype support",
      "Hands-on technical bootcamps"
    ]
  },
  "rd-page": {
    title: "R&D support for automation and prototypes",
    subtitle: "From concept validation to prototype execution",
    description: "Present industrial solutions and capture qualified innovation leads here.",
    ctaText: "Start an R&D Conversation",
    highlights: [
      "Automation workflows",
      "Custom prototype builds",
      "Rapid validation sprints",
      "Electronics and IoT integration"
    ]
  },
  "contact-page": {
    title: "Talk to RICLAB",
    subtitle: "Sales, support, partnerships, and general inquiries",
    description: "This content block can be tailored from the dashboard anytime.",
    ctaText: "Send Message",
    highlights: [
      "Course and demo inquiries",
      "Shop support",
      "Partnership conversations",
      "Custom innovation requests"
    ]
  }
};

export const defaultContentMap = {
  homepage: defaultHomepageContent,
  ...defaultSecondaryContent
};
