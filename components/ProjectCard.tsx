import Link from "next/link";
import Image from "next/image";
import type { Project } from "@/data/projects";
import { nexuxMockups } from "@/data/nexux";
import { Arrow } from "./Marks";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <Link href={`/projects/${project.slug}`} className="project-card paper taped">
      {project.slug === "nexux" ? (
        <div className="project-cover flex items-center gap-1">
          {nexuxMockups.map(image => (
            <Image key={image.src} src={image.src} alt={image.alt} width={image.width} height={image.height}
              sizes="(max-width: 640px) 40vw, 180px" className="min-w-0 w-1/2 h-auto" />
          ))}
        </div>
      ) : (
        <div className="project-cover">
          <Image src={project.heroImage} alt="" fill sizes="(max-width: 640px) 80vw, 360px"
            style={project.slug === "enny-cars"
              ? { objectFit: "contain", objectPosition: "center", background: "black" }
              : ["stay-finder", "veebeez", "flyers-and-more"].includes(project.slug)
                ? { objectFit: "contain", objectPosition: "center", background: "var(--paper)" }
                : undefined} />
        </div>
      )}
      <h3>{project.title.split(/ [—-] /)[0]} <Arrow /></h3>
      <p>{project.subtitle}</p>
    </Link>
  );
}
