import Link from "next/link";
import Image from "next/image";
import type { Project } from "@/data/projects";
import { Arrow } from "./Marks";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <Link href={`/projects/${project.slug}`} className="project-card paper taped">
      <div className="project-cover">
        <Image src={project.heroImage} alt="" fill sizes="(max-width: 640px) 80vw, 360px" />
      </div>
      <h3>{project.title.split(/ [—-] /)[0]} <Arrow /></h3>
      <p>{project.subtitle}</p>
    </Link>
  );
}
