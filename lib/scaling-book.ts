import path from "path";
import fs from "fs";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { MDXRemote } from "next-mdx-remote";
import { serialize } from "next-mdx-remote/serialize";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import { bodyOf } from "./mdx";
import { isPlaceholder } from "./site";

/** A chapter rendered to HTML at build time. */
export interface ChapterContent {
  metadata: Chapter;
  html: string;
  /** The body is only a placeholder ("Coming soon."); see lib/site.ts. */
  placeholder?: boolean;
}

export interface Chapter {
  slug: string;
  title: string;
  description: string;
  date: string;
  order: number;
}

const CONTENT_DIR = path.join(process.cwd(), "content", "writing", "scaling-book");

export function getChapterManifest(): Chapter[] {
  const manifestPath = path.join(CONTENT_DIR, "index.json");
  if (!fs.existsSync(manifestPath)) {
    return [];
  }
  return JSON.parse(fs.readFileSync(manifestPath, "utf8"));
}

export function getChapterSlugs(): string[] {
  return getChapterManifest().map((c) => c.slug);
}

// Scaling Book chapters are math-heavy (LaTeX via $...$ and $$...$$), so this
// serializer uses remark-math + rehype-katex. Other writing posts use `$` for
// currency, so we deliberately scope KaTeX to this route only via this fn.
//
// The chapter is rendered to HTML here, at build time, and the page inserts
// that HTML as is. Sending the compiled MDX instead made the browser download
// it (0.3 to 2 MB per chapter, mostly KaTeX markup written as JavaScript) and
// rebuild every equation element just to reproduce the same page.
export async function getChapter(slug: string): Promise<ChapterContent | undefined> {
  const filePath = path.join(CONTENT_DIR, `${slug}.mdx`);
  if (!fs.existsSync(filePath)) {
    return undefined;
  }
  const content = fs.readFileSync(filePath, "utf8");
  const source = await serialize(content, {
    parseFrontmatter: true,
    mdxOptions: {
      // Chapters are plain Markdown written in Obsidian, not MDX. As MDX,
      // `TPU{0, 0}` loses its braces (next-mdx-remote deletes expressions) and
      // a stray `<` or `{` fails the build.
      format: "md",
      development: false,
      remarkPlugins: [remarkGfm, remarkMath],
      rehypePlugins: [rehypeKatex],
    },
  });

  const html = renderToStaticMarkup(
    createElement(MDXRemote, { compiledSource: source.compiledSource, scope: {}, frontmatter: {} })
  );

  return {
    metadata: source.frontmatter as unknown as Chapter,
    html,
    placeholder: isPlaceholder(bodyOf(content)),
  };
}
