import type { Content } from "./schema";

export const de: Content = {
  name: "Tobias Roeske",
  role: "Fullstack Developer",
  meta: {
    title: "Tobias Roeske – Fullstack Developer in Luzern",
    description:
      "Portfolio von Tobias Roeske, Fullstack Developer in Luzern: Projekte zum Ausprobieren mit Case Studies, Arbeitsweise und der Weg vom Surfcamp zur Software.",
  },
  ui: {
    cv: "CV als PDF",
    theme: "Theme wechseln",
    legalNav: "Rechtliches",
    imprint: "Impressum",
    privacy: "Datenschutz",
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
          tech: [
            "React",
            "Next.js",
            "Payload CMS",
            "PostgreSQL",
            "Supabase",
            "Docker",
            "PayPal",
          ],
          links: [{ kind: "live", url: "https://laybackresurf.com" }],
        },
        {
          slug: "llm-booking",
          name: "Layback Booking",
          title: "Das Modell liest. Der Code rechnet.",
          body: [
            "Gäste schreiben Anfragen, wie man eben schreibt: durcheinander, mit halben Angaben und Extrawünschen. Ein Sprachmodell macht daraus saubere Daten und einen Antwortentwurf. Preise und freie Betten berechnet normaler Code, denn dort darf niemand raten.",
            "Als Nächstes soll es den Wellenbericht lesen und den Coaches morgens einen Spot vorschlagen. Das Projekt entsteht gerade. Ich nutze es auch, um mein Python auszubauen und mehr Erfahrung mit LLMs in einer echten Anwendung zu sammeln.",
          ],
          tech: ["React", "TypeScript", "PostgreSQL", "FastAPI", "LLM"],
          links: [],
        },
        {
          slug: "ai-translator",
          name: "KI-Übersetzer",
          title: "Ein Absatz passt nicht? Nur den neu.",
          body: [
            "Eine Übersetzung ist selten komplett falsch. Meistens stört ein Absatz. Deshalb kann man hier genau diesen einen neu übersetzen lassen und der Rest bleibt stehen. Der Text läuft live ein, und dass er von einer KI kommt, steht immer dabei.",
            "Entstanden im Studium. Beim Entwickeln läuft das Sprachmodell auf meinem Rechner, online übernimmt ein europäischer Anbieter. Der Wechsel ist eine Einstellung.",
          ],
          tech: [
            "React",
            "Next.js",
            "TypeScript",
            "Supabase",
            "Vercel AI SDK",
            "Mistral",
          ],
          links: [
            {
              kind: "github",
              url: "https://github.com/tobiasroeske/ai-translator-kmu",
            },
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
  contact: {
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
