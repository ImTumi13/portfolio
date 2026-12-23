import Flyers from "./Flyers";
import Image from "next/image";
import Link from "next/link";
import { Arrow } from "./Marks";
import type { Project } from "@/data/projects";
import Footer from "./sections/Footer";
import Veebeez from "./Veebeez";
import Nexux from "./Nexux";
import StayFinder from "./StayFinder";
import Estately from "./Estately";
import EnnyCars from "./EnnyCars";
import "./story.css";

function Preview({ src, alt, cover = false }: { src: string; alt: string; cover?: boolean }) {
  const illustration = src.endsWith(".svg");
  const visual = (
    <div className={`preview ${cover ? "cover" : ""} ${illustration ? "illustration" : ""}`}>
      <Image src={src} alt={alt} fill sizes={cover ? "(max-width: 760px) 90vw, 540px" : "(max-width: 800px) 90vw, 740px"} />
    </div>
  );
  if (illustration) return visual;
  return (
    <a className="preview-link" href={src} target="_blank" rel="noreferrer" aria-label={`View full-size image of ${alt} in a new tab`}>
      {visual}
      <span><Arrow /></span>
    </a>
  );
}

type Props = { project: Project; previous?: Project; next?: Project };

export default function ProjectCaseStudy({ project, previous, next }: Props) {
  if (project.slug === "flyers-and-more") {
    return <Flyers project={project} previous={previous} />;
  }
  if (project.slug === "veebeez") {
    return <Veebeez project={project} next={next} previous={previous} />;
  }
  if (project.slug === "nexux") {
    return <Nexux project={project} previous={previous} next={next} />;
  }
  if (project.slug === "stay-finder") {
    return <StayFinder project={project} previous={previous} next={next} />;
  }
  if (project.slug === "estately") {
    return <Estately project={project} previous={previous} next={next} />;
  }
  if (project.slug === "enny-cars") {
    return <EnnyCars project={project} previous={previous} next={next} />;
  }

  const [name, detail] = project.title.split(" — ");
  return (
    <>
      <article className="story">
        <div className="story-intro">
          <div>
            <p className="chapter-label">Case study · {project.category}</p>
            <h1>{name}</h1>
            {detail && <p className="descriptor">{detail}</p>}
            <p className="body-copy">{project.subtitle}</p>
          </div>
          <div className="story-cover paper taped">
            <Preview src={project.heroImage} alt={name} cover />
          </div>
        </div>
        <dl className="facts">
          {project.stats.map(stat => (
            <div key={stat.label}><dt>{stat.label}</dt><dd>{stat.value}</dd></div>
          ))}
        </dl>
        <div className="story-body">
          <aside>
            <h2>My role</h2>
            <p>{project.role}</p>
            {project.stack.length > 0 && <ul>{project.stack.map(skill => <li key={skill}>{skill}</li>)}</ul>}
          </aside>
          <div className="story-text">
            <section>
              <h2>The project</h2>
              {project.overview.map(text => <p key={text}>{text}</p>)}
            </section>
            <section>
              <h2>The challenge</h2>
              {project.challenges.map(text => <p key={text}>{text}</p>)}
            </section>
            {project.features.map(feature => (
              <section key={feature.title}>
                <p className="chapter-label">{feature.eyebrow}</p>
                <h2>{feature.title}</h2>
                <p>{feature.body}</p>
                <ul>{feature.bullets.map(item => <li key={item}>{item}</li>)}</ul>
                <Preview src={feature.desktopImage} alt={feature.title} />
              </section>
            ))}
            {project.appCards.length > 0 && (
              <section className="screen-gallery">
                {project.appCards.map(card => (
                  <figure key={card.title}>
                    <Preview src={card.image} alt={card.title} />
                    <figcaption><strong>{card.title}</strong> {card.description}</figcaption>
                  </figure>
                ))}
              </section>
            )}
            {project.designNotes && (
              <section>
                <h2>Design notes</h2>
                <Preview src={project.designNotes.image} alt={project.designNotes.caption} />
                <p>{project.designNotes.caption}</p>
                <ul>{project.designNotes.notes.map(item => <li key={item}>{item}</li>)}</ul>
              </section>
            )}
            {project.highlights?.map(highlight => (
              <section key={highlight.title}>
                <h2>{highlight.title}</h2>
                <p>{highlight.description}</p>
              </section>
            ))}
            <section>
              <h2>The outcome</h2>
              <p>{project.finalThoughts}</p>
              {project.bullets.length > 0 && <ul>{project.bullets.map(text => <li key={text}>{text}</li>)}</ul>}
            </section>
          </div>
        </div>
        <nav className="project-nav" aria-label="Browse case studies">
          {previous && <Link href={`/projects/${previous.slug}`} className="inline-link"><Arrow direction="left"/>{previous.title.split(" — ")[0]}</Link>}
          <Link href="/#work" className="button solid">All work</Link>
          {next && <Link href={`/projects/${next.slug}`} className="inline-link">{next.title.split(" — ")[0]}<Arrow direction="right"/></Link>}
        </nav>
      </article>
      <Footer />
    </>
  );
}
