import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Stack from "@/components/Stack";
import Projects from "@/components/Projects";
import Activity from "@/components/Activity";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Terminal from "@/components/Terminal";
import Effects from "@/components/Effects";

export default function Page() {
  return (
    <>
      <div id="ld">
        <span className="lt">SUPACHAI BUTSUA — PORTFOLIO</span>
        <span className="lt r2">©{new Date().getFullYear()}</span>
        <div id="lg"><i /><span id="lw">สวัสดี</span></div>
        <b id="lc">000</b>
        <div id="lb"><i id="lp" /></div>
      </div>
      <div id="pg" />
      <canvas id="bg" />
      <div id="cd" />
      <div id="cu" />
      <Nav />
      <main>
        <Hero />
        <About />
        <div className="mq" aria-hidden="true"><div id="mq" /></div>
        <Experience />
        <Stack />
        <Projects />
        <Activity />
        <Contact />
      </main>
      <Footer />
      <Terminal />
      <Effects />
    </>
  );
}
