import photo0 from "@/app/templates/eduquest/images/about-1.webp";
import photo1 from "@/app/templates/eduquest/images/about-2.webp";
import photo2 from "@/app/templates/eduquest/images/course-1.webp";
import photo3 from "@/app/templates/eduquest/images/course-2.webp";
import photo4 from "@/app/templates/eduquest/images/course-3.webp";
import photo5 from "@/app/templates/eduquest/images/course-4.webp";
import photo6 from "@/app/templates/eduquest/images/hero-students.webp";
import photo7 from "@/app/templates/eduquest/images/inst-1.webp";
import photo8 from "@/app/templates/eduquest/images/inst-2.webp";
import photo9 from "@/app/templates/eduquest/images/inst-3.webp";
import photo10 from "@/app/templates/eduquest/images/inst-4.webp";
import photo11 from "@/app/templates/eduquest/images/news-featured.webp";
import photo13 from "@/app/templates/eduquest/images/student-quote.webp";
export interface Category {
  id: string;
  title: string;
  description: string;
  icon: "Code2" | "PenTool" | "TrendingUp" | "BarChart3" | "Camera" | "ShieldCheck";
  coursesCount: number;
  filterKey: string;
}

export interface Course {
  id: string;
  title: string;
  category: "Development" | "Design" | "Data & AI" | "Marketing";
  price: number;
  lessons: number;
  students: number;
  rating: number;
  reviews: number;
  duration: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  image: string;
  instructor: {
    name: string;
    role: string;
    avatar: string;
  };
  description: string;
  highlights: string[];
}

export interface EduEvent {
  id: string;
  day: string;
  month: string;
  title: string;
  time: string;
  location: string;
  image: string;
  seatsLeft: number;
  description: string;
}

export interface Instructor {
  id: string;
  name: string;
  role: string;
  image: string;
  courses: number;
  students: string;
  badgeColor: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  quote: string;
  image: string;
  rating: number;
}

export interface NewsArticle {
  id: string;
  category: string;
  title: string;
  date: string;
  readTime: string;
  image: string;
  featured?: boolean;
  summary: string;
  content: string[];
}

export const PARTNER_LOGOS = [
  "Hourglass",
  "NetApp",
  "Command+R",
  "Lightbox",
  "Nasdaq",
  "Luminous",
];

export const CATEGORIES: Category[] = [
  {
    id: "web-dev",
    title: "Web Development",
    description:
      "Master modern frontend, backend, and full-stack engineering with real-world portfolio projects and guided mentorship.",
    icon: "Code2",
    coursesCount: 48,
    filterKey: "Development",
  },
  {
    id: "ui-ux",
    title: "UI/UX Design",
    description:
      "Learn wireframing, design systems, prototyping in Figma, and user research techniques that top product teams demand.",
    icon: "PenTool",
    coursesCount: 36,
    filterKey: "Design",
  },
  {
    id: "marketing",
    title: "Digital Marketing",
    description:
      "Build measurable growth campaigns across SEO, paid media, analytics, and storytelling for modern digital brands.",
    icon: "TrendingUp",
    coursesCount: 29,
    filterKey: "Marketing",
  },
];

