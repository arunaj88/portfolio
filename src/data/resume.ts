/**
 * Single source of truth for all portfolio content.
 * Content is taken from the resume (public/resume.pdf), plus skills Arun has confirmed directly.
 * Edit this file to update the site — components read from it.
 */

// ---------- Types ----------

export type SocialLinks = {
  /** Full URL, e.g. https://www.linkedin.com/in/your-handle. Leave empty to hide. */
  linkedin: string;
  /** Full URL, e.g. https://github.com/your-handle. Leave empty to hide. */
  github: string;
};

export type Profile = {
  name: string;
  initials: string;
  title: string;
  headline: string;
  intro: string;
  yearsOfExperience: string;
  location: string;
  availability: string;
  email: string;
  phone: string;
  /** Phone number in E.164 format for the tel: link */
  phoneHref: string;
  resumePath: string;
  languages: string[];
  social: SocialLinks;
};

export type FocusArea = {
  title: string;
  description: string;
  icon:
    | "building"
    | "flutter"
    | "apple"
    | "layers"
    | "store"
    | "messages"
    | "users"
    | "sparkles";
};

export type SkillGroup = {
  title: string;
  icon:
    | "flutter"
    | "state"
    | "apple"
    | "store"
    | "server"
    | "shield"
    | "test"
    | "tools"
    | "ai"
    | "payments"
    | "analytics"
    | "users";
  skills: string[];
};

export type Experience = {
  role: string;
  company: string;
  location: string;
  start: string;
  end: string;
  current?: boolean;
  summary?: string;
  highlights: string[];
  tags: string[];
};

export type ProjectMockupKind = "chat" | "community" | "marketplace" | "finance" | "business" | "crm" | "productivity";

export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  overview: string;
  features: string[];
  /** Only list technologies stated in the resume for this project. */
  tech: string[];
  /** Optional public links, e.g. app store listings. Only add real, published links. */
  links?: { label: string; href: string }[];
  mockup: ProjectMockupKind;
  /** Accent hue used for the illustrative mockup. */
  accent: "gold" | "copper" | "bronze" | "honey";
};

export type Education = {
  degree: string;
  institution: string;
  start: string;
  end: string;
  courses: string[];
};

// ---------- Data ----------

export const profile: Profile = {
  name: "Arun Jayakumar",
  initials: "AJ",
  title: "Senior Mobile Engineer – Flutter & iOS",
  headline: "Building Scalable Mobile Experiences with Flutter & iOS",
  intro:
    "Senior Mobile Engineer with 7+ years of experience building and shipping enterprise-scale mobile applications. I focus on Flutter, Dart and native iOS — from clean, testable architecture to App Store releases — and currently lead enterprise Flutter development at Dio Software Solutions in Dubai.",
  yearsOfExperience: "7+",
  location: "Dubai, United Arab Emirates",
  availability: "Available to join immediately",
  email: "arunjayan04@gmail.com",
  phone: "+971 58 855 0906",
  phoneHref: "+971588550906",
  resumePath: "/resume.pdf",
  languages: ["English", "Hindi", "Malayalam"],
  social: {
    // Add your real profile URLs here. Empty strings are hidden on the site.
    linkedin: "https://www.linkedin.com/in/arun-jayakumar-b6200813b",
    github: "https://github.com/arunaj88",
  },
};

export const aboutParagraphs: string[] = [
  "I'm a Senior Mobile Engineer with 7+ years of experience designing, building and maintaining enterprise mobile applications. My primary focus is Flutter and Dart, with deep hands-on experience in native iOS — Swift, UIKit, SwiftUI, Xcode and CocoaPods.",
  "At Dio Software Solutions in Dubai, I lead the design and development of enterprise Flutter applications with a primary focus on iOS. I own the full iOS release cycle — builds, certificates, provisioning profiles, code signing, TestFlight and App Store deployments.",
  "Beyond shipping features, I care about maintainable architecture, automated testing and CI/CD quality gates, mentoring engineers through coaching and code reviews, and using generative AI tools responsibly — with rigorous verification of everything they produce.",
];

