import { z } from "zod";

/**
 * The rules for the site's content: what each item must hold, and everything
 * that is worked out from it. Works on plain data only. It must not read files
 * or import React or Next.js, so that it can be tested on its own.
 */

const text = z.string().trim().min(1);
/** A label with nothing after it, or only spaces, counts as left out. */
const optional = <T extends z.ZodType>(schema: T) =>
  z.preprocess(
    (value) => (value === null || (typeof value === "string" && !value.trim()) ? undefined : value),
    schema.optional(),
  );
const month = z
  .string()
  .regex(/^(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4}$/);
const hidden = z.boolean().default(false);

/** A list in the file. Deleting its last item leaves nothing there, which means an empty list. */
const list = <T extends z.ZodType>(item: T) =>
  z.array(item).nullable().transform((items) => items ?? []);

const projectSchema = z.strictObject({
  title: text,
  role: text,
  place: text,
  from: month,
  to: z.union([z.literal("now"), month]),
  points: z.array(text).min(1),
  tools: optional(text),
  hidden,
});

/** The links that pages ask for by id. */
const linkIds = ["email", "cv", "github", "linkedin", "instagram", "behance"] as const;

/** The links that reach her. Say hello must always show one of these. */
const contactIds: readonly LinkId[] = ["email", "linkedin", "instagram"];

/** The drawings a hobby or trip can choose. components/Drawing.tsx holds the art. */
const drawingNames = [
  "mountains", "yoga", "swimming", "bicycle", "dancing", "sketch",
  "fort", "peaks", "coffee", "villa", "towers", "beach",
] as const;

/** Boarding pass colours. app/globals.css holds the shades. */
const passColours = ["rust", "teal", "navy"] as const;

const linkSchema = z.strictObject({
  id: z.enum(linkIds),
  label: text,
  address: z.string().trim().regex(/^(https:\/\/|mailto:)\S+$/),
  tag: optional(text),
  detail: optional(text),
  hidden,
});

const siteSchema = z.strictObject({
  profile: z.strictObject({
    name: text,
    jobTitle: text,
    betweenJobs: text,
    photoAlt: text,
    origins: text,
    nextStop: text,
    contactLine: text,
  }),
  work: list(
    z.strictObject({ company: text, projects: z.array(projectSchema).min(1), hidden }),
  ),
  journey: list(z.strictObject({ city: text, note: text, hidden })),
  hobbies: list(
    z.strictObject({
      caption: text,
      drawing: optional(z.enum(drawingNames)),
      link: optional(z.enum(linkIds)),
      hidden,
    }),
  ),
  trips: list(
    z.strictObject({
      destination: text,
      country: text,
      line: text,
      drawing: optional(z.enum(drawingNames)),
      hidden,
    }),
  ),
  links: list(linkSchema),
});

type Content = z.infer<typeof siteSchema>;

export type LinkId = (typeof linkIds)[number];
export type SiteLink = { label: string; address: string };

/** A link with a tag, which Say hello shows as a card. */
export type Contact = SiteLink & { tag: string; detail: string };

type DrawingChoice = (typeof drawingNames)[number] | "default";

export type Trip = {
  destination: string;
  country: string;
  line: string;
  drawing: DrawingChoice;
  colour: (typeof passColours)[number];
};

export type Hobby = {
  caption: string;
  drawing: DrawingChoice;
  link?: SiteLink;
};

export type Company = {
  company: string;
  /** Dates and roles, from the oldest project to the newest. */
  summary: string;
  projects: Content["work"][number]["projects"];
};

export type Stop = {
  number: number;
  city: string;
  note: string;
  /** True only for the last stop, where she lives now. */
  isNow: boolean;
};

export type Site = {
  profile: Content["profile"];
  /** What she does now and where, for Home. */
  roleLine: string;
  /** Newest first, as in the file. */
  work: Company[];
  journey: {
    /** Where she is from and where she is now. */
    line: string;
    stops: Stop[];
  };
  hobbies: Hobby[];
  trips: Trip[];
  /** A link that was removed or hidden is not here. */
  links: Partial<Record<LinkId, SiteLink>>;
  /** In the order of the links list. Always holds at least one way to reach her. */
  contacts: Contact[];
};

/**
 * Checks the raw content and returns it ready to show, without hidden items.
 * Throws one error that lists every mistake, naming the item and the fix.
 */
