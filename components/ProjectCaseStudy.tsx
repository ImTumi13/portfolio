import Image from "next/image";
import Link from "next/link";
import type { Project, ProjectFeature } from "@/data/projects";

function BrowserFrame({
  image,
  alt,
  url,
}: {
  image: string;
  alt: string;
  url?: string;
}) {
  return (
    <div className="overflow-hidden rounded-[16px] border border-line-strong bg-[#0a0a0a]">
      <div className="flex h-11 items-center gap-3 border-b border-line bg-[#111] px-4">
        <div className="flex gap-1.5" aria-hidden>
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        </div>
        <div className="mx-auto min-w-0 max-w-[280px] flex-1 rounded-full border border-line bg-[#0a0a0a] px-4 py-1 text-center font-mono text-[10px] text-muted-2">
          <span className="block truncate">{url || "project-preview.local"}</span>
        </div>
        <span className="w-[43px]" aria-hidden />
      </div>
      <div className="relative aspect-[16/10] bg-bg-elev">
        <Image src={image} alt={alt} fill className="object-cover" sizes="(max-width: 768px) 100vw, 760px" />
      </div>
    </div>
  );
}

function PhoneFrame({ image, alt }: { image: string; alt: string }) {
  return (
    <div className="relative overflow-hidden rounded-[28px] border-[5px] border-[#202020] bg-[#0a0a0a] p-1 shadow-2xl">
      <div className="absolute left-1/2 top-1 z-10 h-4 w-20 -translate-x-1/2 rounded-full bg-[#202020]" />
      <div className="relative aspect-[9/18] overflow-hidden rounded-[20px] bg-bg-elev">
        <Image src={image} alt={alt} fill className="object-cover" sizes="220px" />
      </div>
    </div>
  );
}

