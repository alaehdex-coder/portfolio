/* =========================================================
   EDIT YOUR PROJECTS HERE
   cover: dash | face | erp | mobile | shop | chart
   theme: crimson | ink | paper | wine
   featured: true → shown as a big card in the grid
   ========================================================= */
const PROJECTS = [
  {
    title: "Stock Monitoring System", category: "Systems", year: 2026, client: "Retail operations",
    cover: "dash", theme: "crimson", featured: true,
    stack: ["React", "TypeScript", "Node.js", "Prisma", "MySQL"],
    lead: "Shift-based stock tracking across online and offline channels, with audits, variance reports and a full change log.",
    gap: "Stock lived in scattered spreadsheets. Variances were discovered days too late to act on.",
    perspective: "Not a spreadsheet problem — a visibility problem. The team needed numbers while the shift was still running.",
    response: "A monitoring system with manual-count audits, automatic variance detection and one-click daily reports.",
    metrics: [["−80%", "time on daily reports"], ["3×", "faster variance detection"], ["100%", "audit trail"], ["0", "spreadsheets left"]],
  },
  {
    title: "Face-Recognition Attendance", category: "Systems", year: 2025, client: "Workforce",
    cover: "face", theme: "ink", featured: true,
    stack: ["Python", "Flask", "OpenCV", "PostgreSQL", "Socket.IO"],
    lead: "A kiosk that checks staff in by face in under a second — accurate, spoof-resistant and built for real queues.",
    gap: "Paper logbooks and shared PINs made attendance easy to fake and painful to reconcile at payroll.",
    perspective: "Accuracy beats novelty. A system that's wrong 1 in 50 times is worse than none.",
    response: "Quality gating, multi-frame consensus and liveness checks, tuned on real lighting and real faces.",
    metrics: [["<1s", "check-in time"], ["99.2%", "match accuracy"], ["0", "buddy punches"], ["24/7", "kiosk uptime"]],
  },
  {
    title: "Business ERP Suite", category: "Web App", year: 2025, client: "SME group",
    cover: "erp", theme: "paper", featured: true,
    stack: ["Laravel", "PHP", "MySQL", "Alpine.js", "Tailwind"],
    lead: "Inventory, sales, purchasing and HR in one modular system with role-based access.",
    gap: "Five departments, five disconnected tools — and nobody trusted the totals.",
    perspective: "One business deserves one system, with data that agrees with itself.",
    response: "A modular ERP with a keyboard-friendly UI, real-time dashboards and room for the next modules.",
    metrics: [["5→1", "tools consolidated"], ["−60%", "admin hours / week"], ["12", "modules shipped"], ["0.4s", "avg. page load"]],
  },
  {
    title: "Restaurant Ordering App", category: "Mobile", year: 2024, client: "Food & beverage",
    cover: "mobile", theme: "wine", featured: true,
    stack: ["React Native", "Expo", "Node.js", "Stripe"],
    lead: "Order-ahead and table ordering for a growing restaurant chain.",
    gap: "Peak-hour queues were turning customers away at the door.",
    perspective: "The fastest order is the one that's already placed before the customer arrives.",
    response: "A mobile app with saved favourites, live order tracking and kitchen display integration.",
    metrics: [["+38%", "peak-hour orders"], ["4.8★", "store rating"], ["−7 min", "avg. wait"], ["12k", "active users"]],
  },
  {
    title: "E-commerce Storefront", category: "Web App", year: 2024, client: "Lifestyle brand",
    cover: "shop", theme: "ink", featured: true,
    stack: ["Next.js", "TypeScript", "Stripe", "Sanity CMS"],
    lead: "A fast, editorial storefront that sells the story as well as the product.",
    gap: "A template store that looked like every other shop — and converted like one.",
    perspective: "The brand had a voice. The site needed to sound like it.",
    response: "A custom headless storefront with editorial product pages and a two-step checkout.",
    metrics: [["+52%", "conversion rate"], ["98", "Lighthouse score"], ["1.1s", "LCP"], ["−30%", "cart abandonment"]],
  },
  {
    title: "Analytics Dashboard", category: "UI/UX", year: 2023, client: "SaaS startup",
    cover: "chart", theme: "crimson", featured: true,
    stack: ["Figma", "React", "D3.js", "TypeScript"],
    lead: "A redesign that turned a wall of charts into answers people could act on.",
    gap: "Users opened the dashboard, saw 40 charts and closed it.",
    perspective: "A dashboard should answer a question, not ask the user to find one.",
    response: "Question-led layouts, smart defaults and annotations that explain what changed and why.",
    metrics: [["+2.4×", "weekly active use"], ["−45%", "support tickets"], ["9", "core views"], ["4 wks", "design to ship"]],
  },
  {
    title: "Clinic Booking Portal", category: "Web App", year: 2023, client: "Healthcare",
    cover: "erp", theme: "wine",
    stack: ["Vue", "Laravel", "MySQL"],
    lead: "Online appointments, reminders and patient records for a multi-doctor clinic.",
    gap: "Phone-only booking meant missed calls and double-booked slots.",
    perspective: "Patients want certainty; staff want fewer calls.",
    response: "Self-service booking with SMS reminders and a calm, readable admin calendar.",
    metrics: [["−70%", "booking calls"], ["−40%", "no-shows"]],
  },
  {
    title: "School Enrollment System", category: "Systems", year: 2022, client: "Education",
    cover: "dash", theme: "paper",
    stack: ["PHP", "MySQL", "Bootstrap"],
    lead: "Online enrollment, requirements tracking and section assignment.",
    gap: "Enrollment week meant long lines and lost paperwork.",
    perspective: "Most of the line was waiting for information that already existed.",
    response: "Pre-enrollment online, document checklists and auto-generated class lists.",
    metrics: [["3 days→3 hrs", "enrollment time"], ["2,000+", "students / term"]],
  },
  {
    title: "Brand Landing Pages", category: "UI/UX", year: 2022, client: "Various",
    cover: "chart", theme: "ink",
    stack: ["Figma", "HTML", "GSAP"],
    lead: "Campaign landing pages with motion and a clear single call to action.",
    gap: "Beautiful pages that nobody scrolled past the fold.",
    perspective: "Motion should guide attention, not compete for it.",
    response: "Story-led layouts with purposeful animation and fast load times.",
    metrics: [["+64%", "scroll depth"], ["<1.5s", "load time"]],
  },
  {
    title: "Delivery Rider App", category: "Mobile", year: 2021, client: "Logistics",
    cover: "mobile", theme: "crimson",
    stack: ["Flutter", "Firebase", "Google Maps"],
    lead: "Route, proof-of-delivery and earnings for independent riders.",
    gap: "Riders juggled three apps and a notebook to finish one route.",
    perspective: "Every tap matters when you're on a bike.",
    response: "One app with big-target controls, offline mode and photo proof of delivery.",
    metrics: [["−25%", "time per route"], ["1-tap", "proof of delivery"]],
  },
];

