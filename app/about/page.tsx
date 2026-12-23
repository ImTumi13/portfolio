import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Arrow, Scribble } from "@/components/Marks";
import { steps } from "@/data/process";
import Footer from "@/components/sections/Footer";
import Testimonials from "@/components/sections/Testimonials";
import "@/components/story.css";

export const metadata: Metadata = {
  title: "About Oluwaseun Jephthah",
  description: "From Canva flyers to digital products. Get to know Lase, a product designer in Lagos, Nigeria.",
};

export default function AboutPage() {
  return (
    <>
      <article className="story">
        <div className="story-intro profile">
          <div>
            <p className="chapter-label">About me</p>
            <h1>Oluwaseun<br/><em>Jephthah</em></h1>
            <p className="body-copy">Most people call me Lase. I design digital products in Lagos, Nigeria.</p>
            <Link className="inline-link" href="/#work">See my work <Arrow /></Link>
          </div>
          <figure className="paper taped">
            <Image
              src="/images/lase-about.jpg"
              alt="Lase taking a mirror selfie in a black cap, cream polo and jeans"
              width={600}
              height={800}
              sizes="(max-width: 800px) min(58vw, 340px), min(29vw, 340px)"
            />
            <figcaption>Hi, it’s me!</figcaption>
          </figure>
        </div>
        <div className="story-body">
          <aside>
            <h2>What I do</h2>
            <ul>
              {["User research", "Wireframing", "Prototyping", "Design systems", "UI animation", "Brand identity"].map(skill => <li key={skill}>{skill}</li>)}
            </ul>
          </aside>
          <div className="story-text">
            <section>
              <h2>How I got <em>here.<Scribble /></em></h2>
              <p>I was playing around in Canva when I started making flyers for my brother’s business. People saw them and asked if I could make theirs too. I had clients before it occurred to me that design could be a career.</p>
              <p>A friend of mine was a front-end developer. I’d sit with him and my mates while they talked about the apps and websites they were building. Half the time I had no idea what they were talking about. I just knew I cared about how those things looked and felt to use.</p>
              <p>That curiosity took me from graphic design into UI and UX. Now I work on everything from the first sketch of a checkout page to the tools a shop uses to manage its stock.</p>
            </section>
            <section>
              <h2>How I make decisions</h2>
              <p>Can someone work out what to do next? Does the interface feel good to use? Will it solve the problem the business came to me with? I keep coming back to those three questions, especially when there’s a feature I’m tempted to add.</p>
            </section>
            <section id="process" aria-labelledby="process-title">
              <h2 id="process-title">My <em>process.<Scribble /></em></h2>
              <ol className="about-steps">
                {steps.map(([title, description], index) => (
                  <li key={title}>
                    <span className="circled" aria-hidden="true">{index + 1}</span>
                    <div>
                      <h3>{title}</h3>
                      <p>{description}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <Link href="/#process" className="inline-link">See the process in action <Arrow /></Link>
            </section>
            <section>
              <h2>Beyond the screen</h2>
              <p>I started working as a nail technician before I got into UI and UX. Fitting intricate designs onto a fingernail taught me to pay attention to small details.</p>
              <p>Outside work, I’m usually watching anime or listening to music. One Piece is my all-time favourite. As for music, I’ll listen to pretty much any genre.</p>
            </section>
            <Testimonials />
          </div>
        </div>
        <Link className="button solid" href="/#contact">Let’s talk <Arrow /></Link>
      </article>
      <Footer />
    </>
  );
}
