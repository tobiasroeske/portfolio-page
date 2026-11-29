import { z } from "zod";

const text = z.string().trim().min(1);
const slug = z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/);
const texts = z.array(text);

const station = z.object({
  slug,
  role: text,
  org: text,
  period: text,
  bullets: texts,
});

const project = z.object({
  slug,
  title: text,
  subtitle: text,
  status: text,
  body: texts,
  tags: texts,
});

export const contentSchema = z.object({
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
    legalPending: text,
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
    body: texts,
    facts: z.array(z.object({ label: text, value: text })),
  }),
  timeline: z.array(station),
  projects: z.array(project),
  skills: z.object({
    title: text,
    subtitle: text,
    categories: z.array(z.object({ name: text, items: texts })),
  }),
  contact: z.object({ title: text, subtitle: text, email: text }),
});

export type Content = z.infer<typeof contentSchema>;
export type Station = z.infer<typeof station>;
export type Project = z.infer<typeof project>;