export function buildSite(raw: unknown): Site {
  const result = siteSchema.safeParse(raw);
  if (!result.success) {
    throw contentError(result.error.issues.map((issue) => describeIssue(issue, raw)));
  }

  const { profile, work, journey, hobbies, trips } = result.data;
  const companies = visible(work)
    .map((company) => ({ ...company, projects: visible(company.projects) }))
    .filter((company) => company.projects.length > 0);
  const stops = visible(journey);
  const currentStop = stops.at(-1);
  if (!currentStop) {
    throw contentError(["journey: the site needs at least one stop. Add one, or remove \"hidden\" from one."]);
  }

  const shownLinks = visible(result.data.links);
  const repeated = linkIds.filter((id) => shownLinks.filter((link) => link.id === id).length > 1);
  if (repeated.length > 0) {
    throw contentError(repeated.map((id) => `links: "${id}" is there more than once. Keep one, or hide the others.`));
  }

  if (!shownLinks.some(({ id, tag }) => tag && contactIds.includes(id))) {
    throw contentError([
      `links: the site needs at least one way to contact you. Add or unhide one of: ${contactIds.join(", ")}, and give it a "tag".`,
    ]);
  }

  const links: Site["links"] = Object.fromEntries(
    shownLinks.map(({ id, label, address }) => [id, { label, address }]),
  );

  return {
    profile,
    roleLine: roleLine(profile, companies, currentStop.city),
    work: companies.map(({ company, projects }) => ({ company, projects, summary: summary(projects) })),
    journey: {
      line: `${profile.origins}, now in ${currentStop.city}`.toLowerCase(),
      stops: stops.map((stop, index) => ({
        number: index + 1,
        city: stop.city,
        note: stop.note,
        isNow: stop === currentStop,
      })),
    },
    hobbies: visible(hobbies).map(({ caption, drawing, link }) => ({
      caption,
      drawing: drawing ?? "default",
      link: link && links[link],
    })),
    trips: visible(trips).map(({ destination, country, line, drawing }, index) => ({
      destination,
      country,
      line,
      drawing: drawing ?? "default",
      colour: passColour(index),
    })),
    links,
    contacts: shownLinks.flatMap(({ label, address, tag, detail }) =>
      tag ? [{ label, address, tag, detail: detail ?? shortAddress(address) }] : [],
    ),
  };
}

function visible<T extends { hidden: boolean }>(items: T[]): T[] {
  return items.filter((item) => !item.hidden);
}

function roleLine(profile: Content["profile"], companies: Content["work"], city: string): string {
  for (const { company, projects } of companies) {
    const current = projects.find((project) => project.to === "now");
    if (current) {
      return `${profile.jobTitle} (${current.role}) at ${company}, ${city}`.toLowerCase();
    }
  }
  return `${profile.jobTitle}, ${profile.betweenJobs}, ${city}`.toLowerCase();
}

/** The address as people would write it: without https://, www., mailto: or a closing slash. */
function shortAddress(address: string): string {
  return address.replace(/^(https:\/\/(www\.)?|mailto:)/, "").replace(/\/$/, "");
}

/** Takes the colours in turn, moving on by one every three so that a grid three wide has no stripes. */
function passColour(index: number) {
  return passColours[(index + Math.floor(index / 3)) % passColours.length];
}

/** Projects are newest first, so the last one is where she started. */
function summary(projects: Company["projects"]): string {
  const newest = projects[0];
  const oldest = projects[projects.length - 1];
  const roles = oldest.role === newest.role ? newest.role : `${oldest.role} to ${newest.role}`;
  return `${oldest.from} to ${newest.to}, ${roles.toLowerCase()}`;
}

function contentError(problems: string[]): Error {
  return new Error(
    `content/site.yaml needs fixing, so the site was not updated:\n${problems.map((p) => `  - ${p}`).join("\n")}`,
  );
}

function describeIssue(issue: z.core.$ZodIssue, raw: unknown): string {
  const { place, value } = locate(issue.path, raw);
  if (issue.code === "unrecognized_keys") {
    return `${place}: "${issue.keys.join('", "')}" is not a known detail. Check the spelling, or remove it.`;
  }
  if (value === undefined || value === null || value === "") {
    return `${place} is missing. Add it, following the example above the list.`;
  }
  const field = issue.path.at(-1);
  if (field === "from" || field === "to") {
    const now = field === "to" ? ', or "now"' : "";
    return `${place} is "${value}". Write it like "Jul 2026"${now}.`;
  }
  if (field === "address") return `${place} is "${value}". Start it with "https://" or "mailto:".`;
  if (issue.code === "invalid_value") return `${place} is "${value}". Use one of: ${issue.values.join(", ")}.`;
  if (Array.isArray(value)) return `${place} is empty. Add at least one item.`;
  return `${place} is not in the expected form (${issue.message}).`;
}

/** Turns a path such as work, 0, projects, 1, title into words that name each item. */
function locate(path: PropertyKey[], raw: unknown): { place: string; value: unknown } {
  let value = raw;
  const words: string[] = [];
  for (const key of path) {
    value = (value as Record<PropertyKey, unknown> | null | undefined)?.[key];
    if (typeof key === "number") {
      const item = value as Record<string, unknown> | null;
      const name = item?.company ?? item?.title ?? item?.city ?? item?.caption ?? item?.destination ?? item?.id;
      words.push(name ? `item ${key + 1} (${name})` : `item ${key + 1}`);
    } else {
      words.push(String(key));
    }
  }
  return { place: words.join(" > ") || "the file", value };
}