export const COURSES: Course[] = [
  {
    id: "course-1",
    title: "Advanced Android & Kotlin Development Course",
    category: "Development",
    price: 15,
    lessons: 18,
    students: 240,
    rating: 4.9,
    reviews: 84,
    duration: "14h 30m",
    level: "Intermediate",
    image: photo2.src,
    instructor: {
      name: "Floyd Miles",
      role: "Staff Mobile Engineer",
      avatar: photo7.src,
    },
    description:
      "Go from Kotlin fundamentals to publishing responsive, offline-ready Android apps using Jetpack Compose, coroutines, and clean architecture.",
    highlights: [
      "Build 3 complete production-style mobile apps",
      "Lifetime access to source code & starter kits",
      "Weekly live Q&A code reviews with mentors",
      "Verified EduQuest completion certificate",
    ],
  },
  {
    id: "course-2",
    title: "Best Statistics Data Science & Business Analytics",
    category: "Data & AI",
    price: 49,
    lessons: 24,
    students: 315,
    rating: 4.8,
    reviews: 112,
    duration: "19h 15m",
    level: "Beginner",
    image: photo3.src,
    instructor: {
      name: "Devon Lane",
      role: "Lead Data Scientist",
      avatar: photo8.src,
    },
    description:
      "Understand probability, A/B testing, regression, and executive dashboards so you can turn raw datasets into confident product decisions.",
    highlights: [
      "Hands-on Python, SQL & dashboard case studies",
      "Practical templates for business forecasting",
      "Guided capstone project for your portfolio",
      "Verified EduQuest completion certificate",
    ],
  },
  {
    id: "course-3",
    title: "Full-Stack Web Engineering with PHP & JavaScript",
    category: "Development",
    price: 39,
    lessons: 22,
    students: 190,
    rating: 4.9,
    reviews: 76,
    duration: "16h 45m",
    level: "Intermediate",
    image: photo4.src,
    instructor: {
      name: "Darrell Steward",
      role: "Principal Web Architect",
      avatar: photo9.src,
    },
    description:
      "Design dynamic web platforms from database schema and REST APIs through crisp responsive UI interactions and deployment best practices.",
    highlights: [
      "Modern API design & authentication workflows",
      "Responsive CSS & interactive JS components",
      "Performance tuning & cloud deployment checklist",
      "Direct mentor feedback in the student hub",
    ],
  },
  {
    id: "course-4",
    title: "Beginner Adobe Figma for UI/UX Design Systems",
    category: "Design",
    price: 45,
    lessons: 16,
    students: 410,
    rating: 5.0,
    reviews: 156,
    duration: "11h 20m",
    level: "Beginner",
    image: photo5.src,
    instructor: {
      name: "Theresa Webb",
      role: "Design Director",
      avatar: photo10.src,
    },
    description:
      "Create crisp web & mobile interfaces using auto-layout, variables, interactive prototypes, and developer-ready handoff specs in Figma.",
    highlights: [
      "Design a complete multi-page SaaS & mobile kit",
      "Master typography scales, grids & accessibility",
      "Downloadable component library included",
      "Portfolio presentation review guide",
    ],
  },
  {
    id: "course-5",
    title: "Growth Marketing, SEO & Performance Analytics",
    category: "Marketing",
    price: 35,
    lessons: 20,
    students: 278,
    rating: 4.8,
    reviews: 91,
    duration: "13h 10m",
    level: "Beginner",
    image: photo1.src,
    instructor: {
      name: "Eleanor Pena",
      role: "Digital Marketer",
      avatar: photo8.src,
    },
    description:
      "Build full-funnel acquisition campaigns covering search optimization, paid social testing, conversion copy, and analytics reporting.",
    highlights: [
      "Launch a mock multi-channel campaign blueprint",
      "Learn GA4 attribution & funnel dashboards",
      "SEO content clusters & keyword research labs",
      "Templates for pitch decks & weekly KPI reviews",
    ],
  },
  {
    id: "course-6",
    title: "React, Next.js & Modern TypeScript Architecture",
    category: "Development",
    price: 55,
    lessons: 26,
    students: 364,
    rating: 5.0,
    reviews: 129,
    duration: "21h 40m",
    level: "Advanced",
    image: photo6.src,
    instructor: {
      name: "Jacob Jones",
      role: "Web Developer",
      avatar: photo9.src,
    },
    description:
      "Master production Next.js App Router patterns, Server Components, scalable TypeScript APIs, Tailwind design systems, and CI/CD deployment.",
    highlights: [
      "Ship a full responsive SaaS storefront template",
      "Deep dive into caching, routing & performance",
      "Accessible UI component engineering patterns",
      "Career-ready GitHub portfolio review",
    ],
  },
];

export const EVENTS: EduEvent[] = [
  {
    id: "evt-1",
    day: "27",
    month: "Jun",
    title: "Explorations of Regional Chief Executive Network",
    time: "10:30 AM – 12:30 PM",
    location: "Live Online · Zoom Room",
    image: photo11.src,
    seatsLeft: 24,
    description:
      "Interactive leadership roundtable connecting founders, educators, and product executives on building high-trust learning teams.",
  },
  {
    id: "evt-2",
    day: "31",
    month: "Jul",
    title: "Virtual Spring Part-Time Jobs & Career Fair for Students",
    time: "01:00 PM – 04:00 PM",
    location: "EduQuest Career Hall",
    image: photo0.src,
    seatsLeft: 42,
    description:
      "Meet 30+ hiring partners for paid internships, junior engineering fellowships, design apprenticeships, and live portfolio critiques.",
  },
  {
    id: "evt-3",
    day: "29",
    month: "Aug",
    title: "Write a Compelling Story & Portfolio Outline From Scratch",
    time: "03:00 PM – 05:00 PM",
    location: "Creative Workshop · Hybrid",
    image: photo1.src,
    seatsLeft: 18,
    description:
      "Hands-on storytelling lab designed to help writers, designers, and developers communicate project outcomes with clarity.",
  },
];

