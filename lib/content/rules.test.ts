import { expect, test } from "vitest";
import { content, email, project } from "@/tests/content";
import { buildSite } from "./rules";

test("the role line uses the current project and the last stop", () => {
  expect(buildSite(content()).roleLine).toBe("developer (consultant) at acme, oslo");
});

test("a new company at the top takes over once the old role has an end date", () => {
  const work = [
    { company: "Newco", projects: [project({ role: "Lead" })] },
    { company: "Acme", projects: [project({ to: "Dec 2026" })] },
  ];
  expect(buildSite(content({ work })).roleLine).toBe("developer (lead) at newco, oslo");
});

test("between jobs, the role line uses her own words", () => {
  const work = [{ company: "Acme", projects: [project({ to: "Dec 2026" })] }];
  expect(buildSite(content({ work })).roleLine).toBe("developer, open to new roles, oslo");
  expect(buildSite(content({ work: null })).roleLine).toBe("developer, open to new roles, oslo");
});

test("hidden companies, projects and stops are ignored", () => {
  const work = [
    { company: "Secret", hidden: true, projects: [project()] },
    { company: "Acme", projects: [project({ role: "Lead", hidden: true }), project()] },
  ];
  const journey = [{ city: "Pune", note: "First." }, { city: "Oslo", note: "Second.", hidden: true }];
  expect(buildSite(content({ work, journey })).roleLine).toBe("developer (consultant) at acme, pune");
});

test("a mistake names the item and says how to fix it", () => {
  const missing = content({ work: [{ company: "Acme", projects: [project({ title: undefined })] }] });
  expect(() => buildSite(missing)).toThrow("work > item 1 (Acme) > projects > item 1 > title is missing");
  const badDate = content({ work: [{ company: "Acme", projects: [project({ to: "July 2026" })] }] });
  expect(() => buildSite(badDate)).toThrow('to is "July 2026". Write it like "Jul 2026", or "now".');
  const typo = content({ journey: [{ city: "Oslo", note: "Here.", hiden: true }] });
  expect(() => buildSite(typo)).toThrow('journey > item 1 (Oslo): "hiden" is not a known detail');
});

test("an optional detail can be left blank", () => {
  for (const tools of [null, "", " "]) {
    const work = [{ company: "Acme", projects: [project({ tools })] }];
    expect(() => buildSite(content({ work }))).not.toThrow();
  }
});

test("at least one visible stop is required", () => {
  expect(() => buildSite(content({ journey: [] }))).toThrow("at least one stop");
});

test("a mistake lists every problem at once", () => {
  const journey = [{ city: "Pune" }, { note: "Second." }];
  expect(() => buildSite(content({ journey }))).toThrow(/item 1 \(Pune\) > note is missing[\s\S]*item 2 > city is missing/);
});

const stop = (city: string, changes = {}) => ({ city, note: `About ${city}.`, ...changes });
const stopsOf = (journey: unknown[]) => buildSite(content({ journey })).journey.stops;

test("stops are numbered in order and only the last is where she is now", () => {
  expect(stopsOf([stop("Pune"), stop("Oslo")])).toEqual([
    { number: 1, city: "Pune", note: "About Pune.", isNow: false },
    { number: 2, city: "Oslo", note: "About Oslo.", isNow: true },
  ]);
});

test("without its last stop, the one before becomes where she is now", () => {
  const { journey, roleLine } = buildSite(content({ journey: [stop("Pune"), stop("Rome"), stop("Oslo", { hidden: true })] }));
  expect(journey.stops.map(({ city, isNow }) => [city, isNow])).toEqual([["Pune", false], ["Rome", true]]);
  expect(journey.line).toBe("born in goa, now in rome");
  expect(roleLine).toContain("rome");
});

test("hiding a middle stop closes the gap in the numbers", () => {
  const stops = stopsOf([stop("Pune"), stop("Rome", { hidden: true }), stop("Oslo")]);
  expect(stops.map(({ number, city }) => [number, city])).toEqual([[1, "Pune"], [2, "Oslo"]]);
});

test("the same city can be two stops", () => {
  const stops = stopsOf([stop("Pune"), stop("Oslo"), stop("Pune")]);
  expect(stops.map(({ number, city, isNow }) => [number, city, isNow])).toEqual([[1, "Pune", false], [2, "Oslo", false], [3, "Pune", true]]);
});

const workOf = (work: unknown) => buildSite(content({ work })).work;

test("company dates and role range run from its oldest project to its newest", () => {
  const projects = [
    project({ role: "Lead", from: "Mar 2025", to: "now" }),
    project({ role: "Consultant", from: "Jan 2024", to: "Mar 2025" }),
    project({ role: "Intern", from: "Feb 2022", to: "Jan 2024" }),
  ];
  expect(workOf([{ company: "Acme", projects }])[0].summary).toBe("Feb 2022 to now, intern to lead");
  // Without the oldest and newest, both are worked out again.
  const hidden = [{ ...projects[0], hidden: true }, projects[1], { ...projects[2], hidden: true }];
  expect(workOf([{ company: "Acme", projects: hidden }])[0].summary).toBe("Jan 2024 to Mar 2025, consultant");
});

test("a company with nothing to show is left out", () => {
  const work = [{ company: "Acme", projects: [project({ hidden: true })] }, { company: "Newco", projects: [project()] }];
  expect(workOf(work).map(({ company }) => company)).toEqual(["Newco"]);
  expect(workOf(null)).toEqual([]);
});

test("links are found by id, and hidden ones are gone", () => {
  const cv = { id: "cv", label: "see my cv", address: "https://example.com/cv" };
  expect(buildSite(content({ links: [email, cv] })).links.cv).toEqual({ label: cv.label, address: cv.address });
  expect(buildSite(content({ links: [email, { ...cv, hidden: true }] })).links.cv).toBeUndefined();
});

test("a link mistake names the link and says how to fix it", () => {
  const link = (changes: object) => content({ links: [{ id: "cv", label: "see my cv", address: "https://example.com", ...changes }] });
  expect(() => buildSite(link({ address: "example.com/cv" }))).toThrow(
    'links > item 1 (cv) > address is "example.com/cv". Start it with "https://" or "mailto:".',
  );
  expect(() => buildSite(link({ id: "resume" }))).toThrow('id is "resume". Use one of: email, cv, github, linkedin, instagram, behance.');
});

test("two links with the same id are a mistake, unless one is hidden", () => {
  const cv = { id: "cv", label: "see my cv", address: "https://example.com/new" };
  const old = { ...cv, address: "https://example.com/old" };
  expect(() => buildSite(content({ links: [cv, old] }))).toThrow('links: "cv" is there more than once. Keep one, or hide the others.');
  expect(buildSite(content({ links: [email, cv, { ...old, hidden: true }] })).links.cv?.address).toBe(cv.address);
});

const hobbiesOf = (hobbies: unknown, changes = {}) => buildSite(content({ hobbies, ...changes })).hobbies;

test("a hobby without a drawing gets the default one", () => {
  const hobbies = [{ caption: "yoga", drawing: "yoga" }, { caption: "chess" }, { caption: "go", drawing: null }, { caption: "judo", drawing: "" }];
  expect(hobbiesOf(hobbies).map(({ drawing }) => drawing)).toEqual(["yoga", "default", "default", "default"]);
});

test("a hobby uses its link's address, and loses it when the link goes", () => {
  const hobbies = [{ caption: "i draw too", drawing: "sketch", link: "behance" }];
  expect(hobbiesOf(hobbies)[0].link).toEqual({ label: "see my artwork", address: "https://example.com/art" });
  expect(hobbiesOf(hobbies, { links: [email] })[0].link).toBeUndefined();
});

test("hidden hobbies are left out, and the list can be empty", () => {
  expect(hobbiesOf([{ caption: "yoga", hidden: true }, { caption: "chess" }]).map(({ caption }) => caption)).toEqual(["chess"]);
  expect(hobbiesOf(null)).toEqual([]);
});

test("a hobby mistake names the hobby and lists the choices", () => {
  expect(() => hobbiesOf([{ caption: "yoga", drawing: "yogaa" }])).toThrow(
    /hobbies > item 1 \(yoga\) > drawing is "yogaa"\. Use one of: .*\byoga\b/,
  );
  expect(() => hobbiesOf([{ drawing: "yoga" }])).toThrow("hobbies > item 1 > caption is missing");
});

test("dancing has its own drawing", () => {
  expect(hobbiesOf([{ caption: "dancing", drawing: "dancing" }])[0].drawing).toBe("dancing");
});

const trip = (changes = {}) => ({ destination: "Bali", country: "Indonesia", line: "Ubud", ...changes });
const tripsOf = (trips: unknown) => buildSite(content({ trips })).trips;

test("a trip without a drawing gets the default one", () => {
  expect(tripsOf([trip({ drawing: "beach" }), trip()]).map(({ drawing }) => drawing)).toEqual(["beach", "default"]);
});

test("hidden trips are left out, and the list can be empty", () => {
  const trips = [trip({ hidden: true }), trip({ destination: "Rome" })];
  expect(tripsOf(trips).map(({ destination }) => destination)).toEqual(["Rome"]);
  expect(tripsOf(null)).toEqual([]);
});

test("neighbouring trips never share a colour, in one column or three", () => {
  const colours = tripsOf(Array.from({ length: 30 }, () => trip())).map(({ colour }) => colour);
  expect(new Set(colours).size).toBe(3);
  colours.forEach((colour, index) => {
    expect(colour).not.toBe(colours[index + 1]);
    expect(colour).not.toBe(colours[index + 3]);
  });
});

test("a trip mistake names the trip", () => {
  expect(() => tripsOf([trip({ country: undefined })])).toThrow("trips > item 1 (Bali) > country is missing");
});

const contactsOf = (links: unknown) => buildSite(content({ links })).contacts;

test("contacts are the links with a tag, in the order of the list", () => {
  const cv = { id: "cv", label: "see my cv", address: "https://example.com/cv", tag: "for work", detail: "opens in google drive" };
  const github = { id: "github", label: "my code", address: "https://example.com/code" };
  expect(contactsOf([cv, github, email])).toEqual([
    { label: "see my cv", address: cv.address, tag: "for work", detail: "opens in google drive" },
    { label: "email me", address: email.address, tag: "for work", detail: "asha@example.com" },
  ]);
});

test("without its own detail, a contact shows a short address", () => {
  const linkedin = { id: "linkedin", label: "message me", address: "https://www.example.com/in/asha/", tag: "for work" };
  expect(contactsOf([linkedin])[0].detail).toBe("example.com/in/asha");
});

test("the site must keep one way to contact her", () => {
  const cv = { id: "cv", label: "see my cv", address: "https://example.com/cv", tag: "for work" };
  const message = "links: the site needs at least one way to contact you";
  expect(() => contactsOf(null)).toThrow(message);
  expect(() => contactsOf([cv])).toThrow(message);
  expect(() => contactsOf([cv, { ...email, hidden: true }])).toThrow(message);
  expect(() => contactsOf([{ ...email, tag: "" }])).toThrow(message);
  expect(() => contactsOf([email])).not.toThrow();
});