/* ========================================================= */
(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const pad = (n) => String(n).padStart(2, "0");
  const esc = (s) => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  // ---- Cover artwork (pure CSS mockups)
  const cover = (p) => {
    const art = {
      dash: `<div class="art art--dash"><div class="k"><i></i><i></i><i></i></div><div class="b"><i style="--h:40%"></i><i style="--h:68%"></i><i style="--h:52%"></i><i style="--h:84%"></i><i style="--h:70%"></i><i style="--h:96%"></i><i style="--h:60%"></i></div></div>`,
      face: `<div class="art art--face"><div class="ring"><div class="head"></div><span class="scan"></span><b></b><b></b><b></b><b></b></div><em>MATCH 99.2%</em></div>`,
      erp: `<div class="art art--erp"><aside><i></i><i></i><i></i><i></i><i></i></aside><div class="t"><i></i><i></i><i></i><i></i><i></i><i></i></div></div>`,
      mobile: `<div class="art art--mobile"><div class="ph"><i class="hd"></i><i></i><i></i><i></i><i class="go"></i></div><div class="ph ph--b"><i class="hd"></i><i></i><i></i><i class="go"></i></div></div>`,
      shop: `<div class="art art--shop"><div class="p"><i></i><span></span></div><div class="p"><i></i><span></span></div><div class="p"><i></i><span></span></div></div>`,
      chart: `<div class="art art--chart"><svg viewBox="0 0 300 140" preserveAspectRatio="none"><path class="area" d="M0 120 L40 96 L80 104 L120 70 L160 78 L200 40 L240 52 L300 18 L300 140 L0 140Z"/><path class="ln" d="M0 120 L40 96 L80 104 L120 70 L160 78 L200 40 L240 52 L300 18"/></svg><div class="dots"><i></i><i></i><i></i></div></div>`,
    };
    return `<div class="cover cover--${p.theme}">${art[p.cover] || ""}<span class="cover__cat">${esc(p.category)}</span></div>`;
  };

  // ---- Grid (featured)
  const grid = $("#pgrid");
  const featured = PROJECTS.map((p, i) => ({ ...p, i })).filter(p => p.featured);
  grid.innerHTML = featured.map((p, n) => `
    <article class="pcard reveal" data-cat="${esc(p.category)}" data-i="${p.i}" tabindex="0" role="button" aria-label="Open case study: ${esc(p.title)}">
      <div class="pcard__media">${cover(p)}</div>
      <div class="pcard__info">
        <span class="pcard__no">${pad(n + 1)}</span>
        <div>
          <h3>${esc(p.title)}</h3>
          <p>${esc(p.client)} · ${p.year}</p>
        </div>
        <ul class="pcard__tags">${p.stack.slice(0, 3).map(s => `<li>${esc(s)}</li>`).join("")}</ul>
      </div>
    </article>`).join("");

  const SPANS = ["7", "5", "5", "7", "6", "6"];
  const layout = () => {
    $$(".pcard:not(.is-hidden)", grid).forEach((c, n) => (c.dataset.span = SPANS[n % SPANS.length]));
  };
  layout();
  $("#workCount").textContent = `(${pad(featured.length)})`;

  // ---- Filters
  const chips = $$(".chip");
  chips.forEach(chip => chip.addEventListener("click", () => {
    chips.forEach(c => c.classList.toggle("is-active", c === chip));
    const f = chip.dataset.filter;
    const cards = $$(".pcard", grid);
    grid.classList.add("is-switching");
    setTimeout(() => {
      let shown = 0;
      cards.forEach(c => {
        const on = f === "all" || c.dataset.cat === f;
        c.classList.toggle("is-hidden", !on);
        if (on) shown++;
      });
      layout();
      $("#empty").hidden = shown > 0;
      $("#workCount").textContent = `(${pad(shown)})`;
      grid.classList.remove("is-switching");
    }, reduce ? 0 : 280);
  }));

  // ---- Index list
  const list = $("#ilist");
  list.innerHTML = PROJECTS.map((p, i) => `
    <div class="irow" role="listitem" data-i="${i}" tabindex="0">
      <span class="irow__no">${pad(i + 1)}</span>
      <span class="irow__title">${esc(p.title)}</span>
      <span class="irow__cat">${esc(p.category)}</span>
      <span class="irow__year">${p.year}</span>
      <span class="irow__arrow">↗</span>
    </div>`).join("");

  // ---- Floating "View" bubble over cards + preview over list rows
  const viewer = $("#viewer"), peek = $("#peek");
  if (finePointer && !reduce) {
    let tx = 0, ty = 0, vx = 0, vy = 0, px = 0, py = 0;
    addEventListener("mousemove", (e) => { tx = e.clientX; ty = e.clientY; });
    (function loop() {
      vx += (tx - vx) * 0.25; vy += (ty - vy) * 0.25;
      px += (tx - px) * 0.12; py += (ty - py) * 0.12;
      viewer.style.transform = `translate(${vx}px, ${vy}px) translate(-50%, -50%)`;
      peek.style.transform = `translate(${px + 30}px, ${py}px) translateY(-50%) rotate(${(tx - px) * 0.04}deg)`;
      requestAnimationFrame(loop);
    })();
    grid.addEventListener("mouseover", (e) => viewer.classList.toggle("is-on", !!e.target.closest(".pcard")));
    grid.addEventListener("mouseleave", () => viewer.classList.remove("is-on"));

    list.addEventListener("mouseover", (e) => {
      const row = e.target.closest(".irow");
      if (!row) return;
      const p = PROJECTS[row.dataset.i];
      if (peek.dataset.i !== row.dataset.i) {
        peek.innerHTML = cover(p);
        peek.dataset.i = row.dataset.i;
      }
      peek.classList.add("is-on");
    });
    list.addEventListener("mouseleave", () => peek.classList.remove("is-on"));
  }

  // ---- Case study modal
  const modal = $("#modal");
  let current = 0;
  const fill = (i) => {
    current = i;
    const p = PROJECTS[i];
    $("#mCover").innerHTML = cover(p);
    $("#mMeta").textContent = `${pad(i + 1)} — ${p.category} · ${p.client} · ${p.year}`;
    $("#mTitle").textContent = p.title;
    $("#mLead").textContent = p.lead;
    $("#mGpr").innerHTML = `
      <h4>The gap:</h4><p>${esc(p.gap)}</p>
      <h4>The perspective:</h4><p>${esc(p.perspective)}</p>
      <h4>The response:</h4><p>${esc(p.response)}</p>`;
    $("#mMetrics").innerHTML = p.metrics.map(([b, s]) => `<li><b>${esc(b)}</b><span>${esc(s)}</span></li>`).join("");
    $("#mStack").innerHTML = p.stack.map(s => `<li>${esc(s)}</li>`).join("");
    $("#mNextName").textContent = PROJECTS[(i + 1) % PROJECTS.length].title;
    $(".case-modal__inner", modal).scrollTop = 0;
  };
  const open = (i) => {
    fill(i);
    viewer.classList.remove("is-on");
    peek.classList.remove("is-on");
    modal.showModal();
    document.documentElement.classList.add("modal-open");
  };
  const close = () => {
    modal.classList.add("is-closing");
    setTimeout(() => {
      modal.classList.remove("is-closing");
      modal.close();
    }, reduce ? 0 : 320);
  };
  modal.addEventListener("close", () => document.documentElement.classList.remove("modal-open"));
  modal.addEventListener("cancel", (e) => { e.preventDefault(); close(); });
  modal.addEventListener("click", (e) => { if (e.target === modal) close(); });
  $("#mClose").addEventListener("click", close);
  $("#mNext").addEventListener("click", () => {
    const inner = $(".case-modal__inner", modal);
    inner.classList.add("is-swap");
    setTimeout(() => { fill((current + 1) % PROJECTS.length); inner.classList.remove("is-swap"); }, reduce ? 0 : 250);
  });
  const opener = (e) => {
    const el = e.target.closest("[data-i]");
    if (!el) return;
    if (e.type === "keydown" && e.key !== "Enter" && e.key !== " ") return;
    e.preventDefault();
    open(+el.dataset.i);
  };
  [grid, list].forEach(c => { c.addEventListener("click", opener); c.addEventListener("keydown", opener); });

  // ---- Horizontal journey driven by vertical scroll
  const journey = $("#journey"), track = $("#track"), jbar = $("#jbar");
  const wide = matchMedia("(min-width: 900px)");
  const sizeJourney = () => {
    if (!wide.matches || reduce) { journey.style.height = ""; track.style.transform = ""; return; }
    const dist = track.scrollWidth - track.clientWidth;
    journey.style.height = `${innerHeight + dist}px`;
  };
  const moveJourney = () => {
    if (!wide.matches || reduce) return;
    const r = journey.getBoundingClientRect();
    const dist = track.scrollWidth - track.clientWidth;
    const prog = Math.min(Math.max(-r.top / (r.height - innerHeight), 0), 1);
    track.style.transform = `translate3d(${-dist * prog}px,0,0)`;
    jbar.style.transform = `scaleX(${prog})`;
  };
  let jt = false;
  addEventListener("scroll", () => { if (!jt) { jt = true; requestAnimationFrame(() => { jt = false; moveJourney(); }); } }, { passive: true });
  addEventListener("resize", () => { sizeJourney(); moveJourney(); });
  addEventListener("load", () => { sizeJourney(); moveJourney(); });
  sizeJourney();
})();
