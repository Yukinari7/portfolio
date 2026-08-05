import { InfoIcon, Globe, Pencil, Smartphone } from "lucide-react";
import { CgCodeSlash } from "react-icons/cg";
import { FaGithub } from "react-icons/fa6";
import { SiAppwrite, SiExpo, SiNextdotjs, SiNodedotjs, SiOpenai, SiPostgresql, SiReact, SiTailwindcss } from "react-icons/si";

export const cardData = [
    {
        id:1,
        title: "Performance & Responsiveness",
        desc: "Fast, mobile-first websites optimized for speed, accessibility and dependable performance.",
    },
    {
        id:2,
        icon: Pencil,
        title: "Pixel-Perfect Layout Execution",
        desc: "Turning design concepts into clean, precise and visually balanced user interfaces.",
    },
    {
        id:3,
        icon: FaGithub,
        title: "Version Control & Collaboration",
        desc: "Mastering Git workflow, managing branches, resolving complex merge conflicts and conduction constructive pull request reviews.",
    },
    {
        id:4,
        icon: CgCodeSlash,
        title: "API integration",
        desc: "Designing, consuming and securing APIs to fetch, sync and manipulate data seamlessly.",
    },
]

export const frontEndData = [
    {
        id:1,
        name: "HTML5",
        icon: "/icons/html-5.svg",
    },
    {
        id:2,
        name: "CSS",
        icon: "/icons/css-3.svg",
    },
    {
        id:3,
        name: "Typescript",
        icon: "/icons/typescript.svg",
    },
    {
        id:4,
        name: "Tailwind",
        icon: "/icons/tailwind.svg",
    },
    {
        id:5,
        name: "Javascript",
        icon: "/icons/javascript.svg",
    },
    {
        id:6,
        name: "Next.JS",
        icon: "/icons/nextjs.svg",
    },
    {
        id:7,
        name: "React",
        icon: "/icons/react.svg",
    },
]

export const backEndData = [
    {
        id:1,
        name: "MongoDB",
        icon: "/icons/mongodb.svg",
    },
    {
        id:2,
        name: "Node.js",
        icon: "/icons/nodejs.svg",
    },
    {
        id:3,
        name: "Supabase",
        icon: "/icons/supabase.svg",
    },
    {
        id:4,
        name: "Firebase",
        icon: "/icons/firebase.svg",
    },
    {
        id:5,
        name: "Clerk Auth",
        icon: "/icons/clerkauth.svg",
    },
]

export const mobileAppData = [
    {
        id:1,
        name: "Expo",
        icon: "/icons/expo.svg",
    },
    {
        id:2,
        name: "React-Native",
        icon: "/icons/react.svg",
    },
    {
        id:3,
        name: "App-write",
        icon: "/icons/appwrite.svg",
    },
]

export const otherData = [
    {
        id:1,
        name: "Figma",
        icon: "/icons/figma.svg",
    },
    {
        id:2,
        name: "VS code",
        icon: "/icons/vs-code.svg",
    },
    {
        id:3,
        name: "Git",
        icon: "/icons/git.svg",
    },
    {
        id:4,
        name: "Postman",
        icon: "/icons/postman.svg",
    },
    {
        id:5,
        name: "Github",
        icon: "/icons/github.svg",
    },
]

