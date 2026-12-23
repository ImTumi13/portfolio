import Image from "next/image";
import Link from "next/link";
import { collections } from "@/data/flyers";
import type { Project } from "@/data/projects";
import { Arrow } from "./Marks";
import Footer from "./sections/Footer";
import styles from "./Flyers.module.css";

export default function Flyers({ project, previous }: { project: Project; previous?: Project }) {
  return (
    <>
      <article className="story">
        <header className={styles.heading}>
          <p className="chapter-label">{project.eyebrow}</p>
          <h1>{project.title}</h1>
          <Link href="/#contact" className="inline-link">Discuss a project <Arrow /></Link>
        </header>
        {collections.map(({ title, layout, images }) => (
          <section key={title} className={styles.collection}>
            <h2>{title}</h2>
            <div className={styles[layout]}>
              {images.map(({ src, width, height, alt, caption }) => (
                <figure key={src}>
                  <div className={`paper ${styles.print}`}>
                    <Image src={src} width={width} height={height} alt={alt}
                      loading={layout === "feature" ? "eager" : "lazy"}
                      sizes={layout === "feature" ? "(max-width: 1300px) 86vw, 1100px"
                        : layout === "logos" ? "(max-width: 720px) 43vw, 340px"
                        : "(max-width: 720px) 90vw, 540px"} />
                  </div>
                  <figcaption>{caption}</figcaption>
                </figure>
              ))}
            </div>
          </section>
        ))}
        <nav className="project-nav" aria-label="Browse projects">
          {previous && <Link className="inline-link" href={`/projects/${previous.slug}`}>
            <Arrow direction="left" />{previous.title.split(" — ")[0]}
          </Link>}
          <Link className="button solid" href="/#work">All work</Link>
          <a className="inline-link" href="#main">Back to top <Arrow direction="up" /></a>
        </nav>
      </article>
      <Footer />
    </>
  );
}
