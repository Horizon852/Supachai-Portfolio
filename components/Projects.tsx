import type { CSSProperties } from "react";
import { projects } from "@/data";

export default function Projects() {
  return (
    <section id="projects">
      <div className="wrap">
        <div className="lab">04 — Projects</div>
        <h2 data-s>Things I’ve built</h2>
      </div>
      <div className="pjw">
        <div className="pi">
          <p>From coursework to a real internship project: web apps, e-commerce and AI tools, each built end to end.</p>
          <span className="hint">Scroll or drag →</span>
        </div>
        <div className="pjr">
          <div className="pj" id="trk">
            {projects.map((p, i) => (
              <div className="card" key={p.title} style={{ "--c": p.color } as CSSProperties} data-h={p.live ?? p.source ?? ""}>
                <div className={p.image ? "im" : "im np"} style={p.image ? { backgroundImage: `url(${p.image})` } : undefined}>
                  <span className="n">{String(i + 1).padStart(2, "0")}</span>
                  {p.year && <span className="yr">{p.year}</span>}
                  {!p.image && <span>Preview coming soon</span>}
                </div>
                <div className="bd">
                  <div className="hd"><h3>{p.title}</h3><span className="ar"><i>→</i></span></div>
                  <div className="sb">{p.subtitle}</div>
                  <p>{p.desc}</p>
                  <div className="fr">
                    <div className="chips">{p.tech.map((t) => <span key={t}>{t}</span>)}</div>
                    <div className="ls">
                      {p.live && <a href={p.live} target="_blank" rel="noopener noreferrer">Live ↗</a>}
                      {p.source && <a href={p.source} target="_blank" rel="noopener noreferrer">Source ↗</a>}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="ctl">
            <div className="bar"><i id="pb" /></div>
            <button id="pv" aria-label="Previous">←</button>
            <button id="nx" aria-label="Next">→</button>
          </div>
        </div>
      </div>
    </section>
  );
}
