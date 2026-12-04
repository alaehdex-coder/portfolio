/* =========================================================
   EDIT YOUR DETAILS HERE
   ========================================================= */
const PROFILE = {
  name: "Your Name",          // shown in hero "by ...", footer
  first: "YOU",               // "I'm ___" in the About section
  initials: "YN",             // big ghost letters in the contact section
  email: "hello@example.com", // "Let's talk business" button
};

/* ========================================================= */
(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---- Fill profile fields
  $$("[data-field]").forEach(el => {
    const v = PROFILE[el.dataset.field];
    if (v) el.textContent = v;
  });
  $$("[data-field-href='email']").forEach(el => (el.href = `mailto:${PROFILE.email}`));
  $$("[data-year]").forEach(el => (el.textContent = new Date().getFullYear()));
  document.title = `${PROFILE.name} — ${document.body.dataset.page || "Portfolio"}`;

  // ---- Loader
  const loader = $("#loader");
  $$(".loader__word span").forEach((s, i) => s.style.setProperty("--i", i));
  let loaded = false;
  const finishLoad = () => {
    if (loaded || !loader) return;
    loaded = true;
    loader.classList.add("is-done");
    document.body.classList.remove("is-loading");
    setTimeout(() => loader.remove(), 1100);
  };
  if (loader) {
    document.body.classList.add("is-loading");
    window.addEventListener("load", () => setTimeout(finishLoad, reduce ? 0 : 1500));
    setTimeout(finishLoad, 4000); // safety net
  }

  // ---- Reveal on scroll (with stagger inside groups)
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add("is-in");
      io.unobserve(e.target);
    });
  }, { threshold: 0.15, rootMargin: "0px 0px -8% 0px" });
  $$(".services, .flips, .metrics").forEach(group =>
    $$(".reveal", group).forEach((el, i) => el.style.setProperty("--d", `${i * 0.1}s`))
  );
  $$(".reveal").forEach(el => io.observe(el));

  // ---- Count-up numbers
  const countIO = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target, end = +el.dataset.count, suf = el.dataset.suffix || "";
      const dur = 1600, t0 = performance.now();
      const tick = (t) => {
        const p = Math.min((t - t0) / dur, 1);
        el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))) + suf;
        if (p < 1) requestAnimationFrame(tick);
      };
      reduce ? (el.textContent = end + suf) : requestAnimationFrame(tick);
      countIO.unobserve(el);
    });
  }, { threshold: 0.6 });
  $$("[data-count]").forEach(el => countIO.observe(el));

  // ---- Active folder tab
  const tabs = $$(".tab");
  const tabIO = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const id = e.target.dataset.section;
      tabs.forEach(t => t.classList.toggle("is-active", t.dataset.tab === id));
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  $$("[data-section]").forEach(s => tabIO.observe(s));

  // ---- Hero parallax (scroll + mouse)
  const word = $(".hero__word-inner"), fig = $(".hero__figure"), ctaImg = $(".cta__media img");
  let mx = 0, my = 0, sy = 0, ticking = false;
  const render = () => {
    ticking = false;
    if (word) word.style.transform = `translate3d(${mx * -18}px, ${sy * 0.35 + my * -10}px, 0)`;
    if (fig) fig.style.transform = `translate3d(${mx * 14}px, ${sy * -0.12 + my * 8}px, 0) rotate(${mx * 1.5}deg)`;
    if (ctaImg) {
      const r = ctaImg.parentElement.getBoundingClientRect();
      const p = (r.top + r.height / 2 - innerHeight / 2) / innerHeight;
      ctaImg.style.transform = `scale(1.12) translate3d(0, ${p * 40}px, 0)`;
    }
  };
  const queue = () => { if (!ticking) { ticking = true; requestAnimationFrame(render); } };
  if (!reduce) {
    addEventListener("scroll", () => { sy = scrollY; queue(); }, { passive: true });
    $(".hero")?.addEventListener("mousemove", (e) => {
      mx = e.clientX / innerWidth - 0.5;
      my = e.clientY / innerHeight - 0.5;
      queue();
    });
  }

  // ---- Service card spotlight
  $$(".svc").forEach(card => card.addEventListener("mousemove", (e) => {
    const r = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${e.clientX - r.left}px`);
    card.style.setProperty("--my", `${e.clientY - r.top}px`);
  }));

  // ---- Flip cards: tap to flip on touch
  $$(".flip").forEach(f => {
    f.addEventListener("click", () => f.classList.toggle("is-flipped"));
    f.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); f.classList.toggle("is-flipped"); } });
  });

  // ---- Custom cursor + magnetic buttons (fine pointers only)
  if (matchMedia("(hover: hover) and (pointer: fine)").matches && !reduce) {
    const cur = $("#cursor");
    let cx = innerWidth / 2, cy = innerHeight / 2, tx = cx, ty = cy;
    addEventListener("mousemove", (e) => { tx = e.clientX; ty = e.clientY; });
    (function loop() {
      cx += (tx - cx) * 0.2; cy += (ty - cy) * 0.2;
      cur.style.transform = `translate(${cx}px, ${cy}px) translate(-50%, -50%)`;
      requestAnimationFrame(loop);
    })();
    $$("a, button, .flip, .svc, .metrics li").forEach(el => {
      el.addEventListener("mouseenter", () => cur.classList.add("is-hover"));
      el.addEventListener("mouseleave", () => cur.classList.remove("is-hover"));
    });

    $$(".magnetic").forEach(btn => {
      btn.addEventListener("mousemove", (e) => {
        const r = btn.getBoundingClientRect();
        const x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2;
        btn.style.transform = `translate(${x * 0.25}px, ${y * 0.35}px)`;
      });
      btn.addEventListener("mouseleave", () => (btn.style.transform = ""));
    });
  }
})();
