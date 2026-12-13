// @ts-nocheck
"use client";
// ทุกเอฟเฟกต์ (หน้าโหลด เส้นแสง 3D เคอร์เซอร์ terminal ฯลฯ) อยู่ในไฟล์นี้
// คำทักทายหน้าโหลดแก้ได้ที่ตัวแปร W ในฟังก์ชันแรกของ loader
import { useEffect } from "react";
import * as THREE from "three";
import { stack } from "@/data";

export default function Effects() {
  useEffect(() => {
    if (window.__pf) return;
    window.__pf = 1;
var $=function(i){return document.getElementById(i)},rm=matchMedia("(prefers-reduced-motion:reduce)").matches;
// loader
(function(){var n=0,l=$("lc"),w=$("lw"),p=$("lp"),W=["สวัสดี","Hello","안녕하세요","你好","ศุภชัย","Supachai","苏帕猜"],cur=-1;
 var id=setInterval(function(){n+=rm?100:1.2+Math.random()*.9;if(n>=100)n=100;var k=Math.min(W.length-1,Math.floor(n/100*W.length));
  if(k!==cur){cur=k;w.textContent=W[k]}
  l.textContent=("00"+Math.floor(n)).slice(-3);p.style.width=n+"%";
  if(n>=100){clearInterval(id);setTimeout(function(){$("ld").classList.add("x")},rm?0:450)}},40)})();
// ticker, clock
var tk=["REACT","NEXT.JS","TYPESCRIPT","NODE.JS","EXPRESS","MYSQL","TAILWIND","DOCKER","FIGMA"].map(function(t){return t+"<em>✦</em>"}).join("");$("mq").innerHTML=tk+tk+tk+tk;
function tick(){$("clk").textContent="BKK "+new Date().toLocaleTimeString("en-GB",{timeZone:"Asia/Bangkok"})}tick();setInterval(tick,1000);
// scramble
var G="ABCDEFGHIJKLMNOPQRSTUVWXYZ#=?0123456789";
function scr(el){var f=el.dataset.t,n=0;if(rm)return;clearInterval(el._i);var id=el._i=setInterval(function(){n+=.6;el.textContent=f.split("").map(function(c,i){return c===" "||i<n?c:G[Math.random()*G.length|0]}).join("");if(n>=f.length){el.textContent=f;clearInterval(id)}},35)}
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)scr(e.target);else{clearInterval(e.target._i);e.target.textContent=e.target.dataset.t}})},{threshold:.6});
document.querySelectorAll("[data-s]").forEach(function(h){h.dataset.t=h.textContent;io.observe(h)});
// reveal text + progress
var rv=$("reveal");rv.innerHTML=rv.textContent.split(" ").map(function(w){return"<span>"+w+"</span>"}).join(" ");var sp=rv.querySelectorAll("span");
function onS(){var r=rv.getBoundingClientRect(),p=Math.max(0,Math.min(1,(innerHeight*.85-r.top)/(r.height+innerHeight*.3)));sp.forEach(function(s,i){s.classList.toggle("on",i/sp.length<p)});$("pg").style.width=scrollY/(document.documentElement.scrollHeight-innerHeight)*100+"%"}
addEventListener("scroll",onS,{passive:true});onS();
// streaks that follow scroll
var cv=$("bg"),cx=cv.getContext("2d"),L=[],W,H,sy=0,ty=0;
function size(){W=cv.width=innerWidth;H=cv.height=innerHeight;L=[];for(var i=0;i<60;i++)L.push({x:Math.random()*W,y:Math.random()*H,l:60+Math.random()*220,v:.15+Math.random()*.6,a:.05+Math.random()*.22})}
size();addEventListener("resize",size);addEventListener("scroll",function(){ty=scrollY},{passive:true});
function draw(){var d=ty-sy;sy+=d*.1;var s=Math.min(Math.abs(d),160);cx.clearRect(0,0,W,H);
 L.forEach(function(o){o.y+=rm?0:o.v+(d>0?1:-1)*s*o.v*.5;if(o.y-o.l*2>H)o.y=-10;if(o.y<-o.l*3)o.y=H+10;var len=o.l*(1+s*.04),g=cx.createLinearGradient(0,o.y-len,0,o.y);g.addColorStop(0,"rgba(90,169,255,0)");g.addColorStop(1,"rgba(150,170,255,"+Math.min(.7,o.a+s*.004)+")");cx.strokeStyle=g;cx.beginPath();cx.moveTo(o.x,o.y-len);cx.lineTo(o.x,o.y);cx.stroke()});
 if(!rm)requestAnimationFrame(draw)}draw();
