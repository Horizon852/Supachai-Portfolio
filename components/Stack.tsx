import { stack } from "@/data";

export default function Stack() {
  return (
    <section id="stack"><div className="wrap">
      <div className="lab">03 — Stack</div>
      <h2 data-s>What I build with</h2>
      <div className="stk">
        <div id="cloud" aria-hidden="true" />
        <div className="sk">
          {stack.map((g) => (
            <div key={g.name}>
              <h3>{g.name}<em>{String(g.items.length).padStart(2, "0")}</em></h3>
              <div className="chips">{g.items.map((i) => <span key={i}>{i}</span>)}</div>
            </div>
          ))}
        </div>
      </div>
    </div></section>
  );
}
