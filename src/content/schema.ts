import { z } from "zod";
import { locales } from "@/i18n/routing";

const text = z.string().trim().min(1);
const slug = z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/);
const texts = z.array(text);

/** Ids of skills from `skills.categories`; existence is checked below. */
const skillRefs = z.array(slug);

const station = z.object({
  slug,
  start: z.string().regex(/^\d{4}-\d{2}$/),
  role: text,
  org: text,
  end: z.union([z.literal("present"), z.string().regex(/^\d{4}-\d{2}$/)]),
  location: text,
  bullets: z.array(text).min(2).max(4),
  skills: skillRefs,
});

const link = z.object({
  kind: z.enum(["live", "github"]),
  url: z.url({ protocol: /^https$/ }),
});

const project = z.object({
  slug,
  title: text,
  subtitle: text,
  status: text,
  body: texts,
  skills: skillRefs,
  /** Technologies shown on the card that are not part of the tech stack. */
  otherTech: texts,
  links: z.array(link),
  workSample: z.boolean(),
});

/** Required blocks of a case study, in display order. */
export const blockIds = [
  "problem",
  "role",
  "stack",
  "decisions",
  "outcome",
] as const;
export type BlockId = (typeof blockIds)[number];

const legalPage = z.object({
  intro: text,
  sections: z.array(z.object({ title: text, body: texts.min(1) })).min(1),
});

/** A text with gaps such as "{when}" that the page fills in. */
const template = (...gaps: string[]) =>
  text.refine((t) => gaps.every((gap) => t.includes(`{${gap}}`)), {
    message: `Must contain ${gaps.map((gap) => `{${gap}}`).join(", ")}`,
  });

const stageProject = <Slug extends string>(id: Slug) =>
  z.object({
    slug: z.literal(id),
    name: text,
    title: text,
    body: texts.min(1),
  });

const choice = z.object({ label: text, options: texts.min(2) });

/** Sample data and texts of the ReSurf demo, one block per step. */
const bookingDemo = z.object({
  title: text,
  hint: text,
  progress: template("step"),
  finished: text,
  back: text,
  when: template("day", "time"),
  slot: z.object({ day: choice, time: choice, next: template("when") }),
  details: z.object({ level: choice, goal: text, goalValue: text, next: text }),
  payment: z.object({
    item: text,
    price: text,
    method: choice,
    next: text,
  }),
  done: z.object({ title: template("when"), body: text, restart: text }),
});

const fact = z.object({ label: text, value: text });

/** Sample data and texts of the Layback Booking demo: one request, three views. */
const inquiryDemo = z.object({
  title: text,
  /** Says that this is a concept with sample data; always visible. */
  badge: text,
  message: text,
  viewsLabel: text,
  read: z.object({
    name: text,
    period: fact,
    guests: fact,
    room: fact,
    level: fact,
  }),
  calculate: z.object({
    name: text,
    beds: fact,
    week: fact,
    total: fact,
    modelDecides: fact,
  }),
  draft: z.object({
    name: text,
    /** Filled from `read.period` and `calculate.total`. */
    reply: template("period", "total"),
    approval: text,
  }),
  /** The next step of the project, not built yet. */
  briefing: z.object({
    title: text,
    badge: text,
    /** Wave, period and wind. */
    conditions: z.tuple([fact, fact, fact]),
    suggestion: text,
  }),
});

const translation = z.object({
  source: text,
  /** "Redo" goes through these; the first one is shown at the start. */
  versions: texts
    .min(2)
    .refine((versions) => new Set(versions).size === versions.length, {
      message: "Versions must differ",
    }),
});

/** Sample data and texts of the AI translator demo. */
const translatorDemo = z.object({
  title: text,
  replay: text,
  sourceLang: z.enum(locales),
  targetLang: z.enum(locales),
  paragraphs: z.tuple([translation, translation, translation]),
  redo: text,
  /** Accessible name of the redo button. */
  redoLabel: template("number"),
  /** Says that the text comes from an AI; always visible. */
  disclosure: text,
  hint: text,
});

const reservedSlugs = ["about", "education", "skills", "contact", "legal"];

export const contentSchema = z
  .object({
    name: text,
    role: text,
    location: text,
    availability: text,
    /** Texts for search engines and link previews; other pages derive theirs. */
    meta: z.object({
      title: text,
      description: text,
      entryDescriptions: z.object({
        education: text,
        skills: text,
        contact: text,
      }),
    }),
    ui: z.object({
      navLabel: text,
      allContent: text,
      cv: text,
      contact: text,
      theme: text,
      legalNav: text,
      imprint: text,
      privacy: text,
      present: text,
      links: z.object({ live: text, github: text }),
      palette: z.object({
        /** Button in the header that opens the palette. */
        open: text,
        /** Name of the overlay for screen readers. */
        dialog: text,
        close: text,
        /** Name of the section on how I work; it has no short name elsewhere. */
        workSection: text,
        journeyKeywords: text,
        search: text,
        results: text,
        noResults: text,
        actions: text,
        switchLocale: text,
        copyEmail: text,
        copied: text,
        copyFailed: text,
        downloadCv: text,
        cvFormat: text,
        newTab: text,
        /** Extra search words that are not displayed. */
        localeKeywords: text,
        themeKeywords: text,
        emailKeywords: text,
        cvKeywords: text,
      }),
      caseStudy: z.object({
        label: text,
        open: text,
        back: text,
        /** Block headings; the MDX texts must use exactly these. */
        blocks: z.object({
          problem: text,
          role: text,
          stack: text,
          decisions: text,
          outcome: text,
        } satisfies Record<BlockId, typeof text>),
      }),
      groups: z.object({
        start: text,
        timeline: text,
        projects: text,
        skills: text,
        contact: text,
      }),
    }),
    /** Sections of the home page, in display order. */
    home: z.object({
      nav: z.object({
        label: text,
        projects: text,
        about: text,
        contact: text,
      }),
      hero: z.object({ title: text, body: text, photoAlt: text }),
      stage: z.object({
        projects: z.tuple([
          stageProject("surfcamp-booking"),
          stageProject("llm-booking"),
          stageProject("ai-translator"),
        ]),
        booking: bookingDemo,
        inquiry: inquiryDemo,
        translator: translatorDemo,
      }),
      work: z.object({ title: text, body: texts.min(1), stack: text }),
      journey: z.object({ title: text, body: texts.min(1) }),
      contact: z.object({ title: text, body: text }),
      region: text,
    }),
    about: z.object({
      title: text,
      subtitle: text,
      interests: text,
      photoAlt: text,
      body: texts,
      facts: z.array(z.object({ label: text, value: text })),
    }),
    education: z.object({
      title: text,
      subtitle: text,
      items: z.array(z.object({ period: text, title: text, org: text })),
    }),
    timeline: z.array(station),
    projects: z.array(project),
    skills: z.object({
      title: text,
      subtitle: text,
      hint: text,
      usedIn: text,
      categories: z.array(
        z.object({
          name: text,
          items: z.array(z.object({ id: slug, name: text })),
        }),
      ),
    }),
    contact: z.object({
      title: text,
      subtitle: text,
      email: text,
      links: z.array(z.object({ label: text, href: z.url() })),
    }),
    legal: z.object({ imprint: legalPage, privacy: legalPage }),
  })
  .superRefine((c, ctx) => {
    c.projects.forEach((p, i) => {
      if (p.workSample && p.links.length > 0) {
        ctx.addIssue({
          code: "custom",
          path: ["projects", i, "links"],
          message: "A work sample must not link to code or a live site",
        });
      }
    });
    const skillIds = new Set<string>();
    c.skills.categories.forEach((category, i) => {
      category.items.forEach((skill, j) => {
        if (skillIds.has(skill.id)) {
          ctx.addIssue({
            code: "custom",
            path: ["skills", "categories", i, "items", j, "id"],
            message: `Skill id "${skill.id}" is already used`,
          });
        }
        skillIds.add(skill.id);
      });
    });
    const seen = new Set(reservedSlugs);
    for (const [key, items] of [
      ["timeline", c.timeline],
      ["projects", c.projects],
    ] as const) {
      items.forEach((item, i) => {
        if (seen.has(item.slug)) {
          ctx.addIssue({
            code: "custom",
            path: [key, i, "slug"],
            message: `Slug "${item.slug}" is reserved or already used`,
          });
        }
        seen.add(item.slug);
        item.skills.forEach((id, j) => {
          if (!skillIds.has(id)) {
            ctx.addIssue({
              code: "custom",
              path: [key, i, "skills", j],
              message: `Unknown skill "${id}"`,
            });
          }
        });
      });
    }
  });

export type Content = z.output<typeof contentSchema>;
export type Station = z.infer<typeof station>;
export type Project = z.output<typeof project>;
export type StageProject = Content["home"]["stage"]["projects"][number];
export type BookingTexts = z.output<typeof bookingDemo>;
export type InquiryTexts = z.output<typeof inquiryDemo>;
export type TranslatorTexts = z.output<typeof translatorDemo>;
