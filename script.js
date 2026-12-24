(function () {
  "use strict";
  var prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Preloader */
  var preloader = document.getElementById("preloader");
  function hidePreloader() {
    if (preloader) preloader.classList.add("hide");
  }
  window.addEventListener("load", function () {
    setTimeout(hidePreloader, prefersReduced ? 0 : 500);
  });
  setTimeout(hidePreloader, 3200);

  /* Header on scroll */
  var header = document.getElementById("siteHeader");
  function onScroll() {
    if (!header) return;
    header.classList.toggle("scrolled", window.scrollY > 40);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* Mobile menu */
  var toggle = document.getElementById("menuToggle");
  var nav = document.getElementById("mainNav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.classList.toggle("open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "بستن منو" : "باز کردن منو");
      document.body.style.overflow = open ? "hidden" : "";
    });
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("open");
        toggle.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
        document.body.style.overflow = "";
      });
    });
  }

  /* Scroll reveal */
  var revealEls = document.querySelectorAll(".reveal");
  if (prefersReduced || !("IntersectionObserver" in window)) {
    revealEls.forEach(function (el) { el.classList.add("visible"); });
  } else {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    revealEls.forEach(function (el) { revealObserver.observe(el); });
  }

  /* Active nav link */
  var sections = ["home", "about", "services", "why", "process", "location", "contact"];
  var navLinks = document.querySelectorAll(".main-nav a");
  if ("IntersectionObserver" in window && navLinks.length) {
    var navObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          navLinks.forEach(function (l) {
            l.classList.toggle("active", l.getAttribute("href") === "#" + entry.target.id);
          });
        }
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    sections.forEach(function (id) {
      var s = document.getElementById(id);
      if (s) navObserver.observe(s);
    });
  }

  /* Magnetic buttons (desktop, fine pointer only) */
  var finePointer = window.matchMedia("(pointer: fine)").matches;
  if (finePointer && !prefersReduced) {
    document.querySelectorAll(".magnetic").forEach(function (btn) {
      btn.addEventListener("mousemove", function (e) {
        var r = btn.getBoundingClientRect();
        var x = e.clientX - r.left - r.width / 2;
        var y = e.clientY - r.top - r.height / 2;
        btn.style.transform = "translate(" + x * 0.16 + "px," + y * 0.22 + "px)";
      });
      btn.addEventListener("mouseleave", function () {
        btn.style.transform = "";
      });
    });

    /* Hero parallax */
    var hero = document.querySelector(".hero");
    var ornament = document.querySelector(".hero-ornament");
    var visual = document.querySelector("[data-parallax-card]");
    if (hero) {
      hero.addEventListener("mousemove", function (e) {
        var cx = (e.clientX / window.innerWidth - 0.5);
        var cy = (e.clientY / window.innerHeight - 0.5);
        if (ornament) ornament.style.transform = "translateY(calc(-50% + " + cy * 22 + "px)) translateX(" + cx * -18 + "px)";
        if (visual) visual.style.transform = "translate(" + cx * 10 + "px," + cy * 12 + "px)";
      });
    }
  }

  /* Gold particles */
  var canvas = document.getElementById("goldParticles");
  if (canvas && !prefersReduced) {
    var ctx = canvas.getContext("2d");
    var particles = [];
    var rafId = null;
    var heroEl = document.querySelector(".hero");

    function resize() {
      if (!heroEl) return;
      canvas.width = heroEl.clientWidth;
      canvas.height = heroEl.clientHeight;
    }
    function makeParticles() {
      var count = Math.min(55, Math.floor(canvas.width / 26));
      particles = [];
      for (var i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          r: Math.random() * 1.8 + 0.4,
          s: Math.random() * 0.35 + 0.08,
          drift: (Math.random() - 0.5) * 0.25,
          phase: Math.random() * Math.PI * 2,
          alpha: Math.random() * 0.5 + 0.15
        });
      }
    }
    function tick(t) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(function (p) {
        p.y -= p.s;
        p.x += p.drift + Math.sin(t / 1600 + p.phase) * 0.15;
        if (p.y < -6) { p.y = canvas.height + 6; p.x = Math.random() * canvas.width; }
        if (p.x < -6) p.x = canvas.width + 6;
        if (p.x > canvas.width + 6) p.x = -6;
        var tw = 0.65 + 0.35 * Math.sin(t / 700 + p.phase);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(214,173,96," + (p.alpha * tw).toFixed(3) + ")";
        ctx.fill();
      });
      rafId = requestAnimationFrame(tick);
    }
    resize();
    makeParticles();
    rafId = requestAnimationFrame(tick);

    var resizeTimer;
    window.addEventListener("resize", function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function () { resize(); makeParticles(); }, 160);
    });

    /* Pause when hero off-screen */
    if ("IntersectionObserver" in window && heroEl) {
      var heroObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting && rafId === null) {
            rafId = requestAnimationFrame(tick);
          } else if (!entry.isIntersecting && rafId !== null) {
            cancelAnimationFrame(rafId);
            rafId = null;
          }
        });
      });
      heroObserver.observe(heroEl);
    }
    document.addEventListener("visibilitychange", function () {
      if (document.hidden && rafId !== null) { cancelAnimationFrame(rafId); rafId = null; }
      else if (!document.hidden && rafId === null) { rafId = requestAnimationFrame(tick); }
    });
  }
})();