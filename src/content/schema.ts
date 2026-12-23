import { z } from "zod";

const text = z.string().trim().min(1);
const slug = z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/);
const texts = z.array(text);

const station = z.object({
  slug,
  start: z.string().regex(/^\d{4}-\d{2}$/),
  role: text,
  org: text,
  end: z.union([z.literal("present"), z.string().regex(/^\d{4}-\d{2}$/)]),
  location: text,
  bullets: z.array(text).min(2).max(4),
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
  tags: texts,
  links: z.array(link),
  workSample: z.boolean(),
});

const reservedSlugs = ["about", "education", "skills", "contact", "legal"];

export const contentSchema = z
  .object({
    name: text,
    role: text,
    location: text,
    availability: text,
    meta: z.object({ title: text, description: text }),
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
      legalPending: text,
      links: z.object({ live: text, github: text }),
      groups: z.object({
        start: text,
        timeline: text,
        projects: text,
        skills: text,
        contact: text,
      }),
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
      categories: z.array(z.object({ name: text, items: texts })),
    }),
    contact: z.object({
      title: text,
      subtitle: text,
      email: text,
      links: z.array(z.object({ label: text, href: z.url() })),
    }),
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
      });
    }
  });

export type Content = z.output<typeof contentSchema>;
export type Station = z.infer<typeof station>;
export type Project = z.output<typeof project>;
