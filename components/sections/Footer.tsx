import { email, socials } from "@/data/contact";
import Link from "next/link";
import { Arrow, Star } from "../Marks";
import styles from "./Footer.module.css";

const sections = ["About", "Journey", "Process", "Work", "Contact"];
const mailto = `mailto:${email}`;

export default function Footer({ home = false }: { home?: boolean }) {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.invitation}>
          <h2>{home ? <>Thanks for<br /><em>stopping by.</em></> : <>Have a project<br /><em>in mind?</em></>}</h2>
          <a href={home ? "#main" : mailto} className={styles.circle}>
            <Arrow direction={home ? "up" : "up-right"} />
            {home ? "Back to top" : "Let’s talk"}
          </a>
        </div>

        <div className={styles.directory}>
          <div>
            <a className={styles.email} href={mailto}>{email}</a>
            <p>Product designer in Lagos, Nigeria</p>
          </div>
          <ul className={styles.profiles}>
            {socials.map(({ name, href }) => (
              <li key={name}><a className={styles.social} href={href} target="_blank" rel="noreferrer">{name} <Arrow /></a></li>
            ))}
          </ul>
          <nav aria-label="Footer">
            <Link href={home ? "#main" : "/"}>Home</Link>
            {sections.map(section => (
              <Link key={section} href={`/#${section.toLowerCase()}`}>{section}</Link>
            ))}
          </nav>
        </div>

        <div className={styles.name} aria-hidden="true">
          <svg viewBox="0 0 240 155" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
            <path d="M3 113C68 112 211 3 144 11C91 18 31 146 99 149C141 152 203 100 236 46" />
          </svg>
          Lase
          <div><Star /><Star /><Star /></div>
        </div>

        <div className={styles.credit}>
          <p>© {new Date().getFullYear()} Lase</p>
          {!home && <a href="#main">Back to top <Arrow direction="up" /></a>}
        </div>
      </div>
    </footer>
  );
}
