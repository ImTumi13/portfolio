import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/data/projects";
import { Scribble } from "@/components/Marks";

export default function SelectedWork() {
  return (
    <section className="chapter" id="work">
      <p className="chapter-label">Selected work</p>
      <h2>Things I’ve <em>designed.<Scribble /></em></h2>
      <div className="gallery">
        {projects.map(project => <ProjectCard key={project.slug} project={project} />)}
      </div>
    </section>
  );
}
