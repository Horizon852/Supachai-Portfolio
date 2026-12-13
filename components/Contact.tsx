import { profile } from "@/data";

export default function Contact() {
  const mail = `mailto:${profile.email}`;
  return (
    <section id="contact"><div className="wrap">
      <div className="lab">06 — Contact</div>
      <div className="big cta">LET’S BUILD <span>SOMETHING.</span></div>
      <div className="ct">
        <div>
          <p style={{ color: "var(--mut)", maxWidth: 420, margin: 0 }}>I’m looking for my first role as a full stack developer. Got a project, a question, or just want to say hi? My inbox is always open.</p>
          <a className="mail" href={mail}>{profile.email}<i>→</i></a>
        </div>
        <div className="cl">
          <a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub<span>↗</span></a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn<span>↗</span></a>
          <a href={profile.cv} download>Resume<span>↓</span></a>
          <a href={mail}>Email<span>↗</span></a>
        </div>
      </div>
    </div></section>
  );
}
