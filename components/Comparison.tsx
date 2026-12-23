import Image from "next/image";
import { Arrow } from "./Marks";
import styles from "./AppStudy.module.css";

type Props = {
  folder: string;
  screen: readonly [string, string, string];
  eager?: boolean;
  width?: number;
};

export default function Comparison({ folder, screen, eager, width = 1440 }: Props) {
  const [id, name, alt] = screen;
  const base = `/images/${folder}/${id}`;
  return (
    <fieldset className={`paper ${styles.frame}`}>
      <legend className="sr-only">{name}</legend>
      <div className={styles.controls}>
        <span>{name}</span>
        <label><input type="radio" name={id} defaultChecked />Live screen</label>
        <label><input type="radio" name={id} value="wire" />Wireframe</label>
      </div>
      <a href={base + ".jpg"} target="_blank" rel="noreferrer" className={styles.live}>
        <Image src={base + ".jpg"} width={width} height={width * 5 / 8} alt={alt}
          sizes="(max-width: 800px) 86vw, 630px" loading={eager ? "eager" : "lazy"} />
        <span className="sr-only">Open screenshot in a new tab</span><Arrow />
      </a>
      <a href={base + ".svg"} target="_blank" rel="noreferrer" className={styles.wire}>
        <Image src={base + ".svg"} width={960} height={600} alt={"Wireframe of " + name.toLowerCase()} />
        <span className="sr-only">Open wireframe in a new tab</span><Arrow />
      </a>
    </fieldset>
  );
}
