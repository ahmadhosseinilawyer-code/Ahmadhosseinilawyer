(function(){
"use strict";
var reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
var header=document.getElementById("siteHeader");
function onScroll(){header.classList.toggle("scrolled",window.scrollY>24)}
window.addEventListener("scroll",onScroll,{passive:true});onScroll();
var toggle=document.getElementById("menuToggle"),nav=document.getElementById("mainNav");
toggle.addEventListener("click",function(){var open=nav.classList.toggle("open");toggle.classList.toggle("active",open);toggle.setAttribute("aria-expanded",open?"true":"false")});
nav.querySelectorAll("a").forEach(function(a){a.addEventListener("click",function(){nav.classList.remove("open");toggle.classList.remove("active");toggle.setAttribute("aria-expanded","false")})});
var els=document.querySelectorAll(".reveal");
if(reduced||!("IntersectionObserver" in window)){els.forEach(function(e){e.classList.add("visible")})}else{var io=new IntersectionObserver(function(en){en.forEach(function(e){if(e.isIntersecting){e.target.classList.add("visible");io.unobserve(e.target)}})},{threshold:.08,rootMargin:"0px 0px -30px 0px"});els.forEach(function(e){io.observe(e)})}
var hero=document.querySelector(".hero"),art=document.getElementById("heroArt");
if(hero&&art&&!reduced&&window.matchMedia("(pointer:fine)").matches){hero.addEventListener("mousemove",function(e){var r=hero.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;art.style.translate=(x*-8)+"px "+(y*-6)+"px"})}
var canvas=document.getElementById("particles");
if(canvas&&!reduced&&hero){var ctx=canvas.getContext("2d"),ps=[],W=0,H=0;function resize(){W=canvas.width=hero.offsetWidth;H=canvas.height=hero.offsetHeight;make()}function make(){var n=Math.min(60,Math.floor(W/24));ps=[];for(var i=0;i<n;i++)ps.push({x:Math.random()*W,y:Math.random()*H,r:Math.random()*1.5+.4,s:Math.random()*.3+.08,a:Math.random()*.45+.1,d:(Math.random()-.5)*.15})}function tick(){ctx.clearRect(0,0,W,H);ps.forEach(function(p){p.y-=p.s;p.x+=p.d;if(p.y<-4){p.y=H+4;p.x=Math.random()*W}ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,7);ctx.fillStyle="rgba(235,209,154,"+p.a+")";ctx.fill()});requestAnimationFrame(tick)}resize();tick();window.addEventListener("resize",function(){clearTimeout(window._rt);window._rt=setTimeout(resize,200)})}
try{document.getElementById("year").textContent=new Intl.DateTimeFormat("fa-IR",{year:"numeric"}).format(new Date())}catch(e){}
})();