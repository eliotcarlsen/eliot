/**
 * All site content. Edit here, then `node src/dev.ts` to preview.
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
  // Leave empty to hide it from the header line.
  location: "",
  tagline: "I build the pipelines that turn raw signal into numbers people can trust.",
  intro:
    "I'm a data engineer at iSpot.tv, where I work on the pipelines behind TV and streaming ad measurement: Spark jobs, Airflow DAGs, and a medallion data lake on AWS that carries impressions from raw files to the numbers clients see. Most of my days go to making that data correct and checkable. Lately I've also been building AI agent tooling that lets those checks run themselves.",
  // Mail for this address won't arrive until email is set up for the domain.
  email: "hello@eliotcarlsen.xyz",
};

export const focusAreas = ["Data pipelines", "Spark", "Airflow", "AWS", "Snowflake", "AI agents"];

export const projects: Project[] = [
  {
    title: "Streaming ad measurement pipelines",
    year: "2026",
    summary:
      "Ingesting and validating streaming-platform impression data through a bronze, silver and gold data lake on AWS, with end-to-end audits that trace each day from raw file to production warehouse.",
    tags: ["Spark", "Airflow", "AWS", "Snowflake"],
  },
  {
    title: "AI agent toolkit for data operations",
    year: "2026",
    summary:
      "A library of 70+ agent skills that run pipeline health checks, coverage audits and reprocessing workflows, so investigations that took an afternoon of queries now come back as one report.",
    tags: ["AI agents", "Python", "Automation"],
  },
  {
    title: "ezracarlsen.com",
    year: "2026",
    summary: "Moved my brother's photography and writing site off Squarespace to a static build on S3 and CloudFront.",
    tags: ["TypeScript", "AWS"],
    url: "https://www.ezracarlsen.com",
  },
];

export const links: Link[] = [{ label: "GitHub", url: "https://github.com/eliotcarlsen" }];
