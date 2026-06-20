export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  githubUrl: string;
  liveDemoUrl: string;
}

export interface SDKComponent {
  id: string;
  name: string;
  description: string;
}

export interface Experience {
  id: string;
  company: string;
  location: string;
  role: string;
  period: string;
  highlights: string[];
}

export interface SkillCategory {
  category: string;
  skills: string[];
}

export interface Education {
  degree: string;
  school: string;
  period: string;
  location: string;
}

export interface Certificate {
  name: string;
  status: string;
}

export interface PortfolioData {
  candidate: {
    name: string;
    roleTarget: string;
    tagline: string;
    location: string;
    availability: string;
    openTo: string;
    languages: string[];
    email: string;
    linkedin: string;
    github: string;
    resumePdf: string;
  };
  featuredProject: Project;
  sdkStack: SDKComponent[];
  experience: Experience[];
  testingQuality: {
    title: string;
    tools: { name: string; description: string }[];
    deviceProfiles: { name: string; description: string }[];
    diagnostics: { name: string; description: string }[];
  };
  skills: SkillCategory[];
  education: Education[];
  certifications: Certificate[];
}

export const portfolioData: PortfolioData = {
  candidate: {
    name: "Abishek Anilkumar",
    roleTarget: "Software Engineer - TV Frameworks & SDKs",
    tagline: "I build JavaScript that survives beyond the browser.",
    location: "Hof, Germany",
    availability: "Available at short notice",
    openTo: "Berlin / Cologne hybrid",
    languages: [
      "English C1",
      "German B1/B2 (Improving)",
      "Tamil (Native)"
    ],
    email: "abishek.anilkumar33@gmail.com",
    linkedin: "https://linkedin.com/in/abishek-a",
    github: "https://github.com/Abishek2",
    resumePdf: "Abishek-Anilkumar-Resume.pdf"
  },
  featuredProject: {
    id: "cross-tv-sdk",
    title: "Cross-TV SDK Lab",
    subtitle: "Framework-free Smart TV-style SDK showing JavaScript beyond the browser.",
    description: "A production-style Smart TV / CTV SDK showcase with a framework-free VanillaJS/ES5-compatible SDK, remote-control navigation, video playback abstraction, HbbTV-style red-button overlay, ad-break simulation, telemetry batching, backend diagnostics, Docker deployment and CI.",
    tags: [
      "VanillaJS / ES5 SDK",
      "Remote-control navigation",
      "Video playback abstraction",
      "HbbTV-style red-button overlay",
      "Ad-break simulation",
      "TypeScript Node.js backend",
      "Mocha / Supertest / Playwright tests",
      "Docker + CI"
    ],
    githubUrl: "https://github.com/Abishek2/cross-tv-sdk-lab",
    liveDemoUrl: "https://cross-tv-sdk-demo.onrender.com/"
  },
  sdkStack: [
    {
      id: "event-bus",
      name: "EventBus",
      description: "Lightweight pub/sub for decoupling core SDK modules with minimal memory usage."
    },
    {
      id: "remote-control",
      name: "RemoteControl",
      description: "Maps standard keyboard & physical TV remote keys (HbbTV/Tizen/webOS) to navigation inputs."
    },
    {
      id: "focus-manager",
      name: "FocusManager",
      description: "Handles spatial 2D grid/list focus navigation and maintains active state stacks."
    },
    {
      id: "video-adapter",
      name: "VideoAdapter",
      description: "Normalizes video player APIs across standard HTML5 and vendor-specific Smart TV playback SDKs."
    },
    {
      id: "ad-break-manager",
      name: "AdBreakManager",
      description: "Sequences VAST-like linear ad breaks, halts main media, and dispatches tracking beacons."
    },
    {
      id: "telemetry-client",
      name: "TelemetryClient",
      description: "Queue-based telemetry reporter that batches events and flushes reports using sendBeacon."
    },
    {
      id: "error-reporter",
      name: "ErrorReporter",
      description: "Monitors global runtime exceptions, formats error payloads, and registers fallback logs."
    },
    {
      id: "device-profile",
      name: "DeviceProfile",
      description: "Detects user-agent capabilities, memory profiles, and HbbTV version characteristics."
    },
    {
      id: "network-retry",
      name: "NetworkRetry",
      description: "Wraps fetching operations in progressive exponential backoffs with random jitter parameters."
    }
  ],
  experience: [
    {
      id: "exp-1",
      company: "SES Satellites",
      location: "Trier, Germany",
      role: "Broadcast Platform / JavaScript SDK Engineer Intern",
      period: "May 2024 - Oct 2024",
      highlights: [
        "Built TypeScript/JavaScript UI modules and reusable dashboard components for broadcast/platform service status, telemetry-derived events and operational review workflows.",
        "Created Node.js/Python utilities to parse event streams, normalize API responses and expose support data for engineering and operations dashboards.",
        "Worked with constrained-runtime thinking from broadcast/TV environments: defensive JavaScript, explicit state handling, fallback paths and readable error states.",
        "Added automated smoke checks for critical UI/API flows, reducing repeated manual verification during release preparation by about 35%.",
        "Improved troubleshooting speed by documenting logs, Grafana panels, service dependencies and reproduction steps."
      ]
    },
    {
      id: "exp-2",
      company: "Oraya GmbH",
      location: "Bonn, Germany",
      role: "TypeScript / Node.js Software Engineer",
      period: "Apr 2023 - Mar 2024",
      highlights: [
        "Developed TypeScript/Angular components, Node.js/Python services, REST APIs and PostgreSQL-backed workflows.",
        "Built testable API flows and backend validation logic for high-volume data processing, including 10,000+ files per day across JSON/CSV data pipelines.",
        "Implemented UI states for loading, errors, retries and export workflows.",
        "Reduced repeated manual checks by about 30% through validation rules, error categorization and support documentation."
      ]
    },
    {
      id: "exp-3",
      company: "Lakeba IT Solutions",
      location: "Coimbatore, India",
      role: "Software Engineer - VanillaJS, Node.js & Web SDKs",
      period: "Feb 2021 - Sep 2022",
      highlights: [
        "Implemented VanillaJS/TypeScript and React/Angular-facing modules with attention to browser compatibility, prototypes, DOM event handling and reusable component structure.",
        "Built Node.js and Java/Python backend APIs for partner integrations, status tracking, reporting and asynchronous workflow processing.",
        "Created SDK-style widgets and embedded UI flows for account, checkout-like and partner-facing product features.",
        "Reduced duplicated transformation code by about 25%."
      ]
    },
    {
      id: "exp-4",
      company: "Think Venture Solutions",
      location: "Coimbatore, India",
      role: "Junior VanillaJS / Node.js Developer",
      period: "Aug 2018 - Oct 2020",
      highlights: [
        "Developed VanillaJS screens, Node.js/Python utilities, REST APIs and SQL workflows for data ingestion, monitoring and dashboards.",
        "Worked with older JavaScript patterns including prototypes, DOM event handling, explicit state objects and compatibility-minded code.",
        "Implemented JSON handling, validation logic, dashboard updates and asynchronous processing concepts using Kafka/RabbitMQ-style workflows.",
        "Debugged live-data issues, missing events, UI state mismatches and environment-specific behaviour."
      ]
    }
  ],
  testingQuality: {
    title: "Tests tougher than a bad TV firmware update.",
    tools: [
      { name: "Mocha", description: "Unit test runner for the SDK, validating EventBus, FocusManager, and network retry logic." },
      { name: "Supertest", description: "API integration tests confirming reliability of remote telemetry endpoints." },
      { name: "Playwright", description: "Cross-platform E2E testing simulating physical remote keyboard keys to test spatial focus grids." }
    ],
    deviceProfiles: [
      { name: "HbbTV ES5", description: "Transpiled ES5 execution verifying compliance with older HbbTV runtime engines." },
      { name: "Samsung Tizen-like", description: "Restricted spatial viewport check mimicking custom Tizen Web Engine parameters." },
      { name: "LG webOS-like", description: "Pointer and key code simulation matching standard webOS remote mouse/arrow profiles." },
      { name: "Low-Memory", description: "Aggressive garbage collection check simulating older TV boxes with <512MB RAM." },
      { name: "Slow-Network", description: "Offline queueing and exponential network retry test under high latency." }
    ],
    diagnostics: [
      { name: "Telemetry Engine", description: "Validates beacon batch size, flush triggers, and persistence storage logic." },
      { name: "Graylog Concepts", description: "Translates standard SDK errors into structured Syslog messages for remote analytics." },
      { name: "Session Data Tracker", description: "Maintains unique boot-up logs, network reconnect counts, and average load durations." }
    ]
  },
  skills: [
    {
      category: "JavaScript, TV & SDKs",
      skills: [
        "VanillaJS",
        "ES3-ES5",
        "Prototypes",
        "DOM/Events",
        "TypeScript",
        "Node.js",
        "SDK Design",
        "HbbTV/CTV/DVB Concepts",
        "Smart TV Constraints"
      ]
    },
    {
      category: "Testing & Quality",
      skills: [
        "Mocha",
        "Supertest",
        "Playwright",
        "Puppeteer",
        "Unit/Integration/E2E Tests",
        "Test Harnesses",
        "Device Profiles",
        "Mock Streams",
        "Bug Reproduction",
        "Git Reviews"
      ]
    },
    {
      category: "Platform & Operations",
      skills: [
        "Docker",
        "Kubernetes",
        "Jenkins/GitLab CI",
        "Grafana",
        "Graylog Concepts",
        "Apache Spark Exposure",
        "Linux",
        "Logging",
        "Diagnostics",
        "Performance Checks",
        "CI/CD"
      ]
    },
    {
      category: "Backend & Data",
      skills: [
        "Node.js",
        "Python",
        "Java",
        "REST APIs",
        "PostgreSQL",
        "JSON/CSV Pipelines",
        "Kafka/RabbitMQ-style Workflows"
      ]
    }
  ],
  education: [
    {
      degree: "Master of Engineering in Software Engineering for Industrial Applications",
      school: "Hochschule Hof",
      period: "2022 - 2025",
      location: "Hof, Germany"
    },
    {
      degree: "Bachelor of Engineering in Computer Science and Engineering",
      school: "Info Institute of Technology",
      period: "2014 - 2018",
      location: "Coimbatore, India"
    }
  ],
  certifications: [
    {
      name: "AWS Certified Cloud Practitioner",
      status: "Certified"
    },
    {
      name: "AWS Certified Solutions Architect - Associate",
      status: "In progress"
    }
  ]
};
