import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/data/projects";

export default function SelectedWork() {
  return (
    <section id="work" className="px-6 py-16 md:py-24">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-end justify-between gap-6 mb-10 md:mb-14">
          <div>
            <p className="eyebrow">Featured</p>
            <h2 className="font-serif-display text-[36px] md:text-[52px] leading-[1.05] mt-3">
              Selected <span className="italic">projects.</span>
            </h2>
          </div>
          <p className="hidden md:block text-muted text-[14px] max-w-xs text-right">
            A handful of products and prototypes designed end-to-end over the
            last few years.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.slug}
              slug={project.slug}
              title={project.title}
              category={project.category}
              description={project.subtitle}
              image={project.heroImage}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
