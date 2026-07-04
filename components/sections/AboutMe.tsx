import Reveal from "@/components/Reveal";

const SKILLS = [
  "Figma",
  "Prototyping",
  "Design Systems",
  "UI Animation",
  "Wireframing",
  "User Research",
];

const STATS = [
  { num: "4+", label: "Years Experience" },
  { num: "7+", label: "Projects Delivered" },
  { num: "15+", label: "Happy Clients" },
];

export default function AboutMe() {
  return (
    <section id="about" className="px-6 py-20 md:py-28">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-[1fr_1.2fr] gap-10 md:gap-16 items-start">
          {/* Left: title + stats */}
          <div>
            <Reveal>
              <p className="eyebrow">About Me</p>
              <h2 className="font-serif-display text-[44px] md:text-[60px] leading-[1.02] mt-4">
                Designing with <br />
                <span className="italic">intention.</span>
              </h2>
            </Reveal>

            <Reveal delay={150} className="grid grid-cols-3 gap-6 mt-12">
              {STATS.map((stat) => (
                <div key={stat.label}>
                  <p className="font-serif-display text-[48px] md:text-[56px] leading-none">
                    {stat.num}
                  </p>
                  <p className="text-muted text-[12px] mt-2">{stat.label}</p>
                </div>
              ))}
            </Reveal>
          </div>

          {/* Right: bio + skills */}
          <div className="space-y-6">
            <Reveal delay={100}>
              <p className="text-muted text-[15.5px] leading-[1.75] max-w-xl">
                I&apos;m a Product Designer based in Lagos, Nigeria, bridging
                user needs and business goals through thoughtful,
                research-driven design.
              </p>
            </Reveal>

            <Reveal delay={180}>
              <p className="text-muted text-[15.5px] leading-[1.75] max-w-xl">
                My design philosophy is rooted in simplicity — stripping away
                the unnecessary to surface what truly matters. Every interface
                I craft starts with empathy and ends with precision, ensuring
                that the final product is not only beautiful but genuinely
                functional.
              </p>
            </Reveal>

            <Reveal delay={260}>
              <div className="mt-8 max-w-xl">
                <p className="eyebrow mb-4">Skills</p>
                <div className="flex flex-wrap gap-2.5">
                  {SKILLS.map((skill) => (
                    <span key={skill} className="chip">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}