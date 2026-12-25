import { readFileSync } from "node:fs";
import path from "node:path";
import * as runtime from "react/jsx-runtime";
import { evaluateSync } from "@mdx-js/mdx";
import type { Nodes, Root, RootContent } from "mdast";
import type { MDXContent } from "mdx/types";
import type { Locale } from "@/i18n/routing";
import { hasCaseStudy, type CaseStudySlug } from "./case-study-slugs";
import { findEntry, type Entry } from "./entries";
import { getContent } from "./index";
import { blockIds } from "./schema";

export type CaseStudy = {
  /** First paragraph of the problem block as plain text, for the page description. */
  summary: string;
  /** Block titles as found in the text, in display order. */
  blocks: string[];
  /** Titles of the decisions, in display order. */
  decisions: string[];
  /** The text; expects the components `Stack` and `Links`. */
  Body: MDXContent;
};

type Options = { locale: Locale; workSample: boolean };

/** Everything else (code, images, links, other JSX) is refused in a work sample. */
const workSampleNodes = new Set([
  "root",
  "heading",
  "paragraph",
  "text",
  "emphasis",
  "strong",
  "list",
  "listItem",
]);

const isStack = (node: Nodes) => "name" in node && node.name === "Stack";

function assertWorkSample(node: Nodes) {
  if (!workSampleNodes.has(node.type) && !isStack(node)) {
    throw new Error(`"${node.type}" is not allowed in a work sample`);
  }
  if ("children" in node) node.children.forEach(assertWorkSample);
}

const plainText = (node: Nodes): string =>
  "children" in node
    ? node.children.map(plainText).join("")
    : "value" in node
      ? node.value
      : "";

type Section = { title: string; children: RootContent[] };

/** Splits nodes at headings of one level; `lead` is what precedes the first. */
function splitByHeading(nodes: RootContent[], depth: number) {
  const lead: RootContent[] = [];
  const sections: Section[] = [];
  for (const node of nodes) {
    if (node.type === "heading" && node.depth === depth) {
      sections.push({ title: plainText(node), children: [] });
    } else {
      (sections.at(-1)?.children ?? lead).push(node);
    }
  }
  return { lead, sections };
}

function readBlocks(root: Root, locale: Locale) {
  const labels = getContent(locale).ui.caseStudy.blocks;
  const expected = blockIds.map((id) => labels[id]);
  const { lead, sections } = splitByHeading(root.children, 2);
  const titles = sections.map((s) => s.title);
  if (lead.length > 0 || titles.join("\n") !== expected.join("\n")) {
    throw new Error(
      `Expected exactly the blocks ${expected.join(", ")}; found ${titles.join(", ")}`,
    );
  }
  const empty = sections.find((s) => s.children.length === 0);
  if (empty) throw new Error(`Block "${empty.title}" is empty`);

  // The stack comes from the project, so it cannot drift from the card.
  if (!sections[blockIds.indexOf("stack")]!.children.every(isStack)) {
    throw new Error("The stack block may only contain <Stack />");
  }

  const block = sections[blockIds.indexOf("decisions")]!;
  const decisions = splitByHeading(block.children, 3).sections;
  if (decisions.length < 2 || decisions.length > 3) {
    throw new Error(`Expected 2–3 decisions, found ${decisions.length}`);
  }
  if (decisions.some((d) => d.children.length === 0)) {
    throw new Error("Every decision needs a text");
  }
  return {
    summary: plainText(sections[blockIds.indexOf("problem")]!.children[0]!),
    blocks: titles,
    decisions: decisions.map((d) => d.title),
  };
}

/** Compiles one MDX text and throws if a required block is missing. */
export function parseCaseStudy(
  source: string,
  { locale, workSample }: Options,
): CaseStudy {
  let found: Omit<CaseStudy, "Body"> = {
    summary: "",
    blocks: [],
    decisions: [],
  };
  const validate = () => (root: Root) => {
    if (workSample) assertWorkSample(root);
    found = readBlocks(root, locale);
  };
  const { default: Body } = evaluateSync(source, {
    ...runtime,
    remarkPlugins: [validate],
  });
  return { ...found, Body };
}

function readSource(locale: Locale, slug: CaseStudySlug) {
  const dir = path.join(process.cwd(), "src/content/case-studies");
  return readFileSync(path.join(dir, `${slug}.${locale}.mdx`), "utf8");
}

export type CaseStudyHead = {
  title: string;
  subtitle: string;
  tags: string[];
  links: Entry["links"];
  /** The project on the stage, or the stage if the project has no tab there. */
  backHref: string;
};

/** What stands above and inside the text; named like the project on the stage. */
export function getCaseStudyHead(
  locale: Locale,
  slug: CaseStudySlug,
): CaseStudyHead {
  const entry = findEntry(locale, slug)!;
  const staged = getContent(locale).home.stage.projects.find(
    (p) => p.slug === slug,
  );
  return {
    title: staged?.name ?? entry.title,
    subtitle: staged?.title ?? entry.subtitle,
    tags: entry.tags,
    links: entry.links,
    backHref: `/${locale}#${staged ? slug : "projekte"}`,
  };
}

/** The case study of a project, or undefined if the project has none. */
export function getCaseStudy(
  locale: Locale,
  slug: string,
): CaseStudy | undefined {
  if (!hasCaseStudy(slug)) return undefined;
  const project = getContent(locale).projects.find((p) => p.slug === slug);
  if (!project) throw new Error(`Case study "${slug}" has no project`);
  return parseCaseStudy(readSource(locale, slug), {
    locale,
    workSample: project.workSample,
  });
}
