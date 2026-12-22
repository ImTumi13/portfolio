"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Arrow, Scribble, Star } from "../Marks";
import styles from "./HowIWork.module.css";

const steps = [
  ["Listen", "I ask what your customers are trying to do and where they get stuck."],
  ["Sketch", "I map out the steps and sketch a few ways to get there."],
  ["Prototype", "I turn the sketches into screens you can click through, then refine them with your feedback."],
  ["Launch", "I share the design files and work with developers to check the details as they build."],
];

// An illustrated example of the steps, from the brief to the finished screens.
function Sheet({ index, visible }: { index: number; visible: boolean }) {
  return (
    <div className={`paper ${styles.sheet}`} data-visible={visible} aria-hidden="true">
      {index === 0 ? (
        <div className={styles.brief}>
          <Star />
          <strong>Veebeez</strong>
          <span>How can shoppers find what they need?</span>
          <span>How can the team keep track of stock?</span>
        </div>
      ) : index === 1 ? (
        <svg viewBox="0 0 380 255" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
          <path d="M9 22Q190 25 371 21M11 11h37m159 1h31m12 0h29m14-1h24m24 0h26" />
          <path d="M11 36l232-2 1 81-235 2zM254 35l115 1 1 79-116-1z" fill="#f4dfb7" fillOpacity=".54"/>
          <path d="M24 59l99-1M25 68h81M24 91q-5-16 11-14h32q14 4 1 14zM261 57h44M262 67l22-1M187 36l56 78m-56 1 56-81M313 36l57 79m-57-1 56-78"/>
          {[11, 104, 197, 290].map(x => (
            <g key={x} transform={`translate(${x} 155)`}>
              <path d="M0 0l79-1 1 67-81-1zM0 0l80 66M0 65 79 0M0 78l58-1M1 86h28"/>
            </g>
          ))}
          <text x="10" y="143" fill="currentColor" stroke="none" fontSize="24">Hot picks</text>
          <path d="M289 138q43 0 55-31m-10 7 10-8 2 13" />
        </svg>
      ) : (
        <Image src={index === 2 ? "/images/veebeez-storefront.png" : "/images/veebeez-dashboard.png"}
          alt="" fill sizes="(max-width: 760px) 75vw, 420px" />
      )}
    </div>
  );
}

export default function HowIWork() {
  const [active, setActive] = useState(0);
  const timeline = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const items = Array.from(timeline.current!.children);
    const desktop = matchMedia("(min-width: 761px) and (min-height: 601px)");
    function update() {
      if (!desktop.matches) return;
      const reached = items.filter(item => item.getBoundingClientRect().top <= innerHeight * .45);
      setActive(Math.max(0, reached.length - 1));
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const example = (
    <Link href="/projects/veebeez" className={`inline-link ${styles.example}`}>
      See the Veebeez project <Arrow />
    </Link>
  );

  return (
    <section className="chapter" id="process">
      <p className="chapter-label">My process</p>
      <div className={styles.layout}>
        <div className={styles.intro}>
          <h2>From idea to <em>launch.<Scribble /></em></h2>
          <div className={styles.stack}>
            {steps.map(([title], index) => (
              <Sheet key={title} index={index} visible={active >= index} />
            ))}
          </div>
          {example}
        </div>
        <ol className={styles.timeline} ref={timeline}>
          {steps.map(([title, text], index) => (
            <li key={title} data-reached={active >= index}>
              <span className={`circled ${styles.number}`}>{index + 1}</span>
              <h3>{title}</h3>
              <p>{text}</p>
              <Sheet index={index} visible />
            </li>
          ))}
        </ol>
        {example}
      </div>
    </section>
  );
}
