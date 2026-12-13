import { about, profile } from "@/data";

export default function About() {
  const e = about.education;
  return (
    <section id="about"><div className="wrap">
      <div className="lab">01 — About me</div>
      <h2 data-s>Hello, I’m New</h2>
      <div className="about">
        <div className="photo">
          {profile.photo
            ? <img src={profile.photo} alt={profile.name} style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: 22 }} />
            : "Photo coming soon"}
        </div>
        <div>
          <p id="reveal">{about.reveal}</p>
          <p style={{ color: "var(--mut)" }}>{about.extra}</p>
          <div className="stats">{about.stats.map(([b, s]) => <div key={s}><b>{b}</b><small>{s}</small></div>)}</div>
          <div className="tl" style={{ margin: "14px 0 0", padding: 20 }}>
            <img className="lg" alt={e.school} src={e.logo} />
            <div><h3>{e.school}</h3><p>{e.detail}</p><p>{e.courses}</p></div>
          </div>
        </div>
      </div>
    </div></section>
  );
}
