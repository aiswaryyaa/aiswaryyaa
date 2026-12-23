import { buildSite } from "@/lib/content/rules";

/** Made-up content for tests, so that editing content/site.yaml never breaks one. */
export const project = (changes = {}) => ({
  title: "a platform",
  role: "Consultant",
  place: "Pune",
  from: "Jan 2024",
  to: "now",
  points: ["Built it"],
  ...changes,
});

export const content = (changes = {}) => ({
  profile: {
    name: "Asha Rao",
    jobTitle: "developer",
    betweenJobs: "open to new roles",
    photoAlt: "Asha smiling",
    origins: "born in Goa",
    nextStop: "Anywhere warm.",
  },
  work: [{ company: "Acme", projects: [project()] }],
  journey: [
    { city: "Pune", note: "First." },
    { city: "Oslo", note: "Second." },
  ],
  hobbies: [
    { caption: "then cycling", drawing: "bicycle" },
    { caption: "i draw too", drawing: "sketch", link: "behance" },
    { caption: "chess" },
  ],
  links: [
    { id: "cv", label: "see my cv", address: "https://example.com/cv" },
    { id: "github", label: "my code", address: "https://example.com/code" },
    { id: "behance", label: "see my artwork", address: "https://example.com/art" },
  ],
  ...changes,
});

export const site = (changes = {}) => buildSite(content(changes));
