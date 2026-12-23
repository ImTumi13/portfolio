import Image from "next/image";
import Link from "next/link";
import { Arrow, Scribble } from "@/components/Marks";

const milestones = [
  ["Graphic design", "I started making flyers in Canva for my brother’s business. Then other people began asking me to design theirs."],
  ["Brand identity", "I moved from designing individual pieces to shaping how a whole brand looks and feels, including Nails by Dami."],
  ["Product design", "A friend who builds websites got me curious about interfaces. Now I design how people find a home, order a meal or run an online shop."],
];

export default function AboutMe() {
  return (
    <>
      <section className="chapter about" id="about">
        <div>
          <p className="chapter-label">About me</p>
          <h2>It all started<br/>with a <em>flyer.<Scribble /></em></h2>
          <p className="body-copy">I’m Oluwaseun Jephthah, but you can call me Lase. I’m a product designer in Lagos, Nigeria. My first clients needed flyers. These days I help people turn tricky parts of their business into interfaces their customers can use.</p>
          <Link href="/about" className="inline-link">More about me <Arrow /></Link>
        </div>
        <div className="keepsakes">
          <figure className="snapshot paper">
            <Image src="/images/lase-about.jpg" width={600} height={800} alt="Lase taking a mirror selfie in a black cap, cream polo and jeans" />
            <figcaption>Lase</figcaption>
          </figure>
          <div className="note paper taped">
            <p>So far…</p>
            <dl>
              <div><dt>Years in design</dt><dd>4+</dd></div>
              <div><dt>Projects delivered</dt><dd>7+</dd></div>
              <div><dt>Happy clients</dt><dd>15+</dd></div>
            </dl>
          </div>
        </div>
      </section>
      <section className="chapter" id="journey">
        <p className="chapter-label">Journey</p>
        <h2>How I got <em>here.</em></h2>
        <ol className="journey">
          {milestones.map(([title, text], index) => (
            <li key={title}>
              <span className="circled">0{index + 1}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