function FeatureBlock({ feature, projectTitle }: { feature: ProjectFeature; projectTitle: string }) {
  return (
    <article className="space-y-7 border-t border-line pt-12 first:border-t-0 first:pt-0">
      <div>
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">{feature.eyebrow}</p>
        <h2 className="font-serif-display mt-3 text-[36px] leading-tight md:text-[48px]">{feature.title}</h2>
        <p className="mt-5 max-w-2xl text-[15px] leading-[1.8] text-muted">{feature.body}</p>
        {feature.bullets.length > 0 && (
          <ul className="mt-5 list-disc space-y-2 pl-5 text-[14px] leading-relaxed text-muted">
            {feature.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
          </ul>
        )}
      </div>

      {feature.desktopImage && <BrowserFrame image={feature.desktopImage} alt={`${feature.title} desktop view`} url={feature.eyebrow} />}
      {feature.mobileImages.length > 0 && (
        <div className="mx-auto grid max-w-md grid-cols-2 gap-5">
          {feature.mobileImages.map((image) => <PhoneFrame key={image} image={image} alt={`${feature.title} mobile view`} />)}
        </div>
      )}
      {feature.ctaUrl && (
        <a href={feature.ctaUrl} target="_blank" rel="noreferrer" className="pill inline-flex bg-accent text-black hover:bg-[#93c5fd]">
          {feature.ctaLabel || `Visit ${projectTitle}`} <span aria-hidden>↗</span>
        </a>
      )}
    </article>
  );
}

function ScoreRing({ label, value }: { label: string; value: number }) {
  const color = value < 70 ? "#f59e0b" : "#4ade80";
  return (
    <div className="flex items-center gap-3">
      <div className="grid h-14 w-14 place-items-center rounded-full" style={{ background: `conic-gradient(${color} ${value * 3.6}deg, #242424 0deg)` }}>
        <div className="grid h-11 w-11 place-items-center rounded-full bg-[#0a0a0a] text-[12px] text-white">{value}</div>
      </div>
      <span className="text-[12px] text-muted">{label}</span>
    </div>
  );
}

export default function ProjectCaseStudy({ project, previous, next }: { project: Project; previous?: Project; next?: Project }) {
  return (
    <div className="bg-black">
      <section className="px-6 pb-16 pt-20 md:pb-24 md:pt-28">
        <div className="mx-auto max-w-[1200px] text-center">
          <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-muted-2">
            {project.eyebrow}{project.client && ` · ${project.client}`}
          </p>
          <h1 className="mx-auto mt-6 max-w-5xl font-serif-display text-[56px] uppercase leading-[0.95] text-white sm:text-[76px] md:text-[112px]">{project.title}</h1>
          {project.subtitle && <p className="mx-auto mt-6 max-w-xl text-[15px] leading-relaxed text-muted md:text-[17px]">{project.subtitle}</p>}
          <div className="mx-auto mt-14 max-w-6xl text-left md:mt-20">
            <BrowserFrame image={project.heroImage} alt={`${project.title} project preview`} url={project.url} />
          </div>
          {project.stats.length > 0 && (
            <div className="mt-4 grid grid-cols-2 gap-3 text-left md:grid-cols-4">
              {project.stats.map((stat) => (
                <div key={stat.label} className="rounded-[14px] border border-line bg-[#0a0a0a] p-5 md:p-6">
                  <p className="font-serif-display text-[30px] text-white md:text-[38px]">{stat.value}</p>
                  <p className="mt-2 font-mono text-[9px] uppercase tracking-[0.16em] text-muted-2">{stat.label}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="px-6 py-16 md:py-24">
        <div className="mx-auto grid max-w-[1200px] gap-16 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-24">
          <aside className="self-start lg:sticky lg:top-24">
            <p className="font-serif-display text-[30px] leading-tight text-white">{project.title}</p>
            <div className="mt-7 space-y-3 text-[13px] text-muted">
              {project.timeline && <p><strong className="text-white">Timeline</strong><br />{project.timeline}</p>}
              {project.role && <p><strong className="text-white">Role</strong><br />{project.role}</p>}
              {project.client && <p><strong className="text-white">Client</strong><br />{project.client}</p>}
            </div>
            {project.stack.length > 0 && <>
              <div className="my-7 border-t border-line" />
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-2">Stack</p>
              <div className="mt-3 flex flex-wrap gap-2">{project.stack.map((item) => <span key={item} className="rounded-full bg-white px-3 py-1.5 text-[11px] text-black">{item}</span>)}</div>
            </>}
            {project.links.length > 0 && <>
              <div className="my-7 border-t border-line" />
              <div className="space-y-2">{project.links.map((link) => <a key={link.label} href={link.url} target="_blank" rel="noreferrer" className="flex items-center justify-between rounded-lg border border-line px-3 py-3 text-[12px] text-muted transition-colors hover:border-accent hover:text-white">{link.label}<span aria-hidden>↗</span></a>)}</div>
            </>}
          </aside>

          <div className="min-w-0 space-y-20 md:space-y-28">
            {project.overview.length > 0 && <section><h2 className="font-serif-display text-[40px] md:text-[52px]">Project Overview</h2>{project.overview.map((paragraph) => <p key={paragraph} className="mt-6 max-w-3xl text-[16px] leading-[1.85] text-muted">{paragraph}</p>)}</section>}

            {project.appCards.length > 0 && <section className="grid gap-5 sm:grid-cols-2">{project.appCards.map((card) => <article key={card.title}><div className="relative aspect-[4/3] overflow-hidden rounded-[14px] bg-bg-card"><Image src={card.image} alt={card.title} fill className="object-cover" sizes="(max-width: 640px) 100vw, 400px" /></div><h3 className="mt-4 font-serif-display text-[25px]">{card.title}</h3><p className="mt-1 text-[13px] text-muted">{card.description}</p></article>)}</section>}

            {project.metrics && project.metrics.groups.length > 0 && <section className="rounded-[16px] border border-line bg-[#0a0a0a] p-6 md:p-8"><div className="grid gap-8 sm:grid-cols-2">{project.metrics.groups.map((group) => <div key={group.label}><p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-2">{group.label}</p><div className="mt-5 flex flex-wrap gap-5">{group.scores.map((score) => <ScoreRing key={score.label} {...score} />)}</div></div>)}</div>{project.metrics.caption && <p className="mt-8 border-t border-line pt-4 text-[12px] text-muted-2">{project.metrics.caption}</p>}</section>}

            {project.features.length > 0 && <section className="space-y-16 md:space-y-24">{project.features.map((feature) => <FeatureBlock key={feature.title} feature={feature} projectTitle={project.title} />)}</section>}

            {project.highlights && project.highlights.length > 0 && <section className="grid gap-3 sm:grid-cols-2">{project.highlights.map((highlight) => <article key={highlight.title} className="rounded-[14px] border border-line bg-[#0a0a0a] p-6"><h3 className="font-medium text-white">{highlight.title}</h3><p className="mt-3 text-[13px] leading-relaxed text-muted">{highlight.description}</p></article>)}</section>}

            {project.designNotes && <section><div className="relative aspect-[16/8] overflow-hidden rounded-[14px] bg-bg-card"><Image src={project.designNotes.image} alt={project.designNotes.caption} fill className="object-cover" sizes="(max-width: 768px) 100vw, 760px" /></div><p className="mt-3 text-[12px] text-muted-2">{project.designNotes.caption}</p><div className="mt-8 space-y-3">{project.designNotes.notes.map((note) => <div key={note} className="border-t border-line pt-3 text-[12px] text-muted">{note}</div>)}</div></section>}

            {project.challenges.length > 0 && <section><h2 className="font-serif-display text-[40px] md:text-[52px]">Challenges &amp; Solutions</h2><ul className="mt-7 space-y-5 text-[15px] leading-[1.75] text-muted">{project.challenges.map((challenge) => <li key={challenge} className="border-l border-accent pl-5">{challenge}</li>)}</ul></section>}

            {(project.finalThoughts || project.bullets.length > 0) && <section><h2 className="font-serif-display text-[40px] md:text-[52px]">Final Thoughts</h2>{project.finalThoughts && <p className="mt-6 text-[16px] leading-[1.85] text-muted">{project.finalThoughts}</p>}{project.bullets.length > 0 && <ul className="mt-6 list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-muted">{project.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>}</section>}
          </div>
        </div>
      </section>

      {(previous || next) && <nav className="border-t border-line px-6 py-16 md:py-24"><div className="mx-auto grid max-w-[1200px] gap-4 sm:grid-cols-2">{previous ? <Link href={`/projects/${previous.slug}`} className="group rounded-[14px] border border-line bg-[#0a0a0a] p-6 transition-colors hover:border-accent"><p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-2">← Previous project</p><span className="mt-4 inline-block rounded-full border border-line px-2 py-1 font-mono text-[9px] uppercase tracking-wider text-muted-2">{previous.category}</span><p className="mt-4 font-serif-display text-[28px] group-hover:text-accent">{previous.title}</p></Link> : <div />}{next ? <Link href={`/projects/${next.slug}`} className="group relative overflow-hidden rounded-[14px] border border-line bg-[#0a0a0a] p-6 transition-colors hover:border-accent sm:text-right"><p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-2">Next project →</p><span className="mt-4 inline-block rounded-full border border-line px-2 py-1 font-mono text-[9px] uppercase tracking-wider text-muted-2">{next.category}</span><p className="mt-4 font-serif-display text-[28px] group-hover:text-accent">{next.title}</p><div className="pointer-events-none absolute bottom-0 right-0 top-0 hidden w-32 opacity-25 md:block"><Image src={next.heroImage} alt="" fill className="object-cover" sizes="128px" /></div></Link> : <div />}</div></nav>}
    </div>
  );
}
