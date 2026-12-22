import Link from "next/link";
import type { Project } from "@/data/projects";
import { nexusMockups, nexusScreens, screenImages } from "@/data/nexus";
import { Arrow, Scribble } from "./Marks";
import NexusPair from "./NexusPair";
import Footer from "./sections/Footer";
import styles from "./Nexus.module.css";

type Props = { project: Project; previous?: Project; next?: Project };

export default function Nexus({ project, previous, next }: Props) {
  return (
    <>
      <article className={`story ${styles.study}`}>
        <header className={styles.intro}>
          <div>
            <p className="chapter-label">Case study · {project.category}</p>
            <h1>Nexus <em>App<Scribble /></em></h1>
            <p className="body-copy">{project.subtitle}</p>
            <a className="button solid" href="#screens">Explore the screens <Arrow direction="down" /></a>
          </div>
          <NexusPair name="Nexus App" images={nexusMockups} cover />
        </header>

        <dl className="facts">
          {project.stats.map(stat => (
            <div key={stat.label}><dt>{stat.label}</dt><dd>{stat.value}</dd></div>
          ))}
        </dl>

        <section className={styles.context}>
          <div>
            <h2>What belongs on <em>a card?</em></h2>
            <p className={styles.role}>{project.role}</p>
          </div>
          <div className={styles.copy}>
            {[...project.overview, ...project.challenges].map(text => <p key={text}>{text}</p>)}
          </div>
        </section>

        <div className={styles.index} id="screens">
          <nav aria-label="Nexus screens">
            {nexusScreens.map((screen, index) => (
              <a key={screen.id} href={`#${screen.id}`}><span>0{index + 1}</span> {screen.name}</a>
            ))}
          </nav>
          <a className="inline-link" href="/images/nexus/wireframes.pdf" target="_blank" rel="noreferrer">
            Wireframes (PDF) <Arrow />
          </a>
        </div>

        {nexusScreens.map((screen, index) => (
          <section key={screen.id} id={screen.id} className={styles.spread} aria-labelledby={`${screen.id}-title`}>
            <div>
              <p className="chapter-label">0{index + 1} · {screen.name}</p>
              <h2 id={`${screen.id}-title`}>{screen.title}</h2>
              <p className={styles.copy}>{screen.body}</p>
              <dl className={styles.notes}>
                {screen.notes.map(([heading, note]) => (
                  <div key={heading}><dt>{heading}</dt><dd>{note}</dd></div>
                ))}
              </dl>
            </div>
            <NexusPair name={screen.name} images={screenImages(screen)} />
          </section>
        ))}

        <section className={styles.context}>
          <h2>What testing <em>showed.</em></h2>
          <div className={styles.copy}>
            <p>{project.finalThoughts}</p>
            {project.bullets.map(text => <p key={text}>{text}</p>)}
          </div>
        </section>

        <nav className="project-nav" aria-label="Browse case studies">
          {previous && <Link href={`/projects/${previous.slug}`} className="inline-link">
            <Arrow direction="left" />{previous.title.split(" — ")[0]}
          </Link>}
          <Link href="/#work" className="button solid">All work</Link>
          {next && <Link href={`/projects/${next.slug}`} className="inline-link">
            {next.title.split(" — ")[0]}<Arrow direction="right" />
          </Link>}
        </nav>
      </article>
      <Footer />
    </>
  );
}