export const project = [
    {
    id: 1,
    slug: "event-planner",
    status:"IN PROGRESS",
    category: "Web app • Event Planner Tool",
    icon: Globe,
    label: "EPT",
    description: "Event planner is a modern full-stack event management platform designed to simplify event organization, booking coordination and attendee management through a seamless digital...",
    tools: [
      {icon: SiNextdotjs, label:"Next.js"},
      {icon: SiReact, label: "React"},
      {icon: SiTailwindcss, label: "Tailwind css"},
      {icon: SiNodedotjs, label: "Node.js"}
    ],
    links: [
        {
            slug: "event-planner",
            icon: InfoIcon
            
        },
    ],
    layout: "desktop",
    image: "/images/doughvy.png",
  },
  {
    id: 2,
    slug: "hollis",
    status:"COMPLETED",
    category: "Webapp • Booking management system",
    icon: Globe,
    label: "Hollis",
    description: "A booking platform designed to simplify reservations and elevate the guest experience. The system enables users to explore available rooms, make secure bookings, manage reservations...",
    tools: [
      {icon: SiNextdotjs, label:"Next.js"},
      {icon: SiReact, label: "React"},
      {icon: SiTailwindcss, label: "Tailwind css"},
      {icon: SiNodedotjs, label: "Node.js"},
      {icon: SiPostgresql, label: "PostgreSQL"},
    ],
    links: [
        {
            slug: "hollis",
            icon: InfoIcon
            
        },
    ],
    layout: "desktop",
    image: "/images/Hollis.webp",
  },
  {
    id: 3,
    slug: "aires-ai-resume-reviewer",
    status:"COMPLETED",
    category: "Website • Ai Resume Reviewer",
    icon: Globe,
    label: "Aires",
    description: "Aires is a modern full-stack web application designed to help job seekers instantly evaluate, score, and optimize their resumes against industry standards and specific job descriptions.",
    tools: [
      {icon: SiNextdotjs, label:"Next.js"},
      {icon: SiReact, label: "React"},
      {icon: SiTailwindcss, label: "Tailwind css"},
      {icon: SiOpenai, label: "Open Ai"}
    ],
    links: [
        {
            slug: "aires-ai-resume-reviewer",
            icon: InfoIcon
            
        },
    ],
    layout: "desktop",
    image: "/images/aires.png",
  },
  {
    id: 4,
    slug: "411",
    status:"IN PROGRESS",
    category: "Webapp • e-commerce",
    icon: Globe,
    label: "411",
    description: "411 is a modern full-stack e-commerce platform built to deliver a fast, scalable and seamless online shopping experience. The application combines a...",
    tools: [
      {icon: SiNextdotjs, label:"Next.js"},
      {icon: SiReact, label: "React"},
      {icon: SiTailwindcss, label: "Tailwind css"},
      {icon: SiNodedotjs, label: "Node.js"}
    ],
    links: [
        {
            slug: "411",
            icon: InfoIcon
            
        },
    ],
    layout: "desktop",
    image: "/images/xenex.png",
  },
  {
    id: 5,
    slug: "zeeks-snack-app",
    status:"IN PROGRESS",
    category: "Mobile App",
    icon: Smartphone,
    label: "Zeeks",
    description: "Zeeks is a mobile snack and fast-food delivery application built around low-friction, impulse buying. Designed for speed and visual appeal, the app allows users to browse foreign snacks...",
    tools: [
      {icon: SiReact, label: "React Native"},
      {icon: SiExpo, label: "Expo"},
      {icon: SiAppwrite, label: "Appwrite"},
      {icon: SiPostgresql, label: "PostgreSQL"}
    ],
    links: [
        {
            slug: "zeeks-snack-app",
            icon: InfoIcon
            
        },
    ],
    layout: "mobile",
    images: ["/images/ZeeksHome.png", "/images/ZeeksSS.png", "/images/ZeeksCS.png"]
  },
]


export const projectPage = [

  {
    slug: "event-planner",
    title: "EPT",
    description: "Streamlining chaotic event workflows into single-pane-of-glass collaborative dashboards.",
    overview: "EPT is a modern full-stack event management platform designed to simplify event organization, booking coordination and attendee management through a seamless digital experience allowing users to create, manage and schedule events efficiently.",
    status: "In development",
    banner: "/images/",
    bannerType: "desktop",
    gallery: [
      {image: "/images/food-1.webp", label: "", type: "desktop",},
      {image: "/images/food-2.webp", label: "", type: "desktop",},
      {image: "/images/food-2.webp", label: "", type: "desktop",}
    ],

    stack: [
      "Next.js",
      "Tailwind CSS",
      "TypeScript",
      "Framer Motion",
      "Prisma ORM",
      "PostgreSQL" 
    ],

    features: [
      "Real time multi-user timeline scheduler",
      "SEO optimization",
      "Data integration",
      "Animated sections",
    ],

    challenge: "High-volume, concurrent client modifications on a shared event timeline generated race conditions. Simultaneous element updates and deletions caused data collisions, forcing browser state mismatches and critical UI crashes.",
    solution: "Re-architected the state layer to utilize an optimistic UI strategy paired with custom conflict-resolution hooks. Client action registers instantly on the viewport while running a n0n-blocking execution payload server-side; conflicting states gracefully trigger a silent, automated data rollback to ensure system stability and 100% data.",
    liveLink: "",
    githubLink: "",
  },

    {   
    slug: "hollis",
    title: "Hollis",
    description: "Automated scheduling and service resource optimization engine built for modern client handling.",
    overview: "Hollis is a booking platform designed to simplify reservations and elevate the guest experience. The system enables users to explore available rooms, make secure bookings, manage reservations and experience a seamless hospitality journey through an intuitive and responsive interface.",
    status: "Completed",
    banner: "/images/Hollis.webp",
    bannerType: "desktop",
    gallery: [
      {image: "/images/hollis-admin-dashboard.webp", label: "Admin dashboard", type: "desktop",},
      {image: "/images/hollis-booking.webp", label: "Booking page", type: "desktop",},
      {image: "/images/hollis-room.webp", label: "Rooms View", type: "desktop",}
    ],
    stack: [
      "Next.js",
      "TailwindCss",
      "Shadcn UI",
      "React",
      "PostgreSQL",
      "PrismaORM",
      "NeonAuth",
      "Upstash Redis",
      "Resend"
    ],
    features: [
      "Dynamic, interactive time-slot engine",
      "Integrated paystack payment workflow",
      "Authentication, Analytics & Automated text/email notification loop",
      "Responsive dashbaord",
      "Role-based auth"
    ],
    challenge: "Concurrent heavy scheduling attempts on identical slots triggered database race conditions, resulting in overlapping double-bookings.",
    solution: "Integrated a distributed locking layer using Upstash Redis. The system safely checks and holds temporarily slot claims on the server-side, forcing conflicting users into a clean front-end state refresh before database entry.",
    liveLink: "https://hollis-app.vercel.app",
    githubLink: "https://github.com/Yukinari7/hollis-booking-system",
  },

  {
    slug: "aires-ai-resume-reviewer",
    title: "Aires",
    description: "Built to help job seekers instantly evaluate, score, and optimize their resumes against industry standards and specific job descriptions.",
    overview: "is a modern full-stack web application designed to help job seekers instantly evaluate, score, and optimize their resumes against industry standards and specific job descriptions. By leveraging PDF text extraction and OpenAI's structured LLM models, ResumeAI transforms static resumes into actionable, data-driven career insights in seconds.",
    status: "Completed",
    banner: "/images/aires.png",
    bannerType: "desktop",
    gallery: [
      {image: "/images/food-1.webp", label: "", type: "desktop",},
      {image: "/images/food-2.webp", label: "", type: "desktop",},
      {image: "/images/food-2.webp", label: "", type: "desktop",}
    ],
    stack: [
      "Next.js",
      "React",
      "JavaScript",
      "Tailwind CSS",
      "OpenAi"
    ],
    features: [
        "PDF Text Extraction",
        "Job Description Matching",
        "Dynamic Scoring System",
        "Actionable Feedback Engine",
        "Zero-Friction Access"
    ],
    challenge: "pdf-parse relies on Node.js native filesystem modules (fs), which can fail or throw build errors when deployed to serverless environments like Vercel or Netlify functions, Serverless functions (like Vercel API routes) have body size limits (typically 4.5MB). Uploading large, multi-page PDFs can cause 413 Payload Too Large errors, Occasionally, an LLM might omit a required key in the JSON response or return truncated output if the extracted resume text is very long.",
    solution: "Using pdf-parse/lib/pdf-parse.js, Adding frontend validation to restrict upload file sizes to under 4MB before sending the request to your backend, Using OpenAI's response_format alongside a strict system prompt, and set max_tokens appropriately to prevent output truncation.",
    liveLink: "https://https://aires-ai-resume-reviewer.vercel.app",
    githubLink:"https://github.com/Yukinari7/Aires-AI-Resume-Reviewer",
  },

  {
    slug: "411",
    title: "411",
    description: "Ultra-fast storefront utilizing a headless architecture to power sub-second page loads and seamless scaling.",
    overview: "411 is a modern full-stack e-commerce platform built to deliver a fast, scalable and seamless online shopping experience. The application combines a high-performance storefront with a headless content management architecture powered by Sanity, enabling dynamic product management, flexible content delivery and efficient store administration.",
    status: "In progress",
    banner: "/images/xenex.png",
    bannerType: "desktop",
    gallery: [
      {image: "/images/food-1.webp", label: "", type: "desktop",},
      {image: "/images/food-2.webp", label: "", type: "desktop",},
      {image: "/images/food-2.webp", label: "", type: "desktop",}
    ],
    stack: [
      "Next.js",
      "Tailwind CSS",
      "Headless CMS (Sanity)",
      "Paystack API",
      "Clerk js",
      "MongoDB",
    ],
    features: [
      "Fully decouple commerce layer driven dynamically",
      "Instant global search and multi-layer structural filtering",
      "Fully optimized checkout flows integrated natively",
    ],
    challenge: "Loading high-resolution product imagery and asset-heavy gallery grids on product indexes spiked the Largest Contentful Paint (LCP) past 13 seconds on stimulated mobile connections.",
    solution: "Stripped standard asset blocks out for explicit Next.js <Image /> elements flagged with strict layout priority properties. Replaced dynamic lower components with next/dynamic lazy loading, successfully driving the core LCP metrics into the green.",
    liveLink: "",
    githubLink:"",
  },

  {
    slug: "zeeks-snack-app",
    title: "Zeeks",
    description: "A mobile snack and fast-food delivery application, designed for speed and visual appeal",
    overview: "Zeeks is a mobile snack and fast-food delivery application built around low-friction, impulse buying. Designed for speed and visual appeal, the app allows users to browse local snacks, drinks, and grills, quickly build a cart with single-tap quick-add actions, and track their order through a streamlined checkout flow.",
    status: "Completed",
    banner: "/images/ZeeksHome.png",
    bannerType: "mobile",
    gallery: [
      {image: "/images/ZeeksHome.png", label: "Android Home Screen", type: "mobile",},
      {image: "/images/ZeeksSS.png", label: "Snack Screen", type: "mobile",},
      {image: "/images/ZeeksCS.png", label: "Carts Screen", type: "mobile",},
      {image: "/images/ZeeksPS.png", label: "Payment Status Screen", type: "mobile",},
      {image: "/images/ZeeksoS.png", label: "Order List Screen", type: "mobile",},
      {image: "/images/ZeeksIOSHome.jpeg", label: "IOS Home Screen", type: "mobileIOS",},
      {image: "/images/ZeeksIOSss.jpeg", label: "Snack Screen", type: "mobileIOS",},
      {image: "/images/ZeeksIOScs.jpeg", label: "Cart Screen", type: "mobileIOS",},
      {image: "/images/ZeeksIOSps.jpeg", label: "Orders Screen", type: "mobileIOS",},
    ],
    stack: [
      "Expo",
      "React Native",
      "postgreSQL",
      "Native wind",
      "Biometrics API",
    ],
    features: [
      "Modern Floating Tab Bar Navigation",
      "Impulse-Optimized Home Feed",
      "Context-Aware Screen Layouts",
      "Custom Brand Typography",
    ],
    challenge: "Tab Bar Clutter on Checkout, Floating Bar Obstructing Content, Asset Import Resolution Errors, iOS TextInput Custom Font Reversion",
    solution: "Separated screens into a (tabs) layout group for main views and declared modal routes, Added explicit bottom clearance to scrollable containers, Refactored imports to double parent steps and configured path aliases lastly I Identified native iOS font conflicts and removed redundancies.",
    hideLiveButton: true,
  },
];