export const INSTRUCTORS: Instructor[] = [
  {
    id: "i-1",
    name: "Leslie Alexander",
    role: "UI/UX Designer",
    image: photo7.src,
    courses: 12,
    students: "8.4K",
    badgeColor: "bg-[color:var(--edu-accent)]",
  },
  {
    id: "i-2",
    name: "Eleanor Pena",
    role: "Digital Marketer",
    image: photo8.src,
    courses: 9,
    students: "6.2K",
    badgeColor: "bg-[#2563EB]",
  },
  {
    id: "i-3",
    name: "Jacob Jones",
    role: "Web Developer",
    image: photo9.src,
    courses: 15,
    students: "11.1K",
    badgeColor: "bg-[color:var(--edu-navy)]",
  },
  {
    id: "i-4",
    name: "Savannah Nguyen",
    role: "Product Lead",
    image: photo10.src,
    courses: 10,
    students: "7.8K",
    badgeColor: "bg-[#E11D48]",
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t-1",
    name: "Ronald Richards",
    role: "Frontend Engineer",
    quote:
      "EduQuest completely changed how I build real projects. The mentors break down complex systems clearly, the pace fits right beside my day job, and the portfolio feedback helped me land my current role within two months.",
    image: photo13.src,
    rating: 5,
  },
  {
    id: "t-2",
    name: "Maya Patel",
    role: "Product Designer",
    quote:
      "The Figma & design systems track felt like working inside an actual studio team. Every critique was actionable, encouraging, and directly applicable to client work right away.",
    image: photo0.src,
    rating: 5,
  },
  {
    id: "t-3",
    name: "Lucas Fernandez",
    role: "Data Analyst",
    quote:
      "Clear lessons, realistic business datasets, and live weekend workshops kept me motivated all the way to graduation. Easily the smoothest online academy experience I have tried.",
    image: photo6.src,
    rating: 5,
  },
];

export const NEWS_ARTICLES: NewsArticle[] = [
  {
    id: "n-1",
    category: "Social Media",
    title: "Empower Your Mind. Shape Your Future Education Success",
    date: "Dec 18, 2026",
    readTime: "4 min read",
    image: photo11.src,
    featured: true,
    summary:
      "Practical daily habits top EduQuest graduates use to stay consistent, retain more, and build standout portfolios.",
    content: [
      "Consistent 45-minute study blocks outperform marathon weekend sessions for long-term skill retention and creative focus.",
      "Pair every lecture with a miniature hands-on experiment—ship a component, sketch a wireframe, or query a fresh dataset before closing your laptop.",
      "Share weekly progress in peer study circles to collect fast, friendly feedback and keep momentum high.",
    ],
  },
  {
    id: "n-2",
    category: "Education",
    title: "Discover why students love learning their way with our academy",
    date: "Dec 12, 2026",
    readTime: "3 min read",
    image: photo0.src,
    summary: "How flexible cohorts blend self-paced lessons with live mentorship.",
    content: [
      "Learners across 40+ time zones combine asynchronous video lessons with live evening office hours tailored to their career goals.",
      "Structured milestones turn ambitious syllabus topics into calm, achievable weekly wins.",
    ],
  },
  {
    id: "n-3",
    category: "Careers",
    title: "University rises rapidly through our global fellowship track",
    date: "Dec 08, 2026",
    readTime: "5 min read",
    image: photo1.src,
    summary: "Inside the spring internship partnership connecting graduates directly to teams.",
    content: [
      "Over 30 partner companies reviewed student capstones directly inside EduQuest's career hub this season.",
      "Graduates who completed two peer-reviewed projects doubled their interview callback rates.",
    ],
  },
  {
    id: "n-4",
    category: "Design",
    title: "Join our creative design lab with live weekly studio critiques",
    date: "Dec 02, 2026",
    readTime: "3 min read",
    image: photo5.src,
    summary: "Bring your Figma drafts and sharpen visual hierarchy alongside mentors.",
    content: [
      "Every Thursday, instructors walk through real student interfaces highlighting spacing, contrast, and interaction polish.",
      "Recordings and annotated frames stay available inside your saved dashboard.",
    ],
  },
  {
    id: "n-5",
    category: "Academy",
    title: "Online learning is transforming access across global classrooms",
    date: "Nov 26, 2026",
    readTime: "4 min read",
    image: photo2.src,
    summary: "Why hybrid academies unlock faster upskilling for career switchers.",
    content: [
      "Mobile-first lessons, downloadable project kits, and mentor chats remove geographical barriers to high-quality technical education.",
      "Students can learn on commutes and apply concepts directly to workplace challenges the very next morning.",
    ],
  },
];

export const REGISTER_STATS = [
  { value: "29.3K", label: "Successfully Trained" },
  { value: "32.4K", label: "Courses Completed" },
  { value: "96.22+", label: "Success Rate" },
];
