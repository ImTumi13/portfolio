import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/data/projects";
import { Arrow, Scribble } from "./Marks";
import Footer from "./sections/Footer";
import styles from "./EnnyCars.module.css";

type Props = { project: Project; previous?: Project; next?: Project };
const colours = [
  ["Black", "#000000"],
  ["White", "#FFFFFF"],
  ["Red", "#FF0000"],
];

function Print({ src, alt, width, height, label, cover = false }: {
  src: string; alt: string; width: number; height: number; label: string; cover?: boolean;
}) {
  return (
    <a className={`paper ${styles.print} ${cover ? "taped" : ""}`}
      href={src} target="_blank" rel="noreferrer">
      <Image src={src} width={width} height={height} alt={alt}
        loading={cover ? "eager" : "lazy"} sizes="(max-width: 760px) 86vw, 550px" />
      <span>{label}<span className="sr-only"> — open full size in a new tab</span><Arrow /></span>
    </a>
  );
}

export default function EnnyCars({ project, previous, next }: Props) {
  return (
    <>
      <article className={`story ${styles.caseStudy}`}>
        <header className={styles.intro}>
          <div>
            <p className="chapter-label">Case study · {project.category}</p>
            <h1>Enny <em>Cars<Scribble /></em></h1>
            <p className="body-copy">{project.subtitle}</p>
            <a href="#cards" className="button solid">See the business cards <Arrow direction="down" /></a>
          </div>
          <Print src={project.heroImage} width={3408} height={1728} label="Primary logo" cover
            alt="White car silhouette with a red tail light above the Enny Cars wordmark on black." />
        </header>

        <section className={styles.identity}>
          <div>
            <p className="chapter-label">01 · Logo and colour</p>
            <h2>A flash of <em>red.</em></h2>
            {project.overview.map(copy => <p className={styles.copy} key={copy}>{copy}</p>)}
            <ul className={styles.palette} aria-label="Brand colours">
              {colours.map(([name, hex]) => (
                <li key={hex}>
                  <span style={{ backgroundColor: hex }} />
                  {name}<small>{hex}</small>
                </li>
              ))}
            </ul>
          </div>
          <a className={styles.badge} href="/images/enny-cars/badge.png" target="_blank" rel="noreferrer">
            <figure>
              <Image src="/images/enny-cars/badge.png" width="1560" height="1560"
                sizes="(max-width: 760px) 70vw, 360px" alt="Circular black badge with the white car and Enny Cars lettering." />
              <figcaption>Circular badge <Arrow /></figcaption>
            </figure>
            <span className="sr-only">Open full size in a new tab</span>
          </a>
        </section>

        <section id="cards" className={styles.cards}>
          <div className={styles.description}>
            <div>
              <p className="chapter-label">02 · Business cards</p>
              <h2>Front <em>and back.</em></h2>
            </div>
            <p className={styles.copy}>{project.finalThoughts}</p>
          </div>
          <div className={styles.prints}>
            {project.appCards.map(card => (
              <Print key={card.title} label={card.title} src={card.image} alt={card.description}
                width={5400} height={3250} />
            ))}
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
