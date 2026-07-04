import Reveal from "@/components/Reveal";

export default function Testimonials() {
  return (
    <section id="testimonials" className="px-6 py-20 md:py-28">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <p className="eyebrow">Testimonials</p>
          <h2 className="font-serif-display text-[40px] md:text-[56px] leading-[1.05] mt-4">
            What <span className="italic">clients say.</span>
          </h2>
        </Reveal>

        <Reveal delay={150} className="mt-10 max-w-3xl">
          <article className="card-soft p-8 md:p-10">
            <span className="inline-flex items-center px-3 py-1.5 rounded-full border border-line-strong text-[10px] tracking-[0.18em] uppercase font-mono text-muted">
              Nails By Dami
            </span>

            <div className="flex gap-3 mt-7">
              <span className="quote-tick select-none" aria-hidden>
                &ldquo;
              </span>
              <p className="text-muted text-[16px] md:text-[17px] leading-[1.7] italic">
                Working with Tumi was an absolute game-changer for my brand. He
                didn&apos;t just design a logo — he gave Nails by Dami an
                identity. Every visual element communicates exactly who we
                are: premium, polished, and unforgettable. I&apos;ve received
                countless compliments on the branding, and my clients feel the
                difference the moment they interact with us.
              </p>
            </div>

            <div className="hairline mt-8 pt-6">
              <p className="font-mono text-white text-[12px] tracking-[0.18em] uppercase">
                Kareem Hammed
              </p>
              <p className="text-muted-2 text-[11px] tracking-[0.22em] uppercase font-mono mt-1">
                Business Owner, Nails By Dami
              </p>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}