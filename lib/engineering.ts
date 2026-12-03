import path from "path";
import fs from "fs";
import { getMdxContent, MaybeContent } from "./mdx";

export type BuildCategory = "personal" | "fun";

export interface Build {
  title: string;
  category?: BuildCategory;
  description: string;
  /** Thumbnail under public/, 3:2 (720x480). The poster frame when `video` is set. */
  image?: string;
  /** Alt text for the thumbnail, or the label of the video. */
  alt?: string;
  /** Short muted clip under public/, played in place of the thumbnail. */
  video?: string;
  /** "YYYY-MM"; the page lists projects newest first. */
  date: string;
  url: string;
  external: boolean;
  source: string;
}

export function getAllBuildData(): Build[] {
  return JSON.parse(
    fs.readFileSync(
      path.join(process.cwd(), "content", "engineering", "index.json"),
      "utf8"
    )
  );
}

export function getAllSlugs(): string[] {
  const data = getAllBuildData();

  return data.filter((item) => !item.external).map((item) => item.url);
}

export async function getBuil(slug: string): Promise<MaybeContent<Build>> {
  return getMdxContent<Build>("engineering", `${slug}.mdx`);
}