export const focusAreas: FocusArea[] = [
  {
    title: "Enterprise mobile apps",
    description:
      "Designing, building and maintaining enterprise-scale mobile applications end to end.",
    icon: "building",
  },
  {
    title: "Flutter & Dart",
    description:
      "Reusable widget libraries, responsive UI and cross-platform clean architecture.",
    icon: "flutter",
  },
  {
    title: "Native iOS",
    description:
      "Swift, UIKit and SwiftUI integration, iOS lifecycle and Apple Human Interface Guidelines.",
    icon: "apple",
  },
  {
    title: "Scalable architecture",
    description:
      "Clean Architecture and the right state management per feature for maintainability and testability.",
    icon: "layers",
  },
  {
    title: "App Store delivery",
    description:
      "Xcode builds, certificates, provisioning, code signing, TestFlight and App Store Connect releases.",
    icon: "store",
  },
  {
    title: "Real-time messaging",
    description:
      "WebSockets, Firebase Cloud Messaging and APNs for real-time and push communication.",
    icon: "messages",
  },
  {
    title: "Leadership & mentoring",
    description:
      "Coaching junior engineers, code reviews, sprint planning and blameless incident postmortems.",
    icon: "users",
  },
  {
    title: "AI-assisted development",
    description:
      "Generative AI for code generation, refactoring, tests and review — always rigorously verified.",
    icon: "sparkles",
  },
];

export const skillGroups: SkillGroup[] = [
  {
    title: "Flutter & Android",
    icon: "flutter",
    skills: ["Flutter", "Dart", "Android", "Kotlin", "Responsive UI", "Reusable Widgets", "Localization"],
  },
  {
    title: "Architecture & State",
    icon: "state",
    skills: ["Clean Architecture", "MVVM", "MVC", "SOLID", "BLoC", "Provider", "Riverpod", "GetX"],
  },
  {
    title: "Native iOS",
    icon: "apple",
    skills: ["Swift", "UIKit", "SwiftUI", "Xcode", "CocoaPods", "iOS Lifecycle", "Apple HIG"],
  },
  {
    title: "Store Releases",
    icon: "store",
    skills: [
      "App Store Connect",
      "TestFlight",
      "Code Signing",
      "Certificates",
      "Provisioning Profiles",
      "Google Play Console",
    ],
  },
  {
    title: "Backend & Real-time",
    icon: "server",
    skills: [
      "REST APIs",
      "Microservices",
      "WebSockets",
      "Socket.IO",
      "Firebase",
      "Cloud Firestore",
      "Firebase Auth",
      "FCM",
      "APNs",
      "Deep Linking",
      "Universal Links",
      "Google Maps",
      "SQLite",
      "Hive",
    ],
  },
  {
    title: "Security",
    icon: "shield",
    skills: [
      "OAuth",
      "Token-based Authentication",
      "RSA Encryption",
      "AES-GCM Encryption",
      "Biometric Authentication",
      "Social Login",
      "Keychain",
      "Secure Storage",
    ],
  },
  {
    title: "Payments & Hardware",
    icon: "payments",
    skills: [
      "Stripe",
      "Razorpay",
      "N-Genius",
      "Thermal Printers",
      "Wi-Fi Printers",
      "Barcode Scanning",
      "QR Code Scanning",
    ],
  },
  {
    title: "Testing & Quality",
    icon: "test",
    skills: [
      "Unit Testing",
      "Widget Testing",
      "Integration Testing",
      "TDD",
      "Performance Optimization",
    ],
  },
  {
    title: "Tools",
    icon: "tools",
    skills: [
      "Git",
      "Bitbucket",
      "CI/CD",
      "Fastlane",
      "Codemagic",
      "GitHub Actions",
      "Android Studio",
      "VS Code",
      "MySQL",
    ],
  },
  {
    title: "Analytics & Monitoring",
    icon: "analytics",
    skills: [
      "Firebase Analytics",
      "Google Analytics 4",
      "Crashlytics",
      "Google AdMob",
      "Adjust",
      "Facebook Pixel",
    ],
  },
  {
    title: "AI",
    icon: "ai",
    skills: [
      "Google Gemini",
      "OpenAI API",
      "LLM Integration",
      "Prompt Engineering",
      "AI Chatbots",
      "AI-assisted Code Generation",
      "Refactoring",
      "Test Creation",
      "Code Review",
    ],
  },
  {
    title: "Leadership & Agile",
    icon: "users",
    skills: ["Mentoring", "Code Reviews", "Agile / Scrum", "Sprint Planning", "Jira", "Slack"],
  },
];

