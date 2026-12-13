import { profile, nav } from "@/data";

export default function Nav() {
  return (
    <nav>
      <a className="brand" href="#top"><i>SB</i><b>{profile.name}<small>{profile.role}</small></b></a>
      <div className="cap">{nav.map(([l, h]) => <a key={h} href={h}>{l}</a>)}</div>
      <div className="r">
        <i />
        <span className="clock" id="clk">BKK</span>
        <button className="pill" id="tb">{">_ `"}</button>
        <a className="pill" id="rs" href={profile.cv} download>Resume ↓</a>
      </div>
    </nav>
  );
}
