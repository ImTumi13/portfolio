import Reveal from "@/components/Reveal";

type Tool = { name: string; emoji: string };

const TOOLS: Tool[] = [
  { name: "Figma", emoji: "🎨" },
  { name: "Canva", emoji: "✏️" },
  { name: "Framer", emoji: "⚡" },
  { name: "Python", emoji: "🐍" },
  { name: "CapCut", emoji: "🎬" },
];

export default function ToolsExpertise() {
  return (
    <section id="tools" className="px-6 py-20 md:py-28 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <p className="eyebrow">What I Work With</p>
          <h2 className="font-serif-display text-[40px] md:text-[56px] leading-[1.05] mt-4">
            Tools <span className="italic">&amp; Expertise</span>
          </h2>
        </Reveal>
      </div>

      <Reveal delay={150} className="mt-12">
        <div
          className="relative w-full overflow-hidden"
          style={{
            maskImage:
              "linear-gradient(to right, transparent 0, black 6%, black 94%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(to right, transparent 0, black 6%, black 94%, transparent 100%)",
          }}
        >
          <div className="marquee">
            {[...TOOLS, ...TOOLS].map((tool, i) => (
              <div
                key={`${tool.name}-${i}`}
                className="flex-shrink-0 w-[160px] h-[110px] mx-2 rounded-2xl bg-bg-card border border-line flex flex-col items-center justify-center gap-1"
              >
                <span className="text-3xl" aria-hidden>
                  {tool.emoji}
                </span>
                <span className="text-[12px] text-muted">{tool.name}</span>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}