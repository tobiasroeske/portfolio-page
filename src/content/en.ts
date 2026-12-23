import type { Content } from "./schema";

export const en: Content = {
  name: "Tobias Roeske",
  role: "Fullstack Developer",
  location: "Lucerne",
  availability: "Open to new opportunities",
  meta: {
    title: "Tobias Roeske – Portfolio",
    description: "Portfolio of Tobias Roeske, software developer.",
  },
  ui: {
    navLabel: "Contents",
    allContent: "All contents",
    cv: "CV as PDF",
    contact: "Contact",
    theme: "Toggle theme",
    legalNav: "Legal",
    imprint: "Imprint",
    privacy: "Privacy",
    present: "present",
    links: { live: "View live", github: "GitHub" },
    legalPending: "This text is coming soon.",
    groups: {
      start: "Start",
      timeline: "Career",
      projects: "Projects",
      skills: "Skills",
      contact: "Contact",
    },
  },
  about: {
    title: "About me",
    subtitle:
      "Fullstack developer with an entrepreneur background: first built a surf camp, now software that holds up in production.",
    interests: "Endurance sports · Surfing & travel · Music",
    photoAlt: "Portrait of Tobias Roeske",
    body: [
      "At easylearn I am responsible for a production-critical SCORM/CMI5 app used by over 150 business customers, from architecture to deployment. I think in system boundaries, contracts and testability, not just components.",
    ],
    facts: [
      { label: "Focus", value: "React, Next.js, TypeScript" },
      { label: "Quality", value: "Built Playwright E2E from scratch" },
      { label: "Accessibility", value: "WCAG linting and reviews" },
      { label: "Fullstack", value: "Supabase, PostgreSQL, Payload CMS" },
    ],
  },
  education: {
    title: "Education",
    subtitle: "Degree and further training",
    items: [
      {
        period: "since 2023",
        title: "B.Sc. Business Informatics (expected 2027)",
        org: "IU International University",
      },
      {
        period: "2024",
        title: "Certified Front-End Developer",
        org: "Developer Akademie",
      },
      {
        period: "2025/26",
        title: "Advanced TypeScript training",
        org: "Total TypeScript",
      },
      {
        period: "2025",
        title: "GenAI workshop on multi-agent architectures",
        org: "easylearn, led by HSLU",
      },
    ],
  },
  timeline: [
    {
      slug: "professional-developer",
      start: "2026-04",
      role: "Professional Software Developer",
      org: "easylearn Schweiz AG",
      location: "Hünenberg",
      end: "present",
      bullets: [
        "Architecture of the SCORM/CMI5 player app together with the backend team",
        "Built E2E tests with Playwright from scratch",
        "Course editor features from requirements to deployment",
        "Introduced WCAG lint rules, now standard in code reviews",
      ],
    },
    {
      slug: "junior-developer",
      start: "2025-07",
      role: "Junior Frontend Developer",
      org: "easylearn Schweiz AG",
      location: "Hünenberg",
      end: "2026-03",
      bullets: [
        "Independent feature development in React and Next.js",
        "Legacy refactoring and introduction of tests",
      ],
    },
    {
      slug: "frontend-internship",
      start: "2025-01",
      role: "Frontend Developer (Internship)",
      org: "easylearn Schweiz AG",
      location: "Hünenberg",
      end: "2025-06",
      bullets: [
        "Feature development in React and Next.js",
        "Made learning-critical areas accessible",
      ],
    },
    {
      slug: "joypix",
      start: "2024-09",
      role: "Frontend Developer",
      org: "Joypix Inc.",
      location: "Remote (USA)",
      end: "2025-03",
      bullets: [
        "Gaming social media platform with Next.js and Tailwind CSS",
        "Introduced code reviews, testing and code conventions",
      ],
    },
    {
      slug: "layback-surfcamp",
      start: "2019-01",
      role: "Founder & Managing Director",
      org: "Layback Surfcamp S.L.",
      location: "Galicia",
      end: "2024-04",
      bullets: [
        "Built and ran from zero: 4 employees, up to 200 booking weeks per year",
        "Developed my own booking system, live in production",
      ],
    },
  ],
  projects: [
    {
      slug: "surfcamp-booking",
      title: "Surfcamp booking system",
      subtitle: "Built for my own surf camp, live in production",
      status: "live",
      body: [
        "Bookings, payments and content in one system that I needed myself as a business owner.",
      ],
      tags: ["Next.js", "Payload CMS", "Supabase", "Docker", "Stripe"],
      links: [{ kind: "live", url: "https://laybackresurf.com" }],
      workSample: false,
    },
    {
      slug: "ai-translator",
      title: "AI Translator SME",
      subtitle: "Streaming translator for business texts",
      status: "university",
      body: [
        "Paste a business text, the source language is detected and the translation streams in live. With AI labelling under the AI Act and a liability notice.",
      ],
      tags: ["Next.js", "TypeScript", "Vercel AI SDK", "Supabase", "Mistral"],
      links: [
        {
          kind: "github",
          url: "https://github.com/tobiasroeske/ai-translator-kmu",
        },
      ],
      workSample: false,
    },
    {
      slug: "theming-feature",
      title: "Theming feature",
      subtitle: "Course design made configurable in the LMS",
      status: "work sample",
      body: [
        "Implemented independently from requirements through architecture to rollout, secured by a CI/CD pipeline. No code and no screenshots here, description only.",
      ],
      tags: ["React", "TypeScript", "CI/CD"],
      links: [],
      workSample: true,
    },
    {
      slug: "llm-booking",
      title: "LLM booking system",
      subtitle: "Bookings by conversation instead of forms",
      status: "in progress",
      body: [
        "Answers inquiries for a surf school and plans surf lessons with the help of an LLM. In active development.",
      ],
      tags: ["FastAPI", "React", "TypeScript", "PostgreSQL", "LLM"],
      links: [],
      workSample: false,
    },
    {
      slug: "monitoring-dashboard",
      title: "Monitoring dashboard",
      subtitle: "Real-time monitoring of a simulated industrial turbine",
      status: "university",
      body: ["Simulated sensor data flows into the dashboard in real time."],
      tags: ["Python", "Kafka", "InfluxDB", "Grafana"],
      links: [
        {
          kind: "github",
          url: "https://github.com/tobiasroeske/rotorwind-prototype",
        },
      ],
      workSample: false,
    },
  ],
  skills: {
    title: "Tech stack",
    subtitle: "By category",
    categories: [
      {
        name: "Frontend",
        items: ["TypeScript", "React", "Next.js", "Tailwind CSS", "Zustand"],
      },
      { name: "Testing", items: ["Playwright", "Vitest"] },
      {
        name: "Backend & Infra",
        items: ["Node.js", "PostgreSQL", "Supabase", "Docker", "CI/CD"],
      },
      { name: "eLearning", items: ["SCORM 1.2", "CMI5", "LMS architecture"] },
    ],
  },
  contact: {
    title: "Get in touch",
    subtitle: "Lucerne, Switzerland",
    email: "roeske.tobias@gmail.com",
    links: [
      { label: "LinkedIn", href: "https://www.linkedin.com/in/tobias-roeske/" },
      { label: "GitHub", href: "https://github.com/tobiasroeske" },
    ],
  },
};