export const projectData = [
    {
    id: 1,
    slug: "event-planner",
    status:"IN PROGRESS",
    group: "Web App • Event Planner Tool",
    category: "All",
    icon: Globe,
    label: "EPT",
    description: "Event planner is a modern full-stack event management platform designed to simplify event organization, booking coordination and attendee management...",
    tools: [
      {icon: SiNextdotjs, label:"Next.js"},
      {icon: SiReact, label: "React"},
      {icon: SiTailwindcss, label: "Tailwind css"},
      {icon: SiNodedotjs, label: "Node.js"}
    ],
    links: [
        {
            slug: "event-planner",
            icon: InfoIcon
            
        },
    ],
    layout: "desktop",
    image: "/images/xenex-project.webp",
  },
    {
    id: 2,
    slug: "hollis",
    status:"COMPLETED",
    group: "Web App • Booking Management System",
    category: "All",
    icon: Globe,
    label: "Hollis",
    description: "A booking platform designed to simplify reservations and elevate the guest experience. The system enables users to explore available rooms, make secure...",
    tools: [
      {icon: SiNextdotjs, label:"Next.js"},
      {icon: SiReact, label: "React"},
      {icon: SiTailwindcss, label: "Tailwind css"},
      {icon: SiNodedotjs, label: "Node.js"},
      {icon: SiPostgresql, label: "PostgreSQL"},
    ],
    links: [
        {
            slug: "hollis",
            icon: InfoIcon
            
        },
    ],
    layout: "desktop",
    image: "/images/Hollis.webp",
  },
    {
    id: 3,
    slug: "aires-ai-resume-reviewer",
    status:"COMPLETED",
    group: "Website • Ai Resume Reviewer",
    category: "All",
    icon: Globe,
    label: "Aires",
    description: "Aires is a modern full-stack web application designed to help job seekers instantly evaluate, score, and optimize their resumes against industry standards and specific job descriptions.",
    tools: [
      {icon: SiNextdotjs, label:"Next.js"},
      {icon: SiReact, label: "React"},
      {icon: SiTailwindcss, label: "Tailwind css"},
      {icon: SiNodedotjs, label: "Node.js"},
      {icon: SiOpenai, label: "OpenAi"}
    ],
    links: [
        {
            slug: "aires-ai-resume-reviewer",
            icon: InfoIcon
            
        },
    ],
    layout: "desktop",
    image: "/images/aires.png",
  },
  
  {
    id: 4,
    slug: "411",
    status:"IN PROGRESS",
    group: "Website • e-commerce",
    category: "All",
    icon: Globe,
    label: "411",
    description: "411 is a modern full-stack e-commerce platform built to deliver a fast, scalable and seamless online shopping experience. The application combines a high-performance...",
    tools: [
      {icon: SiNextdotjs, label:"Next.js"},
      {icon: SiReact, label: "React"},
      {icon: SiTailwindcss, label: "Tailwind css"},
      {icon: SiNodedotjs, label: "Node.js"}
    ],
    links: [
        {
            slug: "411",
            icon: InfoIcon
            
        },
    ],
    layout: "desktop",
    image: "/images/xenex.png",
  },

  {
    id: 5,
    slug: "zeeks-snack-app",
    status:"COMPLETED",
    group: "Mobile App",
    category: "All",
    icon: Smartphone,
    label: "Zeeks",
    description: "Zeeks is a mobile snack and fast-food delivery application built around low-friction, impulse buying. Designed for speed and visual appeal, the app allows users to browse foreign snacks...",
    tools: [
      {icon: SiExpo, label:"Next.js"},
      {icon: SiReact, label: "React"},
      {icon: SiNodedotjs, label: "Node.js"},
      {icon: SiPostgresql, label: "PostgreSQL"}
    ],
    links: [
        {
            slug: "zeeks-snack-app",
            icon: InfoIcon
            
        },
    ],
    layout: "mobile",
    images: ["/images/ZeeksHome.png", "/images/ZeeksSS.png", "/images/ZeeksCS.png"]
  },
  {
    id: 6,
    slug: "event-planner",
    status:"IN PROGRESS",
    group: "Web App • Event Planner Tool",
    category: "Web",
    icon: Globe,
    label: "EPT",
    description: "Event planner is a modern full-stack event management platform designed to simplify event organization, booking coordination and attendee management through a seamless...",
    tools: [
      {icon: SiNextdotjs, label:"Next.js"},
      {icon: SiReact, label: "React"},
      {icon: SiTailwindcss, label: "Tailwind css"},
      {icon: SiNodedotjs, label: "Node.js"}
    ],
    links: [
        {
            slug: "event-planner",
            icon: InfoIcon
            
        },
    ],
    layout: "desktop",
    image: "/images/doughvy.png",
    },
    {
    id: 7,
    slug: "hollis",
    status:"IN PROGRESS",
    group: "Web App • Booking Management System",
    category: "Web",
    icon: Globe,
    label: "Hollis",
    description: "Designed & Built a modern solar energy website focused on clean UI, responsive performance and clear service repreentation using modern web technologies.",
    tools: [
      {icon: SiNextdotjs, label:"Next.js"},
      {icon: SiReact, label: "React"},
      {icon: SiTailwindcss, label: "Tailwind css"},
      {icon: SiNodedotjs, label: "Node.js"},
      {icon: SiPostgresql, label: "PostgreSQL"}
    ],
    links: [
        {
            slug: "hollis",
            icon: InfoIcon
            
        },
    ],
    layout: "desktop",
    image: "/images/Hollis.webp",
    },
    {
    id: 8,
    slug: "aires-ai-resume-reviewer",
    status:"COMPLETED",
    group: "Website • Ai Resume Reviewer",
    category: "Web",
    icon: Globe,
    label: "Aires",
    description: "Aires is a modern full-stack web application designed to help job seekers instantly evaluate, score, and optimize their resumes against industry standards and specific job descriptions.",
    tools: [
      {icon: SiNextdotjs, label:"Next.js"},
      {icon: SiReact, label: "React"},
      {icon: SiTailwindcss, label: "Tailwind css"},
      {icon: SiNodedotjs, label: "Node.js"},
      {icon: SiOpenai, label: "OpenAi"}
    ],
    links: [
        {
            slug: "xenex",
            icon: InfoIcon
            
        },
    ],
    layout: "desktop",
    image: "/images/aires.png",
  },
  {
    id: 9,
    slug: "411",
    status:"",
    group: "Website • e-commerce",
    category: "Web",
    icon: Globe,
    label: "411",
    description: "Designed & Built a modern solar energy website focused on clean UI, responsive performance and clear service repreentation using modern web technologies.",
    tools: [
      {icon: SiNextdotjs, label:"Next.js"},
      {icon: SiReact, label: "React"},
      {icon: SiTailwindcss, label: "Tailwind css"},
      {icon: SiNodedotjs, label: "Node.js"}
    ],
    links: [
        {
            slug: "411",
            icon: InfoIcon
            
        },
    ],
    layout: "desktop",
    image: "/images/xenex.png",
  },
    {
    id: 10,
    slug: "zeeks-snack-app",
    status:"COMPLETED",
    group: "Mobile App",
    category: "Mobile App",
    icon: Smartphone,
    label: "Zeeks",
    description: "Zeeks is a mobile snack and fast-food delivery application built around low-friction, impulse buying. Designed for speed and visual appeal, the app allows users to browse foreign snacks...",
    tools: [
      {icon: SiReact, label: "React Native"},
      {icon: SiExpo, label: "Expo"},
      {icon: SiAppwrite, label: "Appwrite"},
      {icon: SiPostgresql, label: "PostgreSQL"}
    ],
    links: [
        {
            slug: "zeeks-snack-app",
            icon: InfoIcon
            
        },
    ],
    layout: "mobile",
    images: ["/images/ZeeksHome.png", "/images/ZeeksSS.png", "/images/ZeeksCS.png"]
  }
]