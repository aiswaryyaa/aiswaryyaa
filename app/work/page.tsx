import type { Metadata } from "next";
import { ContentLink } from "@/components/ContentLink";
import { NextLink } from "@/components/NextLink";
import { PageIntro } from "@/components/PageIntro";
import { getSite } from "@/lib/content";
import type { Company } from "@/lib/content/rules";

export const metadata: Metadata = { title: "Work" };

export default function Work() {
  return (
    <>
      <PageIntro title="things i’ve built" line="where i’ve worked and what i worked on, newest first" />
      <div className="work-links">
        <ContentLink id="cv" />
        <ContentLink id="github" />
      </div>
      {getSite().work.map(({ company, summary, projects }) => (
        <section key={`${company} ${summary}`} className="company">
          <h2>{company}</h2>
          <p className="company-summary">{summary}</p>
          <div className="projects">
            {projects.map((project) => (
              <Project key={`${project.title} ${project.from}`} {...project} />
            ))}
          </div>
        </section>
      ))}
      <NextLink after="work" />
    </>
  );
}

function Project({ title, role, place, from, to, points, tools }: Company["projects"][number]) {
  return (
    <article className="project card" aria-label={title}>
      <p className="project-dates">
        {from} to {to}
      </p>
      <h3>{title}</h3>
      <p className="soft">
        {role}, {place}
      </p>
      <ul>
        {points.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
      {tools && <p className="project-tools">{tools}</p>}
    </article>
  );
}
