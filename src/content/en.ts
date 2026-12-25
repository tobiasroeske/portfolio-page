import type { Content } from "./schema";

export const en: Content = {
  name: "Tobias Roeske",
  role: "Fullstack Developer",
  location: "Lucerne",
  availability: "Open to new opportunities",
  meta: {
    title: "Tobias Roeske – Fullstack Developer in Lucerne",
    description:
      "Portfolio of Tobias Roeske, fullstack developer in Lucerne, Switzerland: career, projects with case studies and a tech stack around React, Next.js and TypeScript.",
    entryDescriptions: {
      education:
        "Tobias Roeske's studies in business informatics and further training in frontend, TypeScript and GenAI.",
      skills:
        "The tech stack of Tobias Roeske, from React and TypeScript to SCORM, with the stations and projects it was used in.",
      contact:
        "Contact Tobias Roeske, fullstack developer in Lucerne, Switzerland: email, LinkedIn, GitHub and CV as PDF.",
    },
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
    palette: {
      open: "Search",
      dialog: "Search and commands",
      close: "Close",
      workSection: "How I work",
      journeyKeywords: "journey path",
      search: "Search or command …",
      results: "Results",
      noResults: "No results",
      actions: "Actions",
      switchLocale: "Switch to German",
      copyEmail: "Copy email",
      copied: "copied",
      copyFailed: "not possible",
      downloadCv: "Download CV",
      cvFormat: "PDF",
      newTab: "new tab",
      localeKeywords: "language Sprache Deutsch",
      themeKeywords: "dark light mode",
      emailKeywords: "email e-mail",
      cvKeywords: "resume curriculum vitae",
    },
    caseStudy: {
      label: "Case study",
      open: "Read case study",
      back: "To the project card",
      blocks: {
        problem: "Problem",
        role: "My role",
        stack: "Stack",
        decisions: "Decisions",
        outcome: "Outcome",
      },
    },
    groups: {
      start: "Start",
      timeline: "Career",
      projects: "Projects",
      skills: "Skills",
      contact: "Contact",
    },
  },
  home: {
    nav: {
      label: "Sections",
      projects: "Projects",
      about: "About me",
      contact: "Contact",
    },
    hero: {
      title:
        "I build web apps that are still a pleasure to work on years later.",
      body: "I'm Tobias, a fullstack developer in Central Switzerland. I mostly work with React and TypeScript, and I care about code that stays easy to understand as the project grows.",
      photoAlt:
        "Tobias smiling at the camera in a denim shirt, blue background",
    },
    stage: {
      projects: [
        {
          slug: "surfcamp-booking",
          name: "ReSurf",
          title: "Booked in three steps.",
          body: [
            "Surfers send in a video, and coach Michi shows them on a call what they can do better. In between sits everything that can get annoying: scheduling, payment, confirmations. The platform takes care of that.",
            "Booking takes three steps. Coaches manage their times, prices and texts themselves and don't have to call anyone, not even me. The site is live, in German and English.",
          ],
        },
        {
          slug: "llm-booking",
          name: "Layback Booking",
          title: "The model reads. The code does the maths.",
          body: [
            "Guests write the way people write: all over the place, with half the details and a few special requests. A language model turns that into clean data and a draft reply. Prices and free beds are calculated by ordinary code, because nobody should be guessing there.",
            "Next, it should read the surf report and suggest a spot to the coaches in the morning. The project is still taking shape. I also use it to build up my Python and get more experience with LLMs in a real application.",
          ],
        },
        {
          slug: "ai-translator",
          name: "AI Translator",
          title: "One paragraph is off? Redo just that one.",
          body: [
            "A translation is rarely wrong from start to finish. Usually it is one paragraph that bothers you. So here you can have exactly that one translated again while the rest stays as it is. The text streams in live, and it always says that it comes from an AI.",
            "Built during my studies. In development the language model runs on my own machine, online a European provider takes over. Switching is a matter of one setting.",
          ],
        },
      ],
      booking: {
        title: "Book a video analysis",
        hint: "Demo with sample data. Nothing is booked and nothing is sent.",
        progress: "Step {step} of 3",
        finished: "Done",
        back: "Back",
        when: "{day} May, {time}",
        slot: {
          day: {
            label: "Which day in May suits you?",
            options: ["Mon 4", "Tue 5", "Wed 6", "Thu 7", "Fri 8"],
          },
          time: {
            label: "Available times",
            options: ["09:00", "11:00", "17:30"],
          },
          next: "Continue with {when}",
        },
        details: {
          level: {
            label: "How well do you surf?",
            options: ["Beginner", "Intermediate", "Advanced"],
          },
          goal: "What do you want to work on?",
          goalValue: "My cutback",
          next: "Continue to payment",
        },
        payment: {
          item: "Online video analysis, 1 hour",
          price: "€60",
          method: {
            label: "How would you like to pay?",
            options: ["PayPal", "Bank transfer"],
          },
          next: "Book now",
        },
        done: {
          title: "Booked for {when}.",
          body: "All that is missing now is your video. The upload link comes with the confirmation.",
          restart: "Start over",
        },
      },
      inquiry: {
        title: "New inquiry",
        badge: "Concept with sample data",
        message:
          "Hi! There are two of us and we'd love to come from 9 to 16 May, a dorm is fine. I've been surfing for three years, Lea since last summer. Jonas",
        viewsLabel: "Who does what",
        read: {
          name: "Model reads",
          period: { label: "Dates", value: "9 to 16 May" },
          guests: { label: "Guests", value: "Jonas and Lea" },
          room: { label: "Room", value: "Dorm" },
          level: { label: "Surf level", value: "Jonas fits, Lea unclear" },
        },
        calculate: {
          name: "Code calculates",
          beds: { label: "Free beds", value: "3, request fits" },
          week: { label: "Camp week", value: "2 × €680" },
          total: { label: "Total", value: "€1360" },
          modelDecides: { label: "Does the model have a say?", value: "No" },
        },
        draft: {
          name: "Model writes",
          reply:
            "Hi Jonas, great that you want to come! From {period} there are still three beds free in the dorm. The week is {total} for the two of you. Just tell us how confident Lea is at popping up, and we'll lock it in.",
          approval: "Only goes out once the team hits send.",
        },
        briefing: {
          title: "Today's surf briefing",
          badge: "Planned, sample data",
          conditions: [
            { label: "Wave", value: "1.4 m" },
            { label: "Period", value: "11 s" },
            { label: "Wind, light", value: "South-east" },
          ],
          suggestion:
            "Pantín in the morning, before the wind turns. The coach checks the suggestion and releases it to the guests.",
        },
      },
      translator: {
        title: "German → English",
        replay: "Play again",
        sourceLang: "de",
        targetLang: "en",
        paragraphs: [
          {
            source:
              "Hallo Frau Keller, vielen Dank für die schnelle Rückmeldung.",
            versions: [
              "Hello Ms Keller, thank you for getting back to me so quickly.",
              "Hi Ms Keller, thanks for the quick reply.",
            ],
          },
          {
            source:
              "Den Liefertermin können wir leider erst nächste Woche bestätigen.",
            versions: [
              "Unfortunately, we can only confirm the delivery date next week.",
              "I'm afraid we won't be able to confirm the delivery date until next week.",
            ],
          },
          {
            source: "Wir melden uns, sobald wir mehr wissen.",
            versions: [
              "We will get in touch as soon as we know more.",
              "We'll let you know as soon as we hear more.",
            ],
          },
        ],
        redo: "Redo",
        redoLabel: "Redo the translation of paragraph {number}",
        disclosure: "AI-generated. Please check before sending.",
        hint: "Demo with sample texts. Nothing is sent to an AI.",
      },
    },
    work: {
      title: "The next change should be easy too.",
      body: [
        "Being fast is good. It is even better when the next change is fast as well. That is why I write tests and build modules that do a lot and ask for little. The complexity stays inside, the interface stays simple.",
        "I have learned the most from reworking things: taking an old module and getting it to a point where you can change it again without understanding everything around it. Or connecting two systems that know as little as possible about each other.",
        "And I keep learning. Right now that is mostly how AI really helps with development, and where it needs a closer eye.",
      ],
      stack:
        "Stack: React, Next.js, TypeScript, Tailwind CSS, Node.js, PostgreSQL, Playwright, Vitest, Docker",
    },
    journey: {
      title: "From surf camp to software",
      body: [
        "Before I built software, I ran a surf camp in Galicia. You learn to solve problems quickly there, because the guests are already at the door. Over time I took care of the technical side more and more, until it was clear: this is the part I want to do every day.",
        "So I made it my job. I started at a social platform for gamers, and today I develop learning software for companies at easylearn. Alongside work I am studying business informatics.",
      ],
    },
    contact: {
      title: "Let's talk.",
      body: "About a project, a technical question or an idea you are working on. I'm always glad to hear from you.",
    },
    region: "Central Switzerland",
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
      skills: [
        "typescript",
        "react",
        "zustand",
        "playwright",
        "ci-cd",
        "scorm",
        "cmi5",
        "lms-architecture",
        "git",
        "gitlab",
        "wcag",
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
      skills: [
        "typescript",
        "react",
        "nextjs",
        "zustand",
        "vitest",
        "scorm",
        "git",
        "gitlab",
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
      skills: ["typescript", "react", "nextjs", "git", "gitlab", "wcag"],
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
      skills: ["react", "nextjs", "tailwind", "nodejs", "git"],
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
        "Developed my own booking system for the online surf school, live in production",
      ],
      skills: [
        "react",
        "nextjs",
        "payload",
        "postgresql",
        "supabase",
        "docker",
      ],
    },
  ],
  projects: [
    {
      slug: "surfcamp-booking",
      title: "Online surf school booking system",
      subtitle: "Built for my own online surf school, live in production",
      status: "live",
      body: [
        "Bookings, payments and content in one system that I needed myself as a business owner.",
      ],
      skills: [
        "react",
        "nextjs",
        "payload",
        "postgresql",
        "supabase",
        "docker",
      ],
      otherTech: ["PayPal"],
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
      skills: ["react", "nextjs", "typescript", "supabase"],
      otherTech: ["Vercel AI SDK", "Mistral"],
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
      skills: ["react", "typescript", "ci-cd", "scorm"],
      otherTech: [],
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
      skills: ["react", "typescript", "postgresql"],
      otherTech: ["FastAPI", "LLM"],
      links: [],
      workSample: false,
    },
    {
      slug: "monitoring-dashboard",
      title: "Monitoring dashboard",
      subtitle: "Real-time monitoring of a simulated industrial turbine",
      status: "university",
      body: ["Simulated sensor data flows into the dashboard in real time."],
      skills: ["docker"],
      otherTech: ["Python", "Kafka", "InfluxDB", "Grafana"],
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
    hint: "Pick a skill to see the stations and projects where I used it.",
    usedIn: "used in",
    categories: [
      {
        name: "Frontend",
        items: [
          { id: "typescript", name: "TypeScript" },
          { id: "react", name: "React" },
          { id: "nextjs", name: "Next.js" },
          { id: "tailwind", name: "Tailwind CSS" },
          { id: "zustand", name: "Zustand" },
        ],
      },
      {
        name: "Testing",
        items: [
          { id: "playwright", name: "Playwright" },
          { id: "vitest", name: "Vitest" },
        ],
      },
      {
        name: "Backend & Infra",
        items: [
          { id: "nodejs", name: "Node.js" },
          { id: "postgresql", name: "PostgreSQL" },
          { id: "supabase", name: "Supabase" },
          { id: "payload", name: "Payload CMS" },
          { id: "docker", name: "Docker" },
          { id: "ci-cd", name: "CI/CD" },
        ],
      },
      {
        name: "eLearning",
        items: [
          { id: "scorm", name: "SCORM 1.2" },
          { id: "cmi5", name: "CMI5" },
          { id: "lms-architecture", name: "LMS architecture" },
        ],
      },
      {
        name: "Tools",
        items: [
          { id: "git", name: "Git" },
          { id: "gitlab", name: "GitLab" },
          { id: "wcag", name: "WCAG" },
        ],
      },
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
  legal: {
    imprint: {
      intro: "Who is responsible for this website.",
      sections: [
        {
          title: "Responsible",
          body: ["Tobias Roeske, Lucerne, Switzerland"],
        },
        {
          title: "Content and links",
          body: [
            "The content has been prepared with care, but I cannot guarantee that it is correct, complete and up to date. The operators of linked websites are responsible for their content.",
          ],
        },
        {
          title: "Copyright",
          body: [
            "Unless stated otherwise, the texts, images and design of this website are mine. Please ask before reusing them.",
          ],
        },
        {
          title: "Contact",
          body: ["The quickest way is by email:"],
        },
      ],
    },
    privacy: {
      intro:
        "This website uses no cookies and no advertising trackers. This page explains which data is processed nonetheless. Last updated: December 2026.",
      sections: [
        {
          title: "Responsible",
          body: ["Tobias Roeske, Lucerne, Switzerland"],
        },
        {
          title: "Hosting",
          body: [
            "The website is hosted by Vercel Inc. (USA). When you open it, Vercel processes technically necessary data such as IP address, time, requested address and browser in order to deliver the page and protect it from attacks. This data may be processed in the USA.",
          ],
        },
        {
          title: "Statistics with Umami",
          body: [
            "To see whether and how the website is used, I use Umami Cloud, a service of Umami Software, Inc. (USA). Umami sets no cookies. It records pages visited, the referring page, browser, operating system, device type, screen size, language and approximate location.",
            "I also count a few actions: downloading the CV, opening a case study and using the search with its actions. Search terms you type are not transmitted.",
            "Your IP address is transmitted to Umami when you open the page, to derive the approximate location and a pseudonymous visit identifier. It does not appear in the statistics. The data may be processed in the USA.",
          ],
        },
        {
          title: "Application links",
          body: [
            "Links I send with a job application may contain an identifier of the company, for example ?via=company. Umami records this identifier together with the visit. This tells me whether the website was opened through the link. The identifier does not change the content, and the website works without it.",
          ],
        },
        {
          title: "Browser storage",
          body: [
            "If you switch the colour theme, your choice is saved in the local storage of your own browser. It is not transmitted and can be deleted in the browser settings.",
          ],
        },
        {
          title: "Contact by email",
          body: [
            "If you write to me, I receive your address and the content of your message. I use them only to reply. My mailbox is hosted by Google (Gmail).",
          ],
        },
        {
          title: "Your rights",
          body: [
            "Under the applicable data protection law you have the right to access, rectification, erasure and objection. Complaints can be sent to the Federal Data Protection and Information Commissioner (FDPIC) in Switzerland, or to your local supervisory authority in the EU.",
            "For questions and requests, an email is enough:",
          ],
        },
      ],
    },
  },
};
