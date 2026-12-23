import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import type { Project, ProjectFeature } from "@/data/projects";
import { Arrow, Star } from "./Marks";
import Footer from "./sections/Footer";
import { Landing, Gallery, DesignFiles } from "./VeebeezGallery";
import styles from "./Veebeez.module.css";

type ScreenProps = {
  src: string;
  title: string;
  description?: string;
  cover?: boolean;
  position?: string;
};

function Screen({ src, title, description, cover = false, position }: ScreenProps) {
  return (
    <figure className={cover ? styles.cover : styles.screen}>
      <a className={styles.window} href={src} target="_blank" rel="noreferrer"
        aria-label={`Open the full ${title} screen in a new tab`}>
        <span className={styles.bar}>
          <span aria-hidden="true" />
          {title}
          <Arrow />
        </span>
        <span className={styles.viewport}>
          <Image src={src} alt={title} fill loading={cover ? "eager" : "lazy"}
            sizes={cover ? "(max-width: 1310px) 84vw, 1100px" : "(max-width: 700px) 86vw, (max-width: 1310px) 41vw, 540px"}
            style={{ objectPosition: position }} />
        </span>
      </a>
      {description && <figcaption>{description}</figcaption>}
    </figure>
  );
}

function Spread({ title, label, children }: { title: string; label?: string; children: ReactNode }) {
  return (
    <div className={styles.spread}>
      <div>
        {label && <p className="chapter-label">{label}</p>}
        <h2>{title}</h2>
      </div>
      <div className={styles.copy}>{children}</div>
    </div>
  );
}

function Points({ items }: { items: string[] }) {
  return <ul className={styles.points}>{items.map(item => <li key={item}>{item}</li>)}</ul>;
}

function Feature({ feature, children }: { feature: ProjectFeature; children: ReactNode }) {
  return (
    <section className={styles.feature}>
      <Spread title={feature.title} label={feature.eyebrow}>
        <p>{feature.body}</p>
        <Points items={feature.bullets} />
      </Spread>
      <div className={styles.pair}>{children}</div>
    </section>
  );
}

export default function Veebeez({ project, previous, next }: {
  project: Project;
  previous?: Project;
  next?: Project;
}) {
  const [name, descriptor] = project.title.split(" — ");
  const [shop, inventory, adjustment] = project.features;
  const [orders, dashboard, overview] = project.appCards;
  const notes = project.designNotes;
  const [role, responsibilities] = project.role.split(" - ");

  return (
    <>
      <article className={`story ${styles.study}`}>
        <header className={styles.intro}>
          <div>
            <p className="chapter-label">Case study · {project.category}</p>
            <h1>{name}<Star /></h1>
            <p className="descriptor">{descriptor}</p>
          </div>
          <div>
            <p>{project.subtitle}</p>
            <div className={styles.actions}>
              <a href={project.url} className="button solid">Visit Veebeez <Arrow /></a>
              <a href="#project" className="inline-link">Explore the project <Arrow direction="down" /></a>
            </div>
          </div>
        </header>

        <Landing />
        <dl className={styles.facts}>
          <div><dt>My role</dt><dd>{role}</dd></div>
          <div><dt>Client</dt><dd>{project.client}</dd></div>
          <div><dt>Timeline</dt><dd>{project.timeline}</dd></div>
          <div><dt>Scope</dt><dd>{project.stats.find(stat => stat.label === "Scope")?.value}</dd></div>
        </dl>

        <section id="project" className={styles.section}>
          <Spread title="The project">
            {project.overview.map(text => <p key={text}>{text}</p>)}
            <p><strong>My role</strong><br />I led {responsibilities}</p>
            <ul className={styles.skills}>{project.stack.map(skill => <li key={skill}>{skill}</li>)}</ul>
          </Spread>
          <Spread title="The challenge">
            {project.challenges.map(text => <p key={text}>{text}</p>)}
          </Spread>
        </section>

        <Gallery />
        <Feature feature={shop}>
          <Screen src={shop.desktopImage} title="Hot picks" position="center 26%"
            description="A featured collection sits beside individual products so shoppers can browse either way." />
          <Screen src={orders.image} title={orders.title} description={orders.description} />
        </Feature>
        <Feature feature={inventory}>
          <Screen src={dashboard.image} title={dashboard.title} description={dashboard.description} />
          <Screen src={overview.image} title={overview.title} description={overview.description} />
        </Feature>
        <Feature feature={adjustment}>
          <Screen src={adjustment.desktopImage} title="Stock adjustment"
            description="The team can compare the current and proposed quantities before confirming a change." />
          {notes && <Screen src={notes.image} title="Inventory status" description={notes.caption} />}
        </Feature>

        <DesignFiles />
        <section className={styles.section}>
          {notes && (
            <Spread title="Design notes">
              {notes.notes.map(note => <p key={note}>{note}</p>)}
              {project.highlights?.map(highlight => (
                <div className={styles.highlight} key={highlight.title}>
                  <h3>{highlight.title}</h3>
                  <p>{highlight.description}</p>
                </div>
              ))}
            </Spread>
          )}
          <Spread title="The outcome">
            <p>{project.finalThoughts}</p>
            <Points items={project.bullets} />
          </Spread>
        </section>

        <nav className={styles.browse} aria-label="Browse case studies">
          {previous && <Link href={`/projects/${previous.slug}`} className="inline-link">
            <Arrow direction="left" />{previous.title.split(" — ")[0]}
          </Link>}
          <Link href="/#work" className="inline-link"><Arrow direction="left" />All work</Link>
          {next && (
            <Link href={`/projects/${next.slug}`} className={styles.next}>
              <span className="paper"><Image src={next.heroImage} alt="" sizes="120px" fill /></span>
              <span>Next project<strong>{next.title.split(" — ")[0]} <Arrow direction="right" /></strong></span>
            </Link>
          )}
        </nav>
      </article>
      <Footer />
    </>
  );
}