export const experiences: Experience[] = [
  {
    role: "Senior Software Engineer – Mobile & AI",
    company: "Dio Software Solutions DMCC",
    location: "Dubai, UAE",
    start: "Jan 2019",
    end: "Present",
    current: true,
    summary:
      "Lead the design, development and maintenance of enterprise mobile applications using Flutter and Dart, with a primary focus on iOS.",
    highlights: [
      "Build reusable, scalable, high-performance UI components and widget libraries aligned with Apple Human Interface Guidelines.",
      "Manage the full iOS release cycle: Xcode builds, provisioning profiles, certificates, code signing, TestFlight distribution and App Store deployments.",
      "Integrate Flutter apps with native iOS modules using Swift, UIKit/SwiftUI concepts and CocoaPods, ensuring stability across iOS versions and devices.",
      "Implement state management with BLoC, Provider, Riverpod and GetX, choosing the right approach per feature.",
      "Design and integrate RESTful APIs; collaborate with backend teams on mobile middleware, microservices and orchestration layers.",
      "Integrate Firebase services and APNs via Firebase Cloud Messaging, plus WebSockets for real-time messaging.",
      "Implement secure authentication and data protection: token-based auth, secure storage and secure coding standards.",
      "Write unit, widget and integration tests; drove adoption of TDD and CI/CD pipelines with automated testing quality gates.",
      "Mentor junior engineers through coaching and code reviews; contribute to sprint planning and backlog refinement.",
      "Troubleshoot production issues within SLAs as part of on-call rotation and lead blameless incident postmortems.",
      "Use generative AI tools for code generation, refactoring and automated test creation, with rigorous verification of all output.",
    ],
    tags: ["Flutter", "Dart", "Swift", "BLoC", "Riverpod", "Firebase", "APNs", "WebSockets", "CI/CD"],
  },
  {
    role: "Mobile Application Developer",
    company: "Lean Transition Solutions",
    location: "India",
    start: "Nov 2017",
    end: "Oct 2018",
    highlights: [
      "Developed mobile applications using Flutter, Dart and native iOS/Android frameworks.",
      "Integrated Firebase, Google Maps, push notifications (APNs/FCM) and third-party SDKs.",
      "Implemented unit testing and automated testing practices to improve release quality.",
      "Collaborated with cross-functional teams in an Agile environment.",
    ],
    tags: ["Flutter", "Dart", "iOS", "Android", "Firebase", "Google Maps"],
  },
  {
    role: "Mobile Application Developer",
    company: "Twixt Technologies",
    location: "India",
    start: "Feb 2017",
    end: "Oct 2017",
    highlights: [
      "Developed and maintained iOS and Android applications.",
      "Ensured code quality through debugging, testing and performance optimization.",
    ],
    tags: ["iOS", "Android", "Testing"],
  },
];

