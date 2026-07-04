const STEPS = [
  {
    num: "01",
    title: "Discovery",
    body: "Goals, users, and constraints first — no design until we agree on what we're solving.",
  },
  {
    num: "02",
    title: "Design & Prototype",
    body: "Wireframes into a high-fidelity, interactive prototype you can click through.",
  },
  {
    num: "03",
    title: "Handoff",
    body: "Clean specs, dev-ready components, and support through build and ship.",
  },
];

export default function HowIWork() {
  return (
    <section className="px-6 py-20 md:py-28">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-[1fr_2fr] gap-10 md:gap-16 items-start">
          <div>
            <p className="eyebrow">How I Work</p>
            <h2 className="font-serif-display text-[40px] md:text-[56px] leading-[1.05] mt-4">
              From idea <br />
              <span className="italic">to launch.</span>
            </h2>
            <p className="text-muted text-[15px] leading-relaxed mt-6 max-w-md">
              Every engagement follows a tight loop: understand the user,
              design the smallest thing that works, then ship and iterate.
            </p>
          </div>

          <div className="grid sm:grid-cols-3 gap-4">
            {STEPS.map((step) => (
              <div key={step.num} className="process-card">
                <p className="process-num">{step.num}</p>
                <h3 className="font-serif-display text-[22px] mb-2">
                  {step.title}
                </h3>
                <p className="text-muted text-[13.5px] leading-relaxed">
                  {step.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}