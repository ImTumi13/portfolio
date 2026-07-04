import Link from "next/link";

export default function Cta() {
  return (
    <section className="px-6 py-24 md:py-32">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="font-serif-display text-[40px] md:text-[56px] leading-[1.05]">
          Ready to make something <br />
          <span className="italic">worth using?</span>
        </h2>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <Link href="#work" className="pill pill-primary">
            View Projects
            <span aria-hidden>→</span>
          </Link>
          <Link href="#contact" className="pill pill-dark">
            Get in Touch
          </Link>
        </div>
      </div>
    </section>
  );
}