import { expect, test } from "vitest";
import { buildSite } from "./rules";

const project = (changes = {}) => ({
  title: "a platform", role: "Consultant", place: "Pune", from: "Jan 2024", to: "now", points: ["Built it"], ...changes,
});
const content = (changes = {}) => ({
  profile: { name: "A", jobTitle: "developer", betweenJobs: "open to new roles", photoAlt: "A smiling" },
  work: [{ company: "Acme", projects: [project()] }],
  journey: [{ city: "Pune", note: "First." }, { city: "Oslo", note: "Second." }],
  ...changes,
});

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
  const work = [{ company: "Acme", projects: [project({ tools: null })] }];
  expect(() => buildSite(content({ work }))).not.toThrow();
});

test("at least one visible stop is required", () => {
  expect(() => buildSite(content({ journey: [] }))).toThrow("at least one stop");
});