// real 3D particles (three.js), falls back to 2D below
var G3=false;
(function(){var c=$("sp");try{
 var r=new THREE.WebGLRenderer({canvas:c,alpha:true,antialias:true});r.setPixelRatio(Math.min(devicePixelRatio,2));
 var s=new THREE.Scene(),cam=new THREE.PerspectiveCamera(45,1,.1,100);cam.position.z=5.2;
 var N=innerWidth<820?3000:6000,A=new Float32Array(N*3),B=new Float32Array(N*3),cur=new Float32Array(N*3);
 for(var i=0;i<N;i++){var y=1-2*(i+.5)/N,q=Math.sqrt(1-y*y),a=i*2.39996,k=i*3,rr=Math.pow(Math.random(),.6)*2.4,th=Math.random()*6.283+rr*1.6;
  A[k]=Math.cos(a)*q*1.6;A[k+1]=y*1.6;A[k+2]=Math.sin(a)*q*1.6;
  B[k]=Math.cos(th)*rr;B[k+1]=(Math.random()-.5)*.25*(3-rr);B[k+2]=Math.sin(th)*rr}
 cur.set(A);var g=new THREE.BufferGeometry();g.setAttribute("position",new THREE.BufferAttribute(cur,3));
 var P=new THREE.Points(g,new THREE.PointsMaterial({color:0x9fc4ff,size:.018,transparent:true,opacity:.85,depthWrite:false,blending:THREE.AdditiveBlending}));s.add(P);
 function rs(){var w=c.offsetWidth,h=c.offsetHeight;r.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()}rs();addEventListener("resize",rs);
 var mx=0,my=0,tx=0,ty=0,mo=0,t=0;addEventListener("mousemove",function(e){mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5});
 function f(){t+=.004;mo+=(Math.min(1,scrollY/(innerHeight*.9))-mo)*.06;
  if(mo>.001||t<.02)for(var i=0;i<N*3;i++)cur[i]=A[i]+(B[i]-A[i])*mo;
  g.attributes.position.needsUpdate=true;tx+=(my*.8-tx)*.05;ty+=(mx*1.2-ty)*.05;P.rotation.y=t+ty;P.rotation.x=tx+.3*mo;
  r.render(s,cam);if(!rm)requestAnimationFrame(f)}
 f();G3=true}catch(e){}})();
// particle sphere (2D fallback)
(function(){if(G3)return;var c=$("sp"),x=c.getContext("2d"),N=1100,P=[],t=0,mx=0,my=0;
 for(var i=0;i<N;i++){var y=1-2*(i+.5)/N,r=Math.sqrt(1-y*y),a=i*2.39996;P.push([Math.cos(a)*r,y,Math.sin(a)*r,Math.random()])}
 function rs(){c.width=c.offsetWidth;c.height=c.offsetHeight}rs();addEventListener("resize",rs);
 addEventListener("mousemove",function(e){mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5});
 function f(){t+=.004;x.clearRect(0,0,c.width,c.height);var R=Math.min(c.width,c.height)*.4,ay=t+mx*1.6,ax=my*.9,ca=Math.cos(ay),sa=Math.sin(ay),cb=Math.cos(ax),sb=Math.sin(ax);
  P.forEach(function(p){var w=1+.1*Math.sin(t*3+p[3]*6),X=p[0]*w,Y=p[1]*w,Z=p[2]*w,x1=X*ca+Z*sa,z1=-X*sa+Z*ca,y1=Y*cb-z1*sb,z2=Y*sb+z1*cb,k=1/(1.7-z2*.5);x.fillStyle="rgba(190,205,255,"+(.12+.6*(z2+1)/2)+")";x.fillRect(c.width/2+x1*R*k,c.height/2+y1*R*k,1.7,1.7)});
  if(!rm)requestAnimationFrame(f)}f()})();
// skill cloud
(function(){var Wd=stack.flatMap(function(g){return g.items}),cl=$("cloud"),n=Wd.length,ay=0,ax=.3,vx=.004,dr=0,lx=0;
 var ps=Wd.map(function(w,i){var y=1-2*(i+.5)/n,r=Math.sqrt(1-y*y),a=i*2.4,e=document.createElement("span");e.textContent=w;cl.appendChild(e);return{e:e,v:[Math.cos(a)*r,y,Math.sin(a)*r]}});
 cl.addEventListener("pointerdown",function(e){dr=1;lx=e.clientX});addEventListener("pointerup",function(){dr=0});
 addEventListener("pointermove",function(e){if(dr){vx=(e.clientX-lx)*.0006;lx=e.clientX}});
 function f(){ay+=vx;vx+=(.004-vx)*.02;var R=Math.min(cl.offsetWidth,cl.offsetHeight)*.44,ca=Math.cos(ay),sa=Math.sin(ay),cb=Math.cos(ax),sb=Math.sin(ax);
  ps.forEach(function(p){var X=p.v[0],Y=p.v[1],Z=p.v[2],x1=X*ca+Z*sa,z1=-X*sa+Z*ca,y1=Y*cb-z1*sb,z2=Y*sb+z1*cb,s=.75+.35*(z2+1)/2;p.e.style.transform="translate(-50%,-50%) translate("+x1*R*1.5+"px,"+y1*R+"px) scale("+s+")";p.e.style.opacity=.2+.8*(z2+1)/2;p.e.style.color=z2>.5?"#fff":"#8b8b97"});
  if(!rm)requestAnimationFrame(f)}f()})();
