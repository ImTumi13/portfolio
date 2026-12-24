import WorkCarousel from "@/components/WorkCarousel";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/data/projects";
import { Scribble } from "@/components/Marks";

// A seamless, repeating crest and rounded drops along the edge of the ink.
const crest = "c120 0 170 -13 310 -12s177 20 334 20 201 -14 363 -14 289 6 433 6";
const drips = [
  [16, 5, 48], [148, 11, 100], [242, 5, 35], [351, 8, 81], [560, 7, 97],
  [673, 5, 42], [793, 6, 68], [970, 13, 123], [1052, 6, 47],
  [1207, 7, 82], [1271, 5, 32], [1407, 10, 110],
];

export default function SelectedWork() {
  return (
    <section id="work" className="work-ink" aria-labelledby="work-label" aria-roledescription="carousel">
      <svg className="ink-wave" viewBox="0 0 2880 64" preserveAspectRatio="none" aria-hidden="true">
        <path d={`M0 32 ${crest} ${crest} V64 H0Z`} />
      </svg>
      <div className="ink-splash" aria-hidden="true">
        {Array.from({ length: 11 }, (_, i) => <i key={i} />)}
      </div>
      <div className="chapter">
        <p id="work-label" className="chapter-label">Selected work</p>
        <h2>Things I’ve <em>designed.<Scribble /></em></h2>
      </div>
      <WorkCarousel>
        {projects.map((project, index) => (
          <div className="work-slide" key={project.slug} role="group" aria-roledescription="slide"
            aria-label={`${index + 1} of ${projects.length}`}>
            <ProjectCard project={project} />
          </div>
        ))}
      </WorkCarousel>
      <svg className="ink-drips" viewBox="0 0 1440 140" preserveAspectRatio="none" aria-hidden="true">
        {drips.map(([x, r, h]) => (
          <path key={x} d={`M${x - r - 10} 0 q10 0 10 10 V${h} a${r} ${r} 0 0 0 ${2*r} 0 V10 q0 -10 10 -10Z`} />
        ))}
      </svg>
    </section>
  );
}
