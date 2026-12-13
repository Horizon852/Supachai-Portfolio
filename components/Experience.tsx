import { experience as x } from "@/data";

const hl = (s: string) => s.split("**").map((p, i) => (i % 2 ? <b key={i}>{p}</b> : p));

export default function Experience() {
  const more = x.bullets.length - x.visible;
  return (
    <section id="work"><div className="wrap">
      <div className="lab">02 — Experience</div>
      <h2 data-s>Where I’ve been</h2>
      <div className="exp">
        <div>
          <div className="eh">
            <img className="lg" alt={x.org} src={x.logo} />
            <div><b>{x.org}</b><small>{x.full}<br />{x.period}</small></div>
          </div>
          <div className="etg">{x.tags.map((t) => <span className="tag" key={t}>{t}</span>)}</div>
        </div>
        <div className="ec" id="ec">
          <h3>{x.role}</h3>
          <ul>{x.bullets.map((b, i) => <li key={i} className={i >= x.visible ? "h" : undefined}><span>{hl(b)}</span></li>)}</ul>
          {more > 0 && <button className="sm" id="sm">+ show {more} more</button>}
          <div className="chips">{x.tech.map((t) => <span key={t}>{t}</span>)}</div>
        </div>
      </div>
    </div></section>
  );
}