// carousel + cursor
var tr=$("trk");tr.addEventListener("scroll",function(){$("pb").style.width=tr.scrollLeft/((tr.scrollWidth-tr.clientWidth)||1)*100+"%"});
$("nx").onclick=function(){tr.scrollBy({left:460,behavior:"smooth"})};$("pv").onclick=function(){tr.scrollBy({left:-460,behavior:"smooth"})};
var cu=$("cu"),cd=$("cd");
if(matchMedia("(hover:hover)").matches){var mx=-99,my=-99,qx=-99,qy=-99;
 addEventListener("mousemove",function(e){mx=e.clientX;my=e.clientY;cd.style.transform="translate("+mx+"px,"+my+"px)"});
 (function f(){qx+=(mx-qx)*.16;qy+=(my-qy)*.16;cu.style.transform="translate("+qx+"px,"+qy+"px)";requestAnimationFrame(f)})();
 document.addEventListener("mouseover",function(e){var T=e.target;cu.classList.toggle("v",!!T.closest(".card")&&!T.closest("a"));cu.classList.toggle("h",!!T.closest("a,button")&&!T.closest(".v"))})}else{cu.remove();cd.remove()}
document.querySelectorAll(".card").forEach(function(c){c.onclick=function(e){if(!e.target.closest("a")&&c.dataset.h)window.open(c.dataset.h,"_blank","noopener")}});
// terminal
var tm=$("tm"),to=$("to"),ti=$("ti");
var CM={help:"about        who I am\nskills       what I build with\nexperience   where I’ve worked\neducation    where I studied\nprojects     things I’ve built\nactivity     trainings & certificates\ncontact      get in touch\nclear        clear the screen\nexit         close the terminal",
about:"Supachai Butsua (New), Full Stack Developer.\nComputer Engineering graduate, Srinakharinwirot University.",
skills:"Languages : HTML, CSS, JavaScript, TypeScript, SQL, Python\nFrontend  : React, Next.js, Tailwind CSS\nBackend   : Node.js, Express.js\nDatabases : MySQL\nTools     : Git, GitHub, Postman, Figma, Docker, VS Code",
experience:"Web Developer Internship @ depa (Jun – Oct 2025)\nODOS Check Status: 7,000+ applicants, team of 5.",
education:"Srinakharinwirot University, Computer Engineering (2022 – 2026)",
projects:"01 ODOS Summer Camp\n02 Asset Management System\n03 SafePassage\n04 AI Resume Screening\n05 Sweet Sips",
activity:"Git and GitHub Training (Nov 2024)\nSecurity Workshop (Oct 2024)\nEssential SQL for Everyone (Sep 2023)\nUX/UI Design Workshop (May 2023)",
contact:"supachaibutsua@gmail.com\ngithub.com/Horizon852"};
function tp(o){tm.classList.toggle("o",o);if(o){if(!to.textContent)to.textContent="Welcome. Type “help” to see commands.\n";ti.focus()}}
$("tb").onclick=function(){tp(!tm.classList.contains("o"))};
addEventListener("keydown",function(e){if(e.key==="`"&&document.activeElement!==ti){e.preventDefault();tp(!tm.classList.contains("o"))}else if(e.key==="Escape")tp(false)});
tm.addEventListener("click",function(e){if(e.target===tm)tp(false)});
ti.addEventListener("keydown",function(e){if(e.key!=="Enter")return;var c=ti.value.trim().toLowerCase();ti.value="";if(c==="clear"){to.textContent="";return}if(c==="exit"){tp(false);return}
 to.textContent+="$ "+c+"\n"+(CM[c]||(c?"command not found: "+c:""))+"\n";to.scrollTop=to.scrollHeight});
// 3D tilt on the name
(function(){var h=document.querySelector(".hero h1");if(rm||!matchMedia("(hover:hover)").matches)return;
 addEventListener("mousemove",function(e){var a=e.clientX/innerWidth-.5,b=e.clientY/innerHeight-.5;h.style.transform="perspective(900px) rotateY("+a*9+"deg) rotateX("+(-b*7)+"deg)"})})();
// experience toggle
$("sm").onclick=function(){var c=$("ec");c.classList.toggle("o");this.textContent=c.classList.contains("o")?"– show less":"+ show 2 more"};
// card tilt + drag to scroll
(function(){if(!matchMedia("(hover:hover)").matches)return;
 document.querySelectorAll(".card").forEach(function(c){c.addEventListener("mousemove",function(e){var r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform="perspective(900px) rotateY("+x*6+"deg) rotateX("+(-y*5)+"deg) translateY(-4px)"});c.addEventListener("mouseleave",function(){c.style.transform=""})});
 var d=0,sx=0,sl=0,mv=0;
 tr.addEventListener("pointerdown",function(e){if(e.pointerType!=="mouse")return;d=1;mv=0;sx=e.clientX;sl=tr.scrollLeft;tr.style.scrollSnapType="none"});
 addEventListener("pointermove",function(e){if(!d)return;var dx=e.clientX-sx;if(Math.abs(dx)>4)mv=1;tr.scrollLeft=sl-dx});
 addEventListener("pointerup",function(){if(d){d=0;tr.style.scrollSnapType=""}});
 tr.addEventListener("click",function(e){if(mv){e.stopPropagation();e.preventDefault();mv=0}},true)})();

  }, []);
  return null;
}
