const steps = [
  ["Listen", "I ask what your customers are trying to do and where they get stuck."],
  ["Sketch", "I map out the steps and sketch a few ways to get there."],
  ["Prototype", "I turn the sketches into screens you can click through, then refine them with your feedback."],
  ["Launch", "I share the design files and work with developers to check the details as they build."],
];

export default function HowIWork() {
  return (
    <section className="chapter" id="process">
      <p className="chapter-label">My process</p>
      <h2>From idea to <em>launch.</em></h2>
      <ol className="process">
        {steps.map(([title, text], index) => (
          <li key={title}>
            <span className="circled">{index + 1}</span>
            <h3>{title}</h3>
            <p>{text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
