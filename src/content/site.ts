/**
 * All site content. Edit here, then `node src/dev.ts` to preview.
 * Anything marked TODO is placeholder text to replace.
 */

export interface Project {
  title: string;
  year: string;
  summary: string;
  tags: string[];
  url?: string;
}

export interface Link {
  label: string;
  url: string;
}

export const site = {
  name: "Eliot Carlsen",
  domain: "eliotcarlsen.xyz",
  role: "Data engineer",
  location: "TODO: City, State",
  tagline: "I build the pipelines that turn raw signal into numbers people can trust.",
  intro:
    "TODO: A short paragraph about you. What you work on, what you care about, and what you're curious about outside of work.",
  email: "TODO@eliotcarlsen.xyz",
};

export const focusAreas = ["Data pipelines", "Spark", "Airflow", "AWS", "Snowflake", "AI tooling"];

export const projects: Project[] = [
  {
    title: "TODO: Project one",
    year: "2026",
    summary: "One or two sentences on what it is and why it was interesting.",
    tags: ["Spark", "AWS"],
  },
  {
    title: "TODO: Project two",
    year: "2025",
    summary: "One or two sentences on what it is and why it was interesting.",
    tags: ["Airflow", "Python"],
  },
  {
    title: "ezracarlsen.com",
    year: "2026",
    summary: "Moved my brother's photography and writing site off Squarespace to a static build on S3 and CloudFront.",
    tags: ["TypeScript", "AWS"],
    url: "https://www.ezracarlsen.com",
  },
];

export const links: Link[] = [
  { label: "GitHub", url: "https://github.com/eliotcarlsen" },
  { label: "LinkedIn", url: "TODO" },
];
