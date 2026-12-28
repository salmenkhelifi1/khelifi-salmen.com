import Image from "next/image";
import { getProject, type Project, type ProjectStatus } from "@/data/projects";
import { ProjectCardLink } from "@/components/TrackedCta";

export const statusLabel: Record<ProjectStatus, string> = {
  live: "Live",
  "in-development": "In development",
  prototype: "Prototype",
  archived: "Archived",
};

/** Projects as rows: picture, name, one line, status. */
export default function WorkIndex({ slugs, headingLevel = "h3", placement }: { slugs: readonly string[]; headingLevel?: "h2" | "h3"; placement: string }) {
  const Heading = headingLevel;
  const items = slugs.map((slug) => getProject(slug)).filter((item): item is Project => Boolean(item));
  return (
    <ul className="k-index">
      {items.map((project) => (
        <li key={project.slug}>
          <ProjectCardLink
            projectSlug={project.slug}
            projectName={project.title}
            destination={`/projects/${project.slug}`}
            placement={placement}
            captureId={`project-row-${project.slug}`}
            className="k-row"
          >
            {project.heroImage && (
              <span className="k-row-pic">
                <Image src={project.heroImage} alt="" fill sizes="(max-width: 760px) 40vw, 14rem" className="object-cover object-top" />
              </span>
            )}
            <span className="k-row-text">
              <Heading className="text-h3">{project.title}</Heading>
              <span className="k-muted">{project.tagline}</span>
            </span>
            {project.snapshot?.status && <span className="k-row-status" data-status={project.snapshot.status}>{statusLabel[project.snapshot.status]}</span>}
          </ProjectCardLink>
        </li>
      ))}
    </ul>
  );
}
