export default function Hero() {
  return (
    <header className="hero wrap">
      <canvas id="sp" />
      <div className="tags">
        <span className="tag">Full Stack Developer</span>
        <span className="tag">Computer Engineering · SWU</span>
        <span className="tag">Open to opportunities</span>
      </div>
      <h1>SUPACHAI<span>BUTSUA</span></h1>
      <p className="lead">A developer who <b>cares about the details</b>. I build with React, Next.js and Node.js, from the interface people touch to the APIs behind it.</p>
      <div className="btns">
        <a className="btn p" href="#projects">View my work</a>
        <a className="btn" href="#contact">Get in touch</a>
        <span className="hint">or press <kbd>`</kbd> for a terminal</span>
      </div>
    </header>
  );
}
