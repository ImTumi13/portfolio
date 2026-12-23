import Comparison from "./Comparison";
import Link from "next/link";
import type { Project } from "@/data/projects";
import { Arrow, Scribble } from "./Marks";
import Footer from "./sections/Footer";
import styles from "./AppStudy.module.css";

const screens = [
  ["intro", "Discover stays", "Poolside hotel terrace at dusk with Explore Properties and a featured hotel link"],
  ["browse", "Hotel search", "Search, sort and filter controls above hotel cards showing nightly prices and ratings"],
  ["dates", "Hotel details", "Burj Al Arab overview with a video tour, guest reviews, date picker and hotel contact options"],
  ["build", "Itinerary builder", "Trip title and length above three empty days, with a panel for saved hotels"],
] as const;

const flow = [
  ["Discover", "Compare", "stays."],
  ["Check availability", "Choose your", "dates."],
  ["Plan", "Build your", "itinerary."],
];

type Props = { project: Project; previous?: Project; next?: Project };

export default function StayFinder({ project, previous, next }: Props) {
  const [name, descriptor] = project.title.split(" — ");
  return (
    <>
      <article className={`story ${styles.study} ${styles.stay}`}>
        <header className={styles.row}>
          <div>
            <p className="chapter-label">Case study · {descriptor}</p>
            <h1>{name}<Scribble /></h1>
            <p className="body-copy">{project.overview[0]}</p>
            <a className="button solid" href={project.url}>Find your stay <Arrow /></a>
          </div>
          <Comparison folder="stay-finder" width={1280} screen={screens[0]} eager />
        </header>
        <dl className={styles.facts}>
          <div><dt>My role</dt><dd>{project.role}</dd></div>
          <div><dt>Built with</dt><dd>{project.stack[0]}</dd></div>
          <div><dt>Timeline</dt><dd>{project.timeline}</dd></div>
        </dl>
        <nav className={styles.flow} aria-label="Stay finder user flow">
          {flow.map(([step], i) => (
            <a key={step} href={`#${screens[i + 1][0]}`}>0{i + 1} · {step}{i < flow.length - 1 && <Arrow direction="right" />}</a>
          ))}
        </nav>
        {flow.map(([step, heading, emphasis], i) => (
          <section id={screens[i + 1][0]} key={step} className={`${styles.row} ${i % 2 === 0 ? styles.reverse : ""}`}>
            <div>
              <p className="chapter-label">0{i + 1} · {step}</p>
              <h2>{heading} <em>{emphasis}</em></h2>
              <p className="body-copy">{project.overview[i + 1]}</p>
            </div>
            <Comparison folder="stay-finder" width={1280} screen={screens[i + 1]} />
          </section>
        ))}
        <div className={styles.close}>
          <p className="body-copy">{project.finalThoughts}</p>
          <a className="button solid" href={project.url}>Explore Stay finder <Arrow /></a>
        </div>
        <nav className="project-nav" aria-label="Browse case studies">
          {previous && <Link href={`/projects/${previous.slug}`} className="inline-link"><Arrow direction="left" />{previous.title.split(" — ")[0]}</Link>}
          <Link href="/#work" className="button solid">All work</Link>
          {next && <Link href={`/projects/${next.slug}`} className="inline-link">{next.title.split(" — ")[0]}<Arrow direction="right" /></Link>}
        </nav>
      </article>
      <Footer />
    </>
  );
}
