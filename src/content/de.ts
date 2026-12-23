import type { Content } from "./schema";

export const de: Content = {
  name: "Tobias Roeske",
  role: "Fullstack Developer",
  location: "Luzern",
  availability: "Offen für neue Aufgaben",
  meta: {
    title: "Tobias Roeske – Portfolio",
    description: "Portfolio von Tobias Roeske, Softwareentwickler.",
  },
  ui: {
    navLabel: "Inhalte",
    allContent: "Alle Inhalte",
    cv: "CV als PDF",
    contact: "Kontakt",
    theme: "Theme wechseln",
    legalNav: "Rechtliches",
    imprint: "Impressum",
    privacy: "Datenschutz",
    present: "heute",
    links: { live: "Live ansehen", github: "GitHub" },
    legalPending: "Dieser Text folgt.",
    groups: {
      start: "Start",
      timeline: "Werdegang",
      projects: "Projekte",
      skills: "Skills",
      contact: "Kontakt",
    },
  },
  about: {
    title: "Über mich",
    subtitle:
      "Fullstack Developer mit Unternehmer-Hintergrund: erst ein Surfcamp aufgebaut, jetzt Software, die im Betrieb besteht.",
    interests: "Ausdauersport · Surfen & Reisen · Musik",
    photoAlt: "Porträt von Tobias Roeske",
    body: [
      "Ich verantworte bei easylearn eine produktionskritische SCORM/CMI5-App für über 150 Unternehmenskunden, von der Architektur bis zum Deployment. Ich denke in Systemgrenzen, Contracts und Testbarkeit, nicht nur in Komponenten.",
    ],
    facts: [
      { label: "Schwerpunkt", value: "React, Next.js, TypeScript" },
      { label: "Qualität", value: "Playwright-E2E von 0 aufgebaut" },
      { label: "Barrierefrei", value: "WCAG-Linting und Reviews" },
      { label: "Fullstack", value: "Supabase, PostgreSQL, Payload CMS" },
    ],
  },
  education: {
    title: "Ausbildung",
    subtitle: "Studium und Weiterbildungen",
    items: [
      {
        period: "seit 2023",
        title: "B.Sc. Wirtschaftsinformatik (Abschluss erwartet 2027)",
        org: "IU Internationale Hochschule",
      },
      {
        period: "2024",
        title: "Zertifizierter Front-End Developer",
        org: "Developer Akademie",
      },
      {
        period: "2025/26",
        title: "TypeScript-Vertiefung",
        org: "Total TypeScript",
      },
      {
        period: "2025",
        title: "GenAI-Workshop zu Multi-Agent-Architekturen",
        org: "easylearn, Leitung HSLU",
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
        "Architektur der SCORM/CMI5-Player-App mit dem Backend-Team",
        "E2E-Tests mit Playwright von 0 aufgebaut",
        "Kurseditor-Features von der Anforderung bis zum Deployment",
        "WCAG-Linting-Regeln eingeführt, Standard in Code Reviews",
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
        "Eigenständige Feature-Entwicklung in React und Next.js",
        "Legacy-Refactoring und Einführung von Tests",
      ],
    },
    {
      slug: "frontend-internship",
      start: "2025-01",
      role: "Frontend Developer (Praktikum)",
      org: "easylearn Schweiz AG",
      location: "Hünenberg",
      end: "2025-06",
      bullets: [
        "Feature-Entwicklung in React und Next.js",
        "Lernkritische Bereiche barrierefrei umgesetzt",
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
        "Gaming-Social-Media-Plattform mit Next.js und Tailwind CSS",
        "Code Reviews, Testing und Code-Konventionen eingeführt",
      ],
    },
    {
      slug: "layback-surfcamp",
      start: "2019-01",
      role: "Gründer & Geschäftsführer",
      org: "Layback Surfcamp S.L.",
      location: "Galicien",
      end: "2024-04",
      bullets: [
        "Aufbau und Führung von null: 4 Mitarbeitende, bis zu 200 Buchungswochen pro Jahr",
        "Eigenes Buchungssystem entwickelt, live im Einsatz",
      ],
    },
  ],
  projects: [
    {
      slug: "surfcamp-booking",
      title: "Surfcamp-Buchungssystem",
      subtitle: "Für das eigene Surfcamp gebaut, live im Einsatz",
      status: "live",
      body: [
        "Buchungen, Zahlungen und Inhalte in einem System, das ich als Unternehmer selbst brauchte.",
      ],
      tags: ["Next.js", "Payload CMS", "Supabase", "Docker", "Stripe"],
      links: [{ kind: "live", url: "https://laybackresurf.com" }],
      workSample: false,
    },
    {
      slug: "ai-translator",
      title: "AI Translator KMU",
      subtitle: "Übersetzer für Geschäftstexte, streamend",
      status: "Uni",
      body: [
        "Geschäftstexte einfügen, die Quellsprache wird erkannt und die Übersetzung läuft live ein. Mit KI-Kennzeichnung nach AI Act und Haftungshinweis.",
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
      title: "Theming-Feature",
      subtitle: "Design von Kursen im LMS konfigurierbar",
      status: "Arbeitsprobe",
      body: [
        "Von den Anforderungen über die Architektur bis zum Rollout eigenständig umgesetzt, abgesichert durch eine CI/CD-Pipeline. Hier gibt es keinen Code und keine Screenshots, nur die Beschreibung.",
      ],
      tags: ["React", "TypeScript", "CI/CD"],
      links: [],
      workSample: true,
    },
    {
      slug: "llm-booking",
      title: "LLM-Buchungssystem",
      subtitle: "Buchungen im Gespräch statt im Formular",
      status: "in Arbeit",
      body: [
        "Beantwortet Anfragen einer Surfschule und plant Surfkurse mit Hilfe eines LLM. In aktiver Entwicklung.",
      ],
      tags: ["FastAPI", "React", "TypeScript", "PostgreSQL", "LLM"],
      links: [],
      workSample: false,
    },
    {
      slug: "monitoring-dashboard",
      title: "Monitoring Dashboard",
      subtitle: "Echtzeit-Monitoring einer simulierten Industrieturbine",
      status: "Uni",
      body: ["Simulierte Sensordaten fliessen in Echtzeit ins Dashboard."],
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
    title: "Tech-Stack",
    subtitle: "Nach Kategorie",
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
      { name: "eLearning", items: ["SCORM 1.2", "CMI5", "LMS-Architektur"] },
    ],
  },
  contact: {
    title: "Kontakt aufnehmen",
    subtitle: "Luzern, Schweiz",
    email: "roeske.tobias@gmail.com",
    links: [
      { label: "LinkedIn", href: "https://www.linkedin.com/in/tobias-roeske/" },
      { label: "GitHub", href: "https://github.com/tobiasroeske" },
    ],
  },
};
