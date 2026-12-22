"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { NexusImage } from "@/data/nexus";
import { Arrow } from "./Marks";
import styles from "./Nexus.module.css";

type Props = { name: string; images: NexusImage[]; cover?: boolean };

export default function NexusPair({ name, images, cover = false }: Props) {
  const viewer = useRef<HTMLDialogElement>(null);
  const [current, setCurrent] = useState(0);
  const selected = images[current];

  return (
    <div className={cover ? styles.cover : styles.pair}>
      {images.map((image, index) => (
        <a key={image.src} href={image.src} target="_blank" rel="noreferrer"
          className={cover ? "paper taped" : undefined}
          aria-label={`Enlarge ${name} · ${image.label}`}
          onClick={event => {
            if (!viewer.current?.showModal || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
            event.preventDefault();
            setCurrent(index);
            viewer.current.showModal();
          }}>
          <Image src={image.src} alt={image.alt} width={image.width} height={image.height}
            sizes="(max-width: 800px) 42vw, 300px" loading={cover ? "eager" : "lazy"} />
          <span>{image.label}
            <svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
              <path d="M11 3h6v6m0-6-6 6M9 17H3v-6m0 6 6-6" />
            </svg>
          </span>
        </a>
      ))}

      <dialog ref={viewer} className={styles.viewer} aria-label={name}
        onClick={event => { if (event.target === event.currentTarget) viewer.current?.close(); }}
        onKeyDown={event => {
          if (event.key === "ArrowRight") setCurrent(1);
          if (event.key === "ArrowLeft") setCurrent(0);
        }}>
        <div>
          <div className={styles.controls}>
            {images.map((image, index) => (
              <button key={image.src} type="button" aria-pressed={current === index} onClick={() => setCurrent(index)}>
                {image.label}
              </button>
            ))}
            <button type="button" aria-label="Close viewer" onClick={() => viewer.current?.close()}>
              <svg width="20" height="20" viewBox="0 0 20 20" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <path d="M4 4l12 12M16 4 4 16" />
              </svg>
            </button>
          </div>
          <Image src={selected.src} alt={selected.alt} width={selected.width} height={selected.height}
            sizes="(max-width: 800px) 90vw, 700px" />
          <a className="inline-link" href={selected.src} target="_blank" rel="noreferrer">
            Open original {selected.src.endsWith(".svg") ? "SVG" : "PNG"} <Arrow />
          </a>
        </div>
      </dialog>
    </div>
  );
}
