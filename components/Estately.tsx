import Comparison from "./Comparison";
import Link from "next/link";
import type { Project } from "@/data/projects";
import { Arrow, Scribble } from "./Marks";
import Footer from "./sections/Footer";
import styles from "./AppStudy.module.css";

const screens = [
  ["home", "Home search", "Location, property type and category fields over a poolside home"],
  ["filters", "Property filters", "Filter drawer with buy or rent, category, maximum price, bedrooms and bathrooms"],
  ["results", "Property listings", "Three-column grid of homes with photos, prices, addresses and room counts"],
] as const;

type Props = { project: Project; previous?: Project; next?: Project };

export default function Estately({ project, previous, next }: Props) {
  const [name, descriptor] = project.title.split(" — ");
  return (
    <>
      <article className={`story ${styles.study}`}>
        <header className={styles.row}>
          <div>
            <p className="chapter-label">Case study · {descriptor}</p>
            <h1>{name}<Scribble /></h1>
            <p className="body-copy">{project.overview[0]}</p>
            <a className="button solid" href={project.url}>Explore Estately <Arrow /></a>
          </div>
          <Comparison folder="estately" screen={screens[0]} eager />
        </header>
        <dl className={styles.facts}>
          <div><dt>My role</dt><dd>{project.role}</dd></div>
          <div><dt>Built with</dt><dd>{project.stack[0]}</dd></div>
          <div><dt>Timeline</dt><dd>{project.timeline}</dd></div>
        </dl>
        <section className={`${styles.row} ${styles.reverse}`}>
          <div>
            <p className="chapter-label">01 · Search</p>
            <h2>Narrow the <em>search.</em></h2>
            <p className="body-copy">{project.overview[1]}</p>
          </div>
          <Comparison folder="estately" screen={screens[1]} />
        </section>
        <section className={styles.row}>
          <div>
            <p className="chapter-label">02 · Listings</p>
            <h2>Compare <em>homes.</em></h2>
            <p className="body-copy">{project.overview[2]}</p>
          </div>
          <Comparison folder="estately" screen={screens[2]} />
        </section>
        <div className={styles.close}>
          <p className="body-copy">{project.finalThoughts}</p>
          <a className="button solid" href={project.url}>Explore Estately — Find your next home <Arrow /></a>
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
