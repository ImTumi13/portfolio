import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Arrow, Scribble } from "@/components/Marks";
import Footer from "@/components/sections/Footer";
import Testimonials from "@/components/sections/Testimonials";
import "@/components/story.css";

export const metadata: Metadata = {
  title: "About Oluwaseun Jephthah",
  description: "From Canva flyers to digital products. Get to know ImLase, a product designer in Lagos, Nigeria.",
};

export default function AboutPage() {
  return (
    <>
      <article className="story">
        <div className="story-intro profile">
          <div>
            <p className="chapter-label">About me</p>
            <h1>Oluwaseun<br/><em>Jephthah</em></h1>
            <p className="body-copy">Most people call me ImLase. I design digital products in Lagos, Nigeria.</p>
            <Link className="inline-link" href="/#work">See my work <Arrow /></Link>
          </div>
          <figure className="paper taped">
            <Image src="/images/portrait.jpg" alt="ImLase in a green polo and cap" width="420" height="560" />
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
              <Link href="/#process" className="inline-link">My process <Arrow /></Link>
            </section>
            <section>
              <h2>Beyond the screen</h2>
              <p>Before UI and UX, I was a nail tech. I used to fit intricate designs onto a fingernail, so I’ve had plenty of practice paying attention to small details.</p>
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
