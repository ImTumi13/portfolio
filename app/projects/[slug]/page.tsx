import { notFound } from "next/navigation";
import Link from "next/link";
import { getProject, projects } from "@/data/projects";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    return (
      <section className="px-6 py-32 md:py-40">
        <div className="max-w-2xl mx-auto text-center">
          <p className="eyebrow">404</p>
          <h1 className="font-serif-display text-[44px] md:text-[60px] leading-tight mt-4">
            Project <span className="italic">not found.</span>
          </h1>
          <p className="text-muted mt-4">
            We couldn&apos;t find that project. It may have moved or been
            renamed.
          </p>
          <Link href="/" className="pill pill-primary mt-8 inline-flex">
            ← Back to Portfolio
          </Link>
        </div>
      </section>
    );
  }

  const currentIndex = projects.findIndex((p) => p.slug === slug);
  const prevProject = currentIndex > 0 ? projects[currentIndex - 1] : null;
  const nextProject =
    currentIndex < projects.length - 1 ? projects[currentIndex + 1] : null;

  return (
    <>
      {/* Header */}
      <section className="px-6 pt-16 pb-12 md:pt-24 md:pb-16">
        <div className="max-w-5xl mx-auto">
          <Link
            href="/#work"
            className="text-[12px] text-muted hover:text-white transition-colors flex items-center gap-1.5"
          >
            <span aria-hidden>←</span>
            <span>Back to Projects</span>
          </Link>

          <div className="mt-10 grid md:grid-cols-[1fr_auto] gap-10 items-end">
            <div>
              <p className="eyebrow mt-2">{project.category}</p>
              <h1 className="font-serif-display text-[44px] md:text-[72px] leading-[1.02] mt-4">
                {project.title}
              </h1>
            </div>

            <div className="flex flex-wrap gap-2.5 max-w-md">
              {project.tags.map((tag) => (
                <span key={tag} className="chip">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Meta row */}
          <div className="grid sm:grid-cols-3 gap-8 mt-12 max-w-3xl">
            <div>
              <p className="eyebrow">Role</p>
              <p className="text-white mt-2 text-[14px]">{project.role}</p>
            </div>
            <div>
              <p className="eyebrow">Duration</p>
              <p className="text-white mt-2 text-[14px]">{project.duration}</p>
            </div>
            <div>
              <p className="eyebrow">Year</p>
              <p className="text-white mt-2 text-[14px]">{project.year}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Hero image */}
      <section className="px-6 pb-16 md:pb-20">
        <div className="max-w-5xl mx-auto">
          <div className="aspect-[16/10] rounded-[18px] overflow-hidden border border-line bg-bg-card">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Body */}
      <section className="px-6 py-12 md:py-20">
        <div className="max-w-3xl mx-auto space-y-16">
          <div>
            <p className="eyebrow">Overview</p>
            <h2 className="font-serif-display text-[32px] md:text-[40px] leading-tight mt-3">
              The <span className="italic">project.</span>
            </h2>
            <p className="text-muted text-[16px] leading-[1.75] mt-6">
              {project.overview}
            </p>
          </div>

          <div>
            <p className="eyebrow">The Problem</p>
            <h2 className="font-serif-display text-[32px] md:text-[40px] leading-tight mt-3">
              What we were <span className="italic">solving.</span>
            </h2>
            <p className="text-muted text-[16px] leading-[1.75] mt-6">
              {project.challenge}
            </p>
          </div>

          <div>
            <p className="eyebrow">The Solution</p>
            <h2 className="font-serif-display text-[32px] md:text-[40px] leading-tight mt-3">
              How we <span className="italic">tackled it.</span>
            </h2>
            <p className="text-muted text-[16px] leading-[1.75] mt-6">
              {project.solution}
            </p>
          </div>

          <div className="card-soft p-8">
            <p className="eyebrow">The Result</p>
            <p className="text-white text-[18px] leading-[1.6] mt-4 font-medium">
              {project.result}
            </p>
          </div>

          {project.link && project.link !== "#" && (
            <div className="flex flex-wrap gap-3 pt-4 border-t border-line">
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="pill pill-primary"
              >
                View Live App
                <span aria-hidden>↗</span>
              </a>
            </div>
          )}
        </div>
      </section>

      {/* Prev / Next */}
      <section className="px-6 py-16 border-t border-line">
        <div className="max-w-5xl mx-auto">
          <div className="grid sm:grid-cols-2 gap-4">
            {prevProject ? (
              <Link
                href={`/projects/${prevProject.slug}`}
                className="group card-soft p-6 hover:bg-bg-card transition-colors"
              >
                <p className="eyebrow">← Previous Project</p>
                <p className="font-serif-display text-[22px] mt-3 group-hover:text-accent transition-colors">
                  {prevProject.title}
                </p>
              </Link>
            ) : (
              <div />
            )}

            {nextProject && (
              <Link
                href={`/projects/${nextProject.slug}`}
                className="group card-soft p-6 hover:bg-bg-card transition-colors sm:text-right"
              >
                <p className="eyebrow">Next Project →</p>
                <p className="font-serif-display text-[22px] mt-3 group-hover:text-accent transition-colors">
                  {nextProject.title}
                </p>
              </Link>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

// Pre-render all project pages at build time
export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}