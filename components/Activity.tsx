import { activities } from "@/data";

export default function Activity() {
  return (
    <section id="activity"><div className="wrap">
      <div className="lab">05 — Activities & learning</div>
      <h2 data-s>Milestones</h2>
      {activities.map((a) => (
        <div className="ms" key={a.title}>
          <small>{a.year}</small>
          <div><h3>{a.title}</h3><p>{a.desc}</p></div>
          <span>{a.when}</span>
        </div>
      ))}
    </div></section>
  );
}
