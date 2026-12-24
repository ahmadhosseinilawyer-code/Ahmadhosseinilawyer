(function(){
  "use strict";
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Header on scroll */
  var header = document.getElementById("siteHeader");
  var onScrollHeader = function(){
    if(window.scrollY > 24){ header.classList.add("scrolled"); } else { header.classList.remove("scrolled"); }
  };
  window.addEventListener("scroll", onScrollHeader, {passive:true});
  onScrollHeader();

  /* Mobile menu */
  var toggle = document.getElementById("menuToggle");
  var nav = document.getElementById("mainNav");
  toggle.addEventListener("click", function(){
    var open = nav.classList.toggle("open");
    toggle.classList.toggle("active", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  });
  nav.querySelectorAll("a").forEach(function(a){
    a.addEventListener("click", function(){
      nav.classList.remove("open"); toggle.classList.remove("active");
      toggle.setAttribute("aria-expanded","false");
    });
  });

  /* Scroll reveal */
  var revealEls = document.querySelectorAll(".reveal");
  if(reduced || !("IntersectionObserver" in window)){
    revealEls.forEach(function(el){ el.classList.add("visible"); });
  } else {
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        if(entry.isIntersecting){ entry.target.classList.add("visible"); io.unobserve(entry.target); }
      });
    }, {threshold: 0.12, rootMargin: "0px 0px -40px 0px"});
    revealEls.forEach(function(el, i){
      el.style.transitionDelay = Math.min((i % 3) * 0.12, 0.36) + "s";
      io.observe(el);
    });
  }

  /* Subtle hero parallax */
  var heroImg = document.getElementById("heroImage");
  var hero = document.querySelector(".hero");
  if(heroImg && !reduced && window.matchMedia("(pointer:fine)").matches){
    hero.addEventListener("mousemove", function(e){
      var r = hero.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width - 0.5;
      var y = (e.clientY - r.top) / r.height - 0.5;
      heroImg.style.translate = (x * -10) + "px " + (y * -8) + "px";
    });
  }

  /* Gold particles (lightweight canvas) */
  var canvas = document.getElementById("particles");
  if(canvas && !reduced){
    var ctx = canvas.getContext("2d");
    var particles = [], W = 0, H = 0;
    function resize(){
      W = canvas.width = hero.offsetWidth;
      H = canvas.height = hero.offsetHeight;
    }
    function makeParticles(){
      var count = Math.min(70, Math.floor(W / 22));
      particles = [];
      for(var i=0;i<count;i++){
        particles.push({
          x: Math.random()*W, y: Math.random()*H,
          r: Math.random()*1.6 + 0.4,
          s: Math.random()*0.35 + 0.08,
          a: Math.random()*0.5 + 0.12,
          drift: (Math.random()-0.5)*0.2
        });
      }
    }
    function tick(){
      ctx.clearRect(0,0,W,H);
      particles.forEach(function(p){
        p.y -= p.s; p.x += p.drift;
        if(p.y < -4){ p.y = H+4; p.x = Math.random()*W; }
        if(p.x < -4) p.x = W+4; if(p.x > W+4) p.x = -4;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI*2);
        ctx.fillStyle = "rgba(235,209,154," + p.a + ")";
        ctx.fill();
      });
      requestAnimationFrame(tick);
    }
    resize(); makeParticles(); tick();
    var resizeTimer;
    window.addEventListener("resize", function(){ clearTimeout(resizeTimer); resizeTimer = setTimeout(function(){ resize(); makeParticles(); }, 200); });
  }

  /* Footer year (Jalali when available) */
  try {
    var jy = new Intl.DateTimeFormat("fa-IR", {year:"numeric"}).format(new Date());
    document.getElementById("year").textContent = jy;
  } catch(e){}
})();