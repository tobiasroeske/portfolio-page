import type { Content } from "./schema";

export const de: Content = {
  name: "Tobias Roeske",
  role: "Fullstack Developer",
  location: "Luzern",
  availability: "Offen für neue Aufgaben",
  meta: {
    title: "Tobias Roeske – Fullstack Developer in Luzern",
    description:
      "Portfolio von Tobias Roeske, Fullstack Developer in Luzern: Werdegang, Projekte mit Case Studies und Tech-Stack rund um React, Next.js und TypeScript.",
    entryDescriptions: {
      education:
        "Studium der Wirtschaftsinformatik und Weiterbildungen von Tobias Roeske in Frontend, TypeScript und GenAI.",
      skills:
        "Der Tech-Stack von Tobias Roeske, von React und TypeScript bis SCORM, mit den Stationen und Projekten, in denen er eingesetzt wurde.",
      contact:
        "Kontakt zu Tobias Roeske, Fullstack Developer in Luzern: E-Mail, LinkedIn, GitHub und CV als PDF.",
    },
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
    palette: {
      open: "Suchen",
      dialog: "Suchen und Befehle",
      close: "Schliessen",
      workSection: "Arbeitsweise",
      journeyKeywords: "Weg Werdegang",
      search: "Suchen oder Befehl …",
      results: "Treffer",
      noResults: "Keine Treffer",
      actions: "Aktionen",
      switchLocale: "Auf Englisch wechseln",
      copyEmail: "E-Mail kopieren",
      copied: "kopiert",
      copyFailed: "nicht möglich",
      downloadCv: "CV herunterladen",
      cvFormat: "PDF",
      newTab: "neuer Tab",
      localeKeywords: "Sprache language English",
      themeKeywords: "dunkel hell dark light mode",
      emailKeywords: "email e-mail",
      cvKeywords: "Lebenslauf download",
    },
    caseStudy: {
      label: "Case Study",
      open: "Case Study lesen",
      back: "Zurück zum Projekt",
      blocks: {
        problem: "Problem",
        role: "Meine Rolle",
        stack: "Stack",
        decisions: "Entscheidungen",
        outcome: "Ergebnis",
      },
    },
    groups: {
      start: "Start",
      timeline: "Werdegang",
      projects: "Projekte",
      skills: "Skills",
      contact: "Kontakt",
    },
  },
  home: {
    nav: {
      label: "Abschnitte",
      projects: "Projekte",
      about: "Über mich",
      contact: "Kontakt",
    },
    hero: {
      title:
        "Ich baue Web-Apps, die man auch in zwei Jahren noch gern anfasst.",
      body: "Ich bin Tobias, Fullstack-Entwickler in der Zentralschweiz. Ich arbeite vor allem mit React und TypeScript, und mir ist wichtig, dass Code verständlich bleibt, wenn das Projekt wächst.",
      photoAlt:
        "Tobias lächelt in die Kamera, Jeanshemd vor blauem Hintergrund",
    },
    stage: {
      projects: [
        {
          slug: "surfcamp-booking",
          name: "ReSurf",
          title: "Buchen in drei Schritten.",
          body: [
            "Surfer schicken ein Video, Coach Michi zeigt ihnen im Call, was sie besser machen können. Dazwischen liegt alles, was nerven kann: Termine, Zahlung, Bestätigungen. Das erledigt die Plattform.",
            "Wer bucht, braucht drei Schritte. Wer coacht, pflegt Zeiten, Preise und Texte selbst und muss dafür niemanden anrufen, auch mich nicht. Die Seite ist live, auf Deutsch und Englisch.",
          ],
        },
        {
          slug: "llm-booking",
          name: "Layback Booking",
          title: "Das Modell liest. Der Code rechnet.",
          body: [
            "Gäste schreiben Anfragen, wie man eben schreibt: durcheinander, mit halben Angaben und Extrawünschen. Ein Sprachmodell macht daraus saubere Daten und einen Antwortentwurf. Preise und freie Betten berechnet normaler Code, denn dort darf niemand raten.",
            "Als Nächstes soll es den Wellenbericht lesen und den Coaches morgens einen Spot vorschlagen. Das Projekt entsteht gerade. Ich nutze es auch, um mein Python auszubauen und mehr Erfahrung mit LLMs in einer echten Anwendung zu sammeln.",
          ],
        },
        {
          slug: "ai-translator",
          name: "KI-Übersetzer",
          title: "Ein Absatz passt nicht? Nur den neu.",
          body: [
            "Eine Übersetzung ist selten komplett falsch. Meistens stört ein Absatz. Deshalb kann man hier genau diesen einen neu übersetzen lassen und der Rest bleibt stehen. Der Text läuft live ein, und dass er von einer KI kommt, steht immer dabei.",
            "Entstanden im Studium. Beim Entwickeln läuft das Sprachmodell auf meinem Rechner, online übernimmt ein europäischer Anbieter. Der Wechsel ist eine Einstellung.",
          ],
        },
      ],
      booking: {
        title: "Videoanalyse buchen",
        hint: "Demo mit Beispieldaten. Es wird nichts gebucht und nichts verschickt.",
        progress: "Schritt {step} von 3",
        finished: "Fertig",
        back: "Zurück",
        when: "{day} Mai, {time} Uhr",
        slot: {
          day: {
            label: "Wann passt es dir im Mai?",
            options: ["Mo 4.", "Di 5.", "Mi 6.", "Do 7.", "Fr 8."],
          },
          time: { label: "Freie Zeiten", options: ["09:00", "11:00", "17:30"] },
          next: "Weiter mit {when}",
        },
        details: {
          level: {
            label: "Wie gut surfst du?",
            options: ["Einsteiger", "Intermediate", "Advanced"],
          },
          goal: "Woran willst du arbeiten?",
          goalValue: "Mein Cutback",
          next: "Weiter zur Zahlung",
        },
        payment: {
          item: "Online-Videoanalyse, 1 Stunde",
          price: "60 €",
          method: {
            label: "Wie möchtest du zahlen?",
            options: ["PayPal", "Überweisung"],
          },
          next: "Jetzt buchen",
        },
        done: {
          title: "Gebucht für {when}.",
          body: "Jetzt fehlt nur noch dein Video. Der Link zum Hochladen kommt mit der Bestätigung.",
          restart: "Nochmal von vorn",
        },
      },
      inquiry: {
        title: "Neue Anfrage",
        badge: "Konzept mit Beispieldaten",
        message:
          "Hi! Wir sind zu zweit und würden gern vom 9. bis 16. Mai kommen, Mehrbettzimmer passt. Ich surfe seit drei Jahren, Lea seit letztem Sommer. Jonas",
        viewsLabel: "Wer macht was",
        read: {
          name: "Modell liest",
          period: { label: "Zeitraum", value: "9. bis 16. Mai" },
          guests: { label: "Gäste", value: "Jonas und Lea" },
          room: { label: "Zimmer", value: "Mehrbettzimmer" },
          level: { label: "Surf-Level", value: "Jonas passt, Lea unklar" },
        },
        calculate: {
          name: "Code rechnet",
          beds: { label: "Freie Plätze", value: "3, Anfrage passt" },
          week: { label: "Camp-Woche", value: "2 × 680 €" },
          total: { label: "Gesamt", value: "1360 €" },
          modelDecides: { label: "Entscheidet das Modell mit?", value: "Nein" },
        },
        draft: {
          name: "Modell formuliert",
          reply:
            "Hallo Jonas, schön, dass ihr kommen wollt! Vom {period} sind noch drei Plätze im Mehrbettzimmer frei. Die Woche kostet für euch beide {total}. Schreib uns noch kurz, wie sicher Lea beim Aufstehen ist, dann machen wir es fest.",
          approval: "Geht erst raus, wenn das Team auf Senden drückt.",
        },
        briefing: {
          title: "Surf-Briefing für heute",
          badge: "Geplant, Beispieldaten",
          conditions: [
            { label: "Welle", value: "1,4 m" },
            { label: "Periode", value: "11 s" },
            { label: "Wind, schwach", value: "Südost" },
          ],
          suggestion:
            "Vormittags nach Pantín, bevor der Wind dreht. Der Coach prüft den Vorschlag und gibt ihn für die Gäste frei.",
        },
      },
      translator: {
        title: "Deutsch → Englisch",
        replay: "Nochmal abspielen",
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
        redo: "Neu",
        redoLabel: "Absatz {number} neu übersetzen",
        disclosure: "KI-generiert. Bitte vor dem Verschicken prüfen.",
        hint: "Demo mit Beispieltexten. Es wird nichts an eine KI geschickt.",
      },
    },
    work: {
      title: "Die nächste Änderung soll auch noch leicht sein.",
      body: [
        "Schnell sein ist gut. Noch besser ist es, wenn die nächste Änderung auch schnell geht. Darum schreibe ich Tests und baue Module, die viel erledigen und nach aussen wenig verlangen. Die Komplexität bleibt drinnen, die Schnittstelle bleibt einfach.",
        "Am meisten gelernt habe ich bei Umbauten: ein altes Modul so umbauen, dass man es wieder ändern kann, ohne alles drumherum zu verstehen. Oder zwei Systeme verbinden, die möglichst wenig voneinander wissen.",
        "Und ich lerne weiter, gerade vor allem, wie KI beim Entwickeln wirklich hilft und wo man ihr besser auf die Finger schaut.",
      ],
      stack:
        "Stack: React, Next.js, TypeScript, Tailwind CSS, Node.js, PostgreSQL, Playwright, Vitest, Docker",
    },
    journey: {
      title: "Vom Surfcamp zur Software",
      body: [
        "Bevor ich Software gebaut habe, habe ich ein Surfcamp in Galicien geleitet. Da lernt man, Probleme schnell zu lösen, weil die Gäste schon vor der Tür stehen. Mit der Zeit habe ich mich immer mehr um die Technik gekümmert, und irgendwann war klar: Das ist der Teil, den ich jeden Tag machen will.",
        "Also habe ich ihn zum Beruf gemacht. Angefangen habe ich bei einer Social-Plattform für Gamer, heute entwickle ich bei easylearn Lernsoftware für Unternehmen. Nebenher studiere ich Wirtschaftsinformatik.",
      ],
    },
    contact: {
      title: "Lass uns reden.",
      body: "Über ein Projekt, eine technische Frage oder eine Idee, an der du gerade sitzt. Ich freue mich über jede Nachricht.",
    },
    region: "Zentralschweiz",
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
        "Eigenständige Feature-Entwicklung in React und Next.js",
        "Legacy-Refactoring und Einführung von Tests",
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
      role: "Frontend Developer (Praktikum)",
      org: "easylearn Schweiz AG",
      location: "Hünenberg",
      end: "2025-06",
      bullets: [
        "Feature-Entwicklung in React und Next.js",
        "Lernkritische Bereiche barrierefrei umgesetzt",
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
        "Gaming-Social-Media-Plattform mit Next.js und Tailwind CSS",
        "Code Reviews, Testing und Code-Konventionen eingeführt",
      ],
      skills: ["react", "nextjs", "tailwind", "nodejs", "git"],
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
        "Eigenes Buchungssystem für die Online-Surfschule entwickelt, live im Einsatz",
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
      title: "Buchungssystem Online-Surfschule",
      subtitle: "Für die eigene Online-Surfschule gebaut, live im Einsatz",
      status: "live",
      body: [
        "Buchungen, Zahlungen und Inhalte in einem System, das ich als Unternehmer selbst brauchte.",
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
      title: "AI Translator KMU",
      subtitle: "Übersetzer für Geschäftstexte, streamend",
      status: "Uni",
      body: [
        "Geschäftstexte einfügen, die Quellsprache wird erkannt und die Übersetzung läuft live ein. Mit KI-Kennzeichnung nach AI Act und Haftungshinweis.",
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
      title: "Theming-Feature",
      subtitle: "Design von Kursen im LMS konfigurierbar",
      status: "Arbeitsprobe",
      body: [
        "Von den Anforderungen über die Architektur bis zum Rollout eigenständig umgesetzt, abgesichert durch eine CI/CD-Pipeline. Hier gibt es keinen Code und keine Screenshots, nur die Beschreibung.",
      ],
      skills: ["react", "typescript", "ci-cd", "scorm"],
      otherTech: [],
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
      skills: ["react", "typescript", "postgresql"],
      otherTech: ["FastAPI", "LLM"],
      links: [],
      workSample: false,
    },
    {
      slug: "monitoring-dashboard",
      title: "Monitoring Dashboard",
      subtitle: "Echtzeit-Monitoring einer simulierten Industrieturbine",
      status: "Uni",
      body: ["Simulierte Sensordaten fliessen in Echtzeit ins Dashboard."],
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
    title: "Tech-Stack",
    subtitle: "Nach Kategorie",
    hint: "Wähle einen Skill, um die Stationen und Projekte zu sehen, in denen ich ihn eingesetzt habe.",
    usedIn: "eingesetzt in",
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
          { id: "lms-architecture", name: "LMS-Architektur" },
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
    title: "Kontakt aufnehmen",
    subtitle: "Luzern, Schweiz",
    email: "roeske.tobias@gmail.com",
    links: [
      { label: "LinkedIn", href: "https://www.linkedin.com/in/tobias-roeske/" },
      { label: "GitHub", href: "https://github.com/tobiasroeske" },
    ],
  },
  legal: {
    imprint: {
      intro: "Angaben zur Verantwortung für diese Website.",
      sections: [
        {
          title: "Verantwortlich",
          body: ["Tobias Roeske, Luzern, Schweiz"],
        },
        {
          title: "Inhalte und Links",
          body: [
            "Die Inhalte sind sorgfältig erstellt; eine Gewähr für Richtigkeit, Vollständigkeit und Aktualität übernehme ich nicht. Für die Inhalte verlinkter Websites sind deren Betreiber verantwortlich.",
          ],
        },
        {
          title: "Urheberrecht",
          body: [
            "Texte, Bilder und Gestaltung dieser Website gehören, soweit nicht anders angegeben, mir. Eine Weiterverwendung braucht meine Zustimmung.",
          ],
        },
        {
          title: "Kontakt",
          body: ["Am schnellsten per E-Mail:"],
        },
      ],
    },
    privacy: {
      intro:
        "Diese Website setzt keine Cookies und kein Werbe-Tracking ein. Hier steht, welche Daten trotzdem anfallen. Stand: Dezember 2026.",
      sections: [
        {
          title: "Verantwortlich",
          body: ["Tobias Roeske, Luzern, Schweiz"],
        },
        {
          title: "Hosting",
          body: [
            "Die Website liegt bei Vercel Inc. (USA). Beim Aufruf verarbeitet Vercel technisch nötige Daten wie IP-Adresse, Zeitpunkt, aufgerufene Adresse und Browser, um die Seite auszuliefern und vor Angriffen zu schützen. Die Daten können dabei in den USA verarbeitet werden.",
          ],
        },
        {
          title: "Statistik mit Umami",
          body: [
            "Um zu sehen, ob und wie die Website genutzt wird, verwende ich Umami Cloud, einen Dienst von Umami Software, Inc. (USA). Umami setzt keine Cookies. Erfasst werden aufgerufene Seiten, die verweisende Seite, Browser, Betriebssystem, Gerätetyp, Bildschirmgrösse, Sprache und der ungefähre Standort.",
            "Zusätzlich zähle ich einzelne Aktionen: das Herunterladen des CV, das Öffnen einer Case Study und die Nutzung der Suche mit ihren Aktionen. Eingegebene Suchbegriffe werden nicht übertragen.",
            "Die IP-Adresse wird beim Aufruf an Umami übermittelt, um den ungefähren Standort und eine pseudonyme Besuchskennung abzuleiten. In der Statistik erscheint sie nicht. Die Daten können in den USA verarbeitet werden.",
          ],
        },
        {
          title: "Bewerbungslinks",
          body: [
            "Links, die ich mit einer Bewerbung verschicke, können eine Kennung der Firma enthalten, zum Beispiel ?via=firma. Umami erfasst diese Kennung zusammen mit dem Besuch. So sehe ich, ob die Website über den Link geöffnet wurde. Am Inhalt ändert die Kennung nichts, und die Website funktioniert auch ohne sie.",
          ],
        },
        {
          title: "Speicher im Browser",
          body: [
            "Wer das Farbschema umschaltet, speichert diese Wahl im lokalen Speicher des eigenen Browsers. Sie wird nicht übertragen und lässt sich in den Browsereinstellungen löschen.",
          ],
        },
        {
          title: "Kontakt per E-Mail",
          body: [
            "Wer mir schreibt, übermittelt mir Adresse und Inhalt der Nachricht. Ich verwende sie nur, um zu antworten. Mein Postfach liegt bei Google (Gmail).",
          ],
        },
        {
          title: "Rechte",
          body: [
            "Es besteht im Rahmen des anwendbaren Datenschutzrechts ein Recht auf Auskunft, Berichtigung, Löschung und Widerspruch. Beschwerden nimmt in der Schweiz der Eidgenössische Datenschutz- und Öffentlichkeitsbeauftragte (EDÖB) entgegen, in der EU die örtliche Aufsichtsbehörde.",
            "Für Fragen und Anliegen genügt eine E-Mail:",
          ],
        },
      ],
    },
  },
};
