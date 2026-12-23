import Image from "next/image";
import Link from "next/link";
import { collections } from "@/data/flyers";
import type { Project } from "@/data/projects";
import { Arrow } from "./Marks";
import Footer from "./sections/Footer";
import styles from "./Flyers.module.css";

function sectionId(label: string) {
  return label.toLowerCase().replace(/ /g, "-");
}

export default function Flyers({ project, previous }: { project: Project; previous?: Project }) {
  return (
    <>
      <article className="story">
        <header className={styles.heading}>
          <p className="chapter-label">{project.eyebrow}</p>
          <h1>{project.title}</h1>
          <Link href="/#contact" className="inline-link">Discuss a project <Arrow /></Link>
        </header>
        <nav aria-label="Gallery sections" className={styles.index}>
          {collections.map(group => "jump" in group && group.jump &&
            <a key={group.jump} href={`#${sectionId(group.jump)}`}>{group.jump}</a>
          )}
        </nav>
        {collections.map((group, groupIndex) => {
          const { title, layout, images } = group;
          const id = "jump" in group && group.jump ? sectionId(group.jump) : undefined;
          return (
            <section key={title} id={id} className={styles.collection}>
              <h2>{title}</h2>
              <div className={styles[layout]}>
                {images.map(({ src, width, height, alt, caption }, index) => (
                  <figure key={src}>
                    <div className={`paper ${styles.print}`}>
                      <Image src={src} width={width} height={height} alt={alt}
                        loading={groupIndex === 0 && index === 0 ? "eager" : "lazy"}
                        sizes={layout === "feature" ? "(max-width: 1300px) 86vw, 1100px"
                          : layout === "poster" || layout === "signup" ? "(max-width: 1150px) 85vw, 680px"
                        : layout === "identity" && index > 0 ? "(max-width: 900px) 43vw, 260px"
                        : layout === "identity" ? "(max-width: 900px) 86vw, 540px"
                          : layout === "screens" ? "(max-width: 720px) 85vw, 340px"
                          : layout === "logos" ? "(max-width: 720px) 43vw, 340px"
                          : "(max-width: 720px) 90vw, 540px"} />
                    </div>
                    <figcaption>{caption}</figcaption>
                  </figure>
                ))}
              </div>
            </section>
          );
        })}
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
