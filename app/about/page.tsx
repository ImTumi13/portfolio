import Link from "next/link";

export default function AboutPage() {
  return (
    <>
      {/* HERO */}
      <section className="px-6 pt-20 pb-20 md:pt-28 md:pb-28">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-[auto_1fr] gap-10 md:gap-16 items-center">
            {/* Portrait */}
            <div className="mx-auto md:mx-0">
              <div className="w-[260px] h-[320px] md:w-[300px] md:h-[380px] rounded-[24px] overflow-hidden bg-bg-card border border-line">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/portrait.jpg"
                  alt="Portrait of Oluwaseun Jephthah"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Name + tagline */}
            <div className="max-w-xl">
              <p className="eyebrow">About Me</p>
              <h1 className="font-serif-display text-[56px] md:text-[80px] leading-[0.98] mt-5">
                Oluwaseun
                <br />
                <span className="italic">Jephthah</span>
              </h1>
              <p className="text-muted text-[17px] md:text-[18px] leading-relaxed mt-8">
                Designer who cares about how things{" "}
                <span className="text-accent font-medium">look</span>, how they{" "}
                <span className="text-accent font-medium">feel</span>, and
                whether they <span className="text-accent font-medium">actually work</span>.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* MY STORY */}
      <section className="px-6 py-20 md:py-28">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-[260px_1fr] gap-10 md:gap-16">
            <div>
              <p className="eyebrow">My Story</p>
              <h2 className="font-serif-display text-[40px] md:text-[52px] leading-[1.05] mt-4">
                How I got <br />
                <span className="italic">here.</span>
              </h2>
            </div>

            <div className="space-y-5 text-muted text-[15.5px] leading-[1.75] max-w-2xl">
              <p>
                It all started with Canva. I was making flyers — first just
                messing around, then helping my brother put together flyers
                for his business. Somehow that turned into actual clients.
                People started asking me to design for them too, and I
                didn&apos;t even realise I was building a skill, let alone a
                career.
              </p>
              <p>
                Around the same time, I had a friend — a front-end developer —
                who kept telling me I needed to learn a real tech skill. And
                honestly, I was curious anyway. I&apos;d sit with my mates
                while they talked about the websites and apps they were
                building, and I&apos;d have absolutely no idea what they
                were talking about. I just knew I liked how things looked
                and felt to use, but not how any of it actually came
                together.
              </p>
              <p>
                Since I was already deep into graphic design, UI/UX felt like
                the natural next step. I picked it because I genuinely enjoy
                designing — and I haven&apos;t looked back since.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PHILOSOPHY */}
      <section className="px-6 py-20 md:py-28 bg-[#0a0a0a]">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-[260px_1fr] gap-10 md:gap-16">
            <div>
              <p className="eyebrow">Philosophy</p>
              <h2 className="font-serif-display text-[40px] md:text-[52px] leading-[1.05] mt-4">
                What drives <br />
                <span className="italic">me.</span>
              </h2>
            </div>

            <div className="space-y-8">
              <div className="grid sm:grid-cols-3 gap-4">
                {[
                  {
                    title: "Usability",
                    body: "Does this actually make sense to use?",
                  },
                  {
                    title: "Aesthetics",
                    body: "Does it look and feel good?",
                  },
                  {
                    title: "Business Impact",
                    body: "Is this solving the problem it's meant to solve?",
                  },
                ].map((card) => (
                  <div key={card.title} className="process-card">
                    <h3 className="font-serif-display text-[22px] mb-2">
                      {card.title}
                    </h3>
                    <p className="text-muted text-[13.5px] leading-relaxed">
                      {card.body}
                    </p>
                  </div>
                ))}
              </div>

              <p className="text-muted text-[15.5px] leading-[1.75] max-w-2xl">
                I don&apos;t design in a vacuum. I go with what the client
                wants and what genuinely works best for their business — my
                job isn&apos;t to impose my taste, it&apos;s to find the
                overlap between what looks great and what performs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* BEYOND THE SCREEN */}
      <section className="px-6 py-20 md:py-28">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-[260px_1fr] gap-10 md:gap-16">
            <div>
              <p className="eyebrow">Beyond the Screen</p>
              <h2 className="font-serif-display text-[40px] md:text-[52px] leading-[1.05] mt-4">
                The person <br />
                <span className="italic">behind it.</span>
              </h2>
            </div>

            <div className="space-y-5 text-muted text-[15.5px] leading-[1.75] max-w-2xl">
              <p>
                Here&apos;s the surprising part: before UI/UX, I was a nail
                tech. Somehow the person who used to do intricate nail art is
                the same person now designing interfaces — different canvas,
                same eye for detail, I guess.
              </p>
              <p>
                Outside of design, I&apos;m big into anime — One Piece is my
                all-time favourite, and honestly, it&apos;s shaped a lot of
                who I am today. I&apos;m also constantly listening to music,
                no fixed genre, as long as it&apos;s good.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* WHY HIRE ME */}
      <section className="px-6 py-20 md:py-28 bg-[#0a0a0a]">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-[260px_1fr] gap-10 md:gap-16">
            <div>
              <p className="eyebrow">Why Hire Me</p>
              <h2 className="font-serif-display text-[40px] md:text-[52px] leading-[1.05] mt-4">
                Design that works <br />
                <span className="italic">as well as it looks.</span>
              </h2>
            </div>

            <ul className="space-y-6 max-w-2xl">
              {[
                "Every decision is grounded in usability — not just what looks good in a mockup, but what genuinely works for a real person in a real context.",
                "Aesthetic quality isn't decoration — it's the difference between a product people trust and one they abandon.",
                "I keep the business goal in view throughout. Beautiful design that doesn't move the needle isn't design — it's art.",
                "I collaborate closely with clients at every stage. You've never handed a finished file and left to figure it out.",
              ].map((quote) => (
                <li key={quote} className="flex gap-4">
                  <span className="quote-tick select-none" aria-hidden>
                    &ldquo;
                  </span>
                  <p className="text-muted text-[15.5px] leading-[1.75]">
                    {quote}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* HOW I WORK */}
      <section className="px-6 py-20 md:py-28">
        <div className="max-w-6xl mx-auto">
          <p className="eyebrow">How I Work</p>
          <h2 className="font-serif-display text-[40px] md:text-[52px] leading-[1.05] mt-4">
            From idea <br />
            <span className="italic">to launch.</span>
          </h2>

          <div className="grid sm:grid-cols-3 gap-4 mt-12">
            {[
              {
                num: "01",
                title: "Discovery & Alignment",
                body: "I start by understanding your goals, users, and constraints. No assumptions — just clear alignment on what we're building and why, before a single screen is designed.",
              },
              {
                num: "02",
                title: "Design & Prototyping",
                body: "I work iteratively, starting with wireframes and moving into high-fidelity, interactive prototypes. You get regular check-ins and can give feedback at every stage, not just at the end.",
              },
              {
                num: "03",
                title: "Handoff & Support",
                body: "I deliver organised, developer-ready design files and documentation and stay involved through implementation — whether that's guiding a development team or building it out myself with AI tools — to make sure the final product matches the vision.",
              },
            ].map((step) => (
              <div key={step.num} className="process-card">
                <p className="process-num">{step.num}</p>
                <h3 className="font-serif-display text-[20px] mb-2 leading-snug">
                  {step.title}
                </h3>
                <p className="text-muted text-[13.5px] leading-relaxed">
                  {step.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="px-6 py-16 md:py-20 bg-[#0a0a0a]">
        <div className="max-w-6xl mx-auto">
          <div className="grid sm:grid-cols-3 gap-12 max-w-2xl">
            {[
              { num: "4+", label: "Years Experience" },
              { num: "7+", label: "Projects Delivered" },
              { num: "15+", label: "Happy Clients" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="font-serif-display text-[56px] md:text-[68px] leading-none">
                  {stat.num}
                </p>
                <p className="text-muted text-[13px] mt-3">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SKILLS + TOOLS */}
      <section className="px-6 py-16 md:py-20">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <p className="eyebrow mb-6">Skills</p>
              <div className="flex flex-wrap gap-2.5">
                {[
                  "Figma",
                  "Prototyping",
                  "Design Systems",
                  "UI Animation",
                  "Wireframing",
                  "User Research",
                ].map((skill) => (
                  <span key={skill} className="chip">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <p className="eyebrow mb-6">Tools &amp; Expertise</p>
              <div className="flex flex-wrap gap-2.5">
                {[
                  "Figma",
                  "FigJam",
                  "Notion",
                  "Maze",
                  "Miro",
                  "Spline",
                  "Lottie",
                ].map((tool) => (
                  <span key={tool} className="chip">
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="px-6 py-24 md:py-32">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-serif-display text-[40px] md:text-[56px] leading-[1.05]">
            Ready to make something <br />
            <span className="italic">worth using?</span>
          </h2>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <Link href="/#work" className="pill pill-primary">
              View Projects
              <span aria-hidden>→</span>
            </Link>
            <Link href="/#contact" className="pill pill-dark">
              Get in Touch
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}