export interface JobEntry {
  title: string;
  company: string;
  type: string;
  period: string;
  resumePeriod: string;
  highlights: string[];
  iconStyle: string;
  badgeStyle: string;
}

export const JOBS: JobEntry[] = [
  {
    title: "Customer Tech Support Engineer",
    company: "Uzum Bank",
    type: "Full-Time",
    period: "July 2026 — Present",
    resumePeriod: "July 2026 - Present",
    highlights: [
      "Provide technical support for customers, resolving application and system issues.",
      "Analyze logs and monitoring data to diagnose and escalate incidents.",
      "Work with SQL and monitoring tools (Grafana, Zabbix, Prometheus) to track system health.",
    ],
    iconStyle: "bg-md-tertiary-container text-md-on-tertiary-container",
    badgeStyle: "bg-md-tertiary-container text-md-on-tertiary-container",
  },
  {
    title: "System Administrator",
    company: "PROWEB",
    type: "Full-Time",
    period: "August 2025 — February 2026",
    resumePeriod: "August 2025 - February 2026",
    highlights: [
      "Experienced in implementing, configuring and troubleshooting a variety of hardware and software systems.",
      "Provided 24/7 technical support for all computer systems and networks.",
      "Performed system patches and upgrades in a timely manner.",
    ],
    iconStyle: "bg-md-primary-container text-md-on-primary-container",
    badgeStyle: "bg-md-primary-container text-md-on-primary-container",
  },
  {
    title: "Front-End Developer",
    company: "IT Academy",
    type: "Part-Time",
    period: "August 2024 — August 2025",
    resumePeriod: "August 2024 - August 2025",
    highlights: [
      "Created custom UI components and implemented layouts using HTML5, CSS3, and JavaScript.",
      "Participated in code reviews, feature planning, and design reviews.",
      "Developed front-end user interfaces for several complex web applications with HTML, CSS, and JavaScript.",
    ],
    iconStyle: "bg-md-secondary-container text-md-on-secondary-container",
    badgeStyle: "bg-md-secondary-container text-md-on-secondary-container",
  },
];

export const EDUCATION = {
  title: "Bachelor, Software Engineer",
  resumeTitle: "Bachelor, ITPU (Software Engineer)",
  place: "ITPU",
  period: "September 2025 — 2029",
  resumePeriod: "September 2025 - 2029",
  badgeStyle: "bg-md-tertiary-container text-md-on-tertiary-container",
} as const;
