import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/data/projects";
import { Arrow, Scribble } from "./Marks";
import Footer from "./sections/Footer";
import styles from "./Estately.module.css";

const screens = [
  ["home", "Home search", "Location, property type and category fields over a poolside home"],
  ["filters", "Property filters", "Filter drawer with buy or rent, category, maximum price, bedrooms and bathrooms"],
  ["results", "Property listings", "Three-column grid of homes with photos, prices, addresses and room counts"],
] as const;

function Comparison({ index }: { index: number }) {
  const [id, name, alt] = screens[index];
  const base = "/images/estately/" + id;
  return (
    <fieldset className={`paper ${styles.frame}`}>
      <legend className="sr-only">{name}</legend>
      <div className={styles.controls}>
        <span>{name}</span>
        <label><input type="radio" name={id} defaultChecked />Live screen</label>
        <label><input type="radio" name={id} value="wire" />Wireframe</label>
      </div>
      <a href={base + ".jpg"} target="_blank" rel="noreferrer" className={styles.live}>
        <Image src={base + ".jpg"} width={1440} height={900} alt={alt}
          sizes="(max-width: 800px) 86vw, 630px" loading={index === 0 ? "eager" : "lazy"} />
        <span className="sr-only">Open screenshot in a new tab</span><Arrow />
      </a>
      <a href={base + ".svg"} target="_blank" rel="noreferrer" className={styles.wire}>
        <Image src={base + ".svg"} width={960} height={600} alt={"Wireframe of " + name.toLowerCase()} />
        <span className="sr-only">Open wireframe in a new tab</span><Arrow />
      </a>
    </fieldset>
  );
}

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
          <Comparison index={0} />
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
          <Comparison index={1} />
        </section>
        <section className={styles.row}>
          <div>
            <p className="chapter-label">02 · Listings</p>
            <h2>Compare <em>homes.</em></h2>
            <p className="body-copy">{project.overview[2]}</p>
          </div>
          <Comparison index={2} />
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
