import Doodle from "@/components/Doodle";
import Lettering from "@/components/Lettering";
import { Arrow, Star, Scribble } from "@/components/Marks";

export default function Hero() {
  return (
    <section className="hero" aria-label="Introduction">
      <Doodle />
      <div className="intro">
        <p className="hello">Hi, I’m Lase.</p>
        <h1 className="artwork">
          <span className="sr-only">Oluwaseun.</span>
          <Lettering />
          <svg aria-hidden="true" className="rays" viewBox="0 0 70 64" fill="currentColor">
            <path d="M45 37 Q47 34 11 9Q3 7 8 15 Q41 40 45 37ZM39 55Q23 49 2 49Q-3 54 4 55Q30 57 39 55ZM62 27 Q65 24 54 3Q48 -3 48 5Q57 26 62 27Z"/>
          </svg>
          <Star className="spark s1"/><Star className="spark s2" />
        </h1>
        <p className="tagline">I design products that feel <em>natural.<Scribble /></em></p>
        <p className="summary">I’m a nail technician and product designer in Lagos, Nigeria. I bring an eye for detail to nail art, websites and apps.</p>
        <div className="actions">
          <a className="button solid" href="#work">See my work <Arrow direction="down" /></a>
          <a className="button hollow" href="#contact">Let’s talk <Arrow /></a>
        </div>
      </div>
      <button className="cover-control replay" type="button" aria-label="Replay handwriting animation">
        <svg width="17" height="17" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 10A8 8 0 1 1 5 17M4 4v6h6" />
        </svg>
        <span>Replay</span>
      </button>
      <a className="scroll-cue" href="#about">
        Scroll to explore
        <svg aria-hidden="true" viewBox="0 0 41 45" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M1 3C27 0 37 21 24 23C13 26 17 8 33 14Q42 18 35 41M28 32L35 42L40 31"/>
        </svg>
      </a>
    </section>
  );
}
