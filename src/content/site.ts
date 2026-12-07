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
    title: "YouTube measurement via Google Ads Data Hub",
    year: "2026",
    summary:
      "Daily ETL that pulls YouTube impression and reach data out of Google Ads Data Hub, lands it in S3 and runs it through the data lake. Included large backfills, coverage audits across GCS and S3, and fixes for under-counted impressions.",
    tags: ["Python", "BigQuery", "AWS", "Spark"],
  },
  {
    title: "Netflix streaming impressions pipeline",
    year: "2026",
    summary:
      "Server-to-server Netflix impression data flowing from S3 through bronze, silver and gold layers into the production warehouse, with a weekly audit that tells late data apart from silent partial loads.",
    tags: ["Spark", "Airflow", "Snowflake"],
  },
  {
    title: "Universal API framework upgrade",
    year: "2026",
    summary:
      "Took iSpot's client-facing PHP API from Symfony 5.4 to 7.4 LTS across two releases, along with Doctrine ORM 3 and PHPUnit 10, reconciling hundreds of commits of drift and getting the full CI suite green.",
    tags: ["PHP", "Symfony", "Doctrine"],
  },
  {
    title: "Data lake medallion layers",
    year: "2025",
    summary:
      "Spark jobs on EMR Serverless that turn raw files into cleaned silver tables and client-ready gold tables, orchestrated by Airflow on MWAA.",
    tags: ["PySpark", "EMR", "Airflow", "Athena"],
  },
  {
    title: "Measurement validation for platform partners",
    year: "2026",
    summary:
      "Cross-checked brand-level impression and reach figures for partner reporting windows, tracing thousands of cells back to source queries and flagging the few that didn't reconcile.",
    tags: ["SQL", "Python", "Validation"],
  },
  {
    title: "AI agent toolkit for data operations",
    year: "2026",
    summary:
      "A library of 70+ agent skills for pipeline health checks, coverage audits, warehouse syncs and reprocessing, so investigations that took an afternoon of queries now come back as one report.",
    tags: ["AI agents", "Python", "Automation"],
  },
];

export const links: Link[] = [{ label: "GitHub", url: "https://github.com/eliotcarlsen" }];
