import SectionTitle from "@/components/SectionTitle";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/data/projects";

export const metadata = { title: "Projects" };

export default function Projects() {
  return (
    <div className="container page">
      <SectionTitle title="Projects">
        Things I have built, with the code on GitHub and a live demo where one exists.
      </SectionTitle>
      <div className="grid-cards">
        {projects.map((p) => (
          <ProjectCard key={p.title} {...p} />
        ))}
      </div>
    </div>
  );
}