export const projects: Project[] = [
  {
    slug: "communicatr",
    title: "communicatr",
    subtitle: "Business-to-customer communication app",
    description:
      "A communication app that connects a business directly with its customers, published on the App Store and Google Play.",
    overview:
      "communicatr gives a company a direct, personalised communication channel with its customer base. It is designed as the first point of contact and a single gateway to every part of the company's digital presence.",
    features: [
      "Direct communication between a business and its customers",
      "Single gateway to a company's digital channels",
      "Personalised customer connectivity",
      "Available on iOS (App Store) and Android (Google Play)",
    ],
    tech: [],
    links: [
      { label: "App Store", href: "https://apps.apple.com/ae/app/communicatr/id6752856627" },
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=oncomz.communicatr.business" },
    ],
    mockup: "business",
    accent: "bronze",
  },
  {
    slug: "iceburg-communicatr",
    title: "iceburg communicatr",
    subtitle: "Client relationship management app",
    description:
      "A client relationship management tool for effective communication between a business and its clients, on iOS and Android.",
    overview:
      "iceburg communicatr is built around the most important part of the transaction between a business and its clients: effective communication. It is a client relationship management tool designed to make that communication powerful and efficient.",
    features: [
      "Client relationship management for businesses",
      "Communication between a business and its clients",
      "Available on iPhone and iPad (App Store) and Android (Google Play)",
    ],
    tech: [],
    links: [
      { label: "App Store", href: "https://apps.apple.com/ae/app/iceburg-communicatr/id6752775198" },
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.oncomz.communicatruser.iceburg" },
    ],
    mockup: "crm",
    accent: "honey",
  },
  {
    slug: "beonchat",
    title: "BeonChat",
    subtitle: "Business communication platform",
    description:
      "A business directory combined with real-time chat, letting customers find and instantly connect with businesses.",
    overview:
      "BeonChat combines a searchable business directory with integrated real-time chat. Customers can discover businesses and reach out instantly for inquiries, feedback and appointments — all in one conversation thread.",
    features: [
      "Business directory for discovering businesses",
      "Integrated real-time chat",
      "Customer inquiries and feedback",
      "Appointment requests through chat",
    ],
    tech: [],
    links: [
      { label: "App Store", href: "https://apps.apple.com/us/app/beonchat/id1626232880" },
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.app.beonchat" },
    ],
    mockup: "chat",
    accent: "gold",
  },
  {
    slug: "mentoryou",
    title: "MentorYou (MUnity)",
    subtitle: "Mentoring community app",
    description:
      "A mentoring community with forums, article sharing, discussions, Q&A and gamified badges and points.",
    overview:
      "MentorYou (MUnity) is a mentoring community app where members learn from one another through forums, shared articles, discussions and Q&A — with gamified profile badges and points to encourage participation.",
    features: [
      "Community forums and discussions",
      "Article sharing",
      "Questions & answers",
      "Gamified profile badges and points",
    ],
    tech: [],
    mockup: "community",
    accent: "copper",
  },
  {
    slug: "hoxads",
    title: "HOXADS",
    subtitle: "All-in-one mobile platform",
    description:
      "One app combining matrimony services, a buy/sell marketplace and on-demand service booking.",
    overview:
      "HOXADS brings three services into a single mobile platform: matrimony services, a marketplace for buying and selling, and on-demand service booking.",
    features: [
      "Matrimony services",
      "Buy & sell marketplace",
      "On-demand service booking",
    ],
    tech: [],
    mockup: "marketplace",
    accent: "bronze",
  },
  {
    slug: "moneymate",
    title: "MoneyMate",
    subtitle: "Personal & household finance app",
    description:
      "An offline-first, cross-platform expense tracker with two-way SQLite ⇄ Cloud Firestore sync and shared household budgets.",
    overview:
      "MoneyMate is a cross-platform personal and household finance app that keeps working without a connection. Data lives in a local SQLite database and syncs both ways with Cloud Firestore. Partners can share a household budget while keeping their own finances private.",
    features: [
      "Offline-first expense tracking",
      "Two-way SQLite and Cloud Firestore synchronization",
      "Shared household budgets with private personal finances",
      "Savings goals",
      "Recurring transactions",
      "Money lent with EMI schedules and statements",
      "Reports, budget alerts and push notifications",
    ],
    tech: ["Flutter", "Dart", "Firebase", "SQLite"],
    mockup: "finance",
    accent: "honey",
  },
  {
    slug: "stride",
    title: "Stride",
    subtitle: "AI-assisted productivity & meal-prep app",
    description:
      "A Flutter productivity app that combines task planning with Gemini-generated meal plans, focus sessions and voice commands.",
    overview:
      "Stride brings daily planning and well-being into one app. Tasks can be scheduled into time slots, repeat daily or weekly, and be broken into sub-tasks. Google Gemini generates personalised 1-, 3- or 7-day meal plans from the user's weight, age and dietary preferences, along with a combined grocery list. It works offline and syncs with Firebase when a connection returns.",
    features: [
      "Scheduled tasks with recurring (daily / weekly) tasks and sub-tasks",
      "AI meal plans for 1, 3 or 7 days with a combined grocery list (Google Gemini)",
      "Pomodoro focus sessions and task analytics",
      "Voice input and commands",
      "Offline-first storage with Firebase sync",
      "Firebase and Google sign-in, notifications and PDF export",
      "Localised in English, Arabic and Malayalam",
    ],
    tech: ["Flutter", "Dart", "Firebase", "Gemini AI", "Provider", "Hive"],
    mockup: "productivity",
    accent: "copper",
  },
];

export const education: Education[] = [
  {
    degree: "Bachelor of Science in Computer Science",
    institution: "Baselios Mathews II College of Engineering",
    start: "2011",
    end: "2015",
    courses: ["Data Structures", "Web Development", "Databases", "Software Engineering"],
  },
];

export const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
] as const;

export type SectionId = (typeof navItems)[number]["id"];
