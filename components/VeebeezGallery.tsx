import Image from "next/image";
import { Arrow } from "./Marks";
import styles from "./Veebeez.module.css";

const journeys = [
  ["landing", "Brand homepage", "Beauty gallery below the main navigation and welcome headline", "Portraits in the mobile gallery", "Brand statistics and salon services"],
  ["store", "Beauty store", "Shop Now over a campaign photo, followed by product categories", "Mobile storefront with a Shop Now link", "Category tiles and new arrivals with prices"],
  ["booking", "Appointments", "Service collections beside salon information and the Continue button", "Two-column service collection picker", "Lash services with prices and add buttons"],
  ["academy", "Training academy", "Classroom photo with course search and examples of student work", "Course discovery and categories", "Steps from choosing a course to certification"],
];

function Art({ file, alt, width, height, label, priority = false }: {
  file: string; alt: string; width: number; height: number; label?: string; priority?: boolean;
}) {
  const src = "/images/veebeez/" + file;
  return (
    <a className={styles.art} href={src} target="_blank" rel="noreferrer">
      {label && <span className={styles.bar}><span aria-hidden="true" />{label}<Arrow /></span>}
      <Image src={src} alt={alt} width={width} height={height} unoptimized loading={priority ? "eager" : "lazy"} />
      <span className="sr-only">Open full size in a new tab</span>
    </a>
  );
}

function Wireframe({ id, title }: { id: string; title: string }) {
  return (
    <details className={styles.wire}>
      <summary>{title} wireframe</summary>
      <Art file={id + ".svg"} alt={title + " layout and navigation"} width={960} height={id === "inventory" ? 482 : 600} />
    </details>
  );
}

function Journey({ index }: { index: number }) {
  const [id, title, desktop, first, second] = journeys[index];
  return (
    <section id={id} className={styles.journey} aria-label={title}>
      <div className={styles.devices}>
        <Art file={id + "-desktop.webp"} alt={desktop} width={1920} height={1200} label={title} priority={index === 0} />
        {[first, second].map((alt, i) => (
          <Art key={alt} file={id + "-mobile-" + (i + 1) + ".webp"} alt={alt} width={780} height={1688} />
        ))}
      </div>
      <Wireframe id={id} title={title} />
    </section>
  );
}

export function Landing() {
  return <Journey index={0} />;
}

export function Gallery() {
  return (
    <>
      <section className={styles.feature}>
        <div className={styles.spread}>
          <h2>Shop, book or learn.</h2>
          <p className={styles.copy}>The store opens with a collection, the booking flow starts with a service, and the academy leads with a class in progress. Open a wireframe beneath each set to compare the layout with the finished screens.</p>
        </div>
        {journeys.slice(1).map(([id], i) => <Journey key={id} index={i + 1} />)}
      </section>
      <section className={styles.feature}>
        <div className={styles.spread}>
          <h2>Behind the counter.</h2>
          <p className={styles.copy}>The project switcher lets staff move between parts of the business. In the store, the inventory table puts the stock count beside its reorder threshold so staff can see which products need attention.</p>
        </div>
        <div className={styles.pair}>
          <Art file="admin-login.webp" label="Admin sign-in" alt="Staff login form beside a salon photograph" width={1920} height={964} />
          <Art file="admin-products.webp" label="Products" alt="Product catalogue with the project switcher open" width={1920} height={964} />
        </div>
        <Art file="admin-inventory.webp" label="Stock alerts" alt="Inventory table with tracked items, low stock, sync status and adjustment controls" width={1920} height={964} />
        <Wireframe id="inventory" title="Inventory" />
      </section>
    </>
  );
}

export function DesignFiles() {
  return (
    <section className={styles.feature}>
      <div className={styles.spread}>
        <h2>Inside Figma.</h2>
        <p className={styles.copy}>The working board brings together the colour and type scales, product cards, cart states and page layouts. Select any image to inspect the original at full size.</p>
      </div>
      <Art file="figma-board.webp" label="Working board" alt="Overview of the Veebeez design file and its grouped artboards" width={2400} height={1433} />
      <div className={styles.studies}>
        <div>
          <Art file="figma-tokens.webp" label="Design system" alt="Colour, type and spacing scales" width={2000} height={850} />
          <Art file="figma-components.webp" label="Product cards and cart" alt="Product tile variants, favourites and add-to-cart controls" width={2000} height={1391} />
          <Art file="figma-brand.webp" label="Page explorations" alt="Hero, navigation and footer variations" width={2000} height={2019} />
        </div>
        <Art file="figma-mobile-store.webp" alt="Full mobile store design from category links through product rows to the footer" width={700} height={2539} />
      </div>
      <p className={styles.credit}>Reference screenshots and Figma boards from <a href="https://www.raythedev.com/work/veebeez">Micheal Oluwafemi’s Veebeez case study</a>.</p>
    </section>
  );
}
