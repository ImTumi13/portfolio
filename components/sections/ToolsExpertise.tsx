const tools = [
  ["Figma", "Interfaces"],
  ["FigJam", "Workshops"],
  ["Notion", "Notes"],
  ["Miro", "Planning"],
  ["Framer", "Websites"],
  ["Canva", "Graphics"],
  ["Affinity", "Graphic design"],
  ["CapCut", "Video editing"],
];

export default function ToolsExpertise() {
  return (
    <section className="chapter" id="tools">
      <p className="chapter-label">On my desk</p>
      <h2>My everyday <em>tools.</em></h2>
      <ul className="tools">
        {tools.map(([name, use]) => (
          <li key={name} className="paper">
            <span className={`tool tool-${name.toLowerCase()}`} aria-hidden="true">{name[0]}</span>
            <h3>{name}</h3><p>{use}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
