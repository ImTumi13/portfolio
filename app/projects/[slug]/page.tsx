import { notFound } from "next/navigation";
import ProjectCaseStudy from "@/components/ProjectCaseStudy";
import { getProject, projects } from "@/data/projects";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) notFound();

  const currentIndex = projects.findIndex((item) => item.slug === slug);

  return (
    <ProjectCaseStudy
      project={project}
      previous={currentIndex > 0 ? projects[currentIndex - 1] : undefined}
      next={currentIndex < projects.length - 1 ? projects[currentIndex + 1] : undefined}
    />
  );
}

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const project = getProject((await params).slug);
  if (project) return { title: project.title, description: project.subtitle };
}
