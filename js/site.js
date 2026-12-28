/* Shared by every page: the section list, the top nav, the home index, and the poster animation. */
(function () {
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // Add, rename or reorder sections here; the nav and the home index follow.
  const SECTIONS = [
    { id: "reading", href: "reading.html", name: "Reading", desc: "Books, essays and poems, and the lines I kept." },
    { hidden: true, id: "built",   href: "built.html", name: "Built",   desc: "Things I made on my own time." },
    { id: "writing", href: "writing.html", name: "Writing", desc: "Essays and notes in my own words." },
    { id: "journal", href: "journal.html", name: "Journal", desc: "Pages scanned from my notebooks." },
    { hidden: true, id: "friends", href: "friends.html", name: "Friends", desc: "Work by people I love, and how to reach them." },
    { hidden: true, id: "gallery", href: "gallery.html", name: "Gallery", desc: "Photographs I took, and paintings." },
    { id: "random",  href: "random.html", name: "Random",  desc: "Things that don't fit anywhere else." },
    { id: "about",   href: "about.html", name: "About",   desc: "Who I am, and how to reach me." },
    { id: "private", href: "private.html", name: "Private", desc: "Locked. Only for me." },
  ];
  window.SECTIONS = SECTIONS;
  // Private stays out of the menu and the home list. The only way in is the © line in the footer.
  // Sections marked hidden: true are also left out (for now); their pages still open by direct link.
  const SHOWN = SECTIONS.filter((s) => s.id !== "private" && !s.hidden);
  const page = document.body.dataset.page;
  // The tab title is set here, not in the HTML, so link previews in messaging apps show no title.
  if (document.body.dataset.title) document.title = document.body.dataset.title;

  // Draft strip across the top of every page. Set DRAFT to false when the site is finished.
  const DRAFT = true;
  if (DRAFT) {
    const strip = document.createElement("div");
    strip.className = "draft-strip";
    strip.innerHTML = `<span class="dot" aria-hidden="true">●</span>Draft`;
    document.body.prepend(strip);
  }

  // Tab icon: always the black willow (from the Journal drawing). favicon.ico is the same one, as the fallback.
  const icon = document.createElement("link");
  icon.rel = "icon"; icon.type = "image/png"; icon.href = "images/icon/willow-2.png";
  document.head.appendChild(icon);

  // The hidden door: the whole © line in the footer opens Private. It looks like plain text.
  document.querySelectorAll(".foot-bar span").forEach((el) => {
    if (el.textContent.trim().startsWith("©")) el.innerHTML = `<a class="door" href="private.html">${el.innerHTML}</a>`;
  });

  // Top nav on every page
  document.querySelectorAll(".site-nav").forEach((nav) => {
    nav.innerHTML = SHOWN.map((s) =>
      `<a href="${s.href}"${s.id === page ? ' class="active" aria-current="page"' : ""}>${esc(s.name)}</a>`).join("");
  });

  // Home index: one big row per section
  const toc = $("#toc");
  if (toc) {
    toc.innerHTML = SHOWN.map((s) => `
      <a class="toc-row no-desc" href="${s.href}">
        <span class="toc-name">${esc(s.name)}</span>
        <span class="toc-arr" aria-hidden="true">→</span>
      </a>`).join("");
  }

  // ---------- Pictures fade in when they are ready, instead of popping in ----------
  const fadeIn = () => document.querySelectorAll("main img, .pair img").forEach((img) => {
    if (img.complete) return;
    img.classList.add("waiting");
    const done = () => img.classList.remove("waiting");
    img.addEventListener("load", done, { once: true });
    img.addEventListener("error", done, { once: true });
  });
  document.addEventListener("DOMContentLoaded", fadeIn);

  // ---------- Poster animation: plays once on hover (tap on phones), never loops ----------
  if (!$("#flip")) return;
  const ME = "images/me-4.webp";   // one picture, used in every frame
  const pic = (cls) => `<img class="${cls}" src="${ME}" alt="">`;
  // Each frame: a background tone and the photo as a strip, switching between
  // vertical and horizontal. No words: just the picture moving.
  const FRAMES = [
    ["blue",  pic("f-strip l")],
    ["dark",  pic("f-band t")],
    ["light", pic("f-strip c")],
    ["blue",  pic("f-band m")],
    ["dark",  pic("f-strip r")],
    ["light", pic("f-band b")],
  ];
  const flip = $("#flip");
  flip.innerHTML = FRAMES.map(([tone, html]) => `<div class="frame ${tone}">${html}</div>`).join("");
  new Image().src = ME;   // preload so frames don't flash empty
  const poster = $(".poster");
  let playing = false;
  function playFlip() {
    if (playing || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    playing = true;
    const frames = [...flip.children];
    let k = 0;
    const step = () => {
      frames.forEach((f, j) => f.classList.toggle("on", j === k));
      poster.dataset.tone = k < frames.length ? FRAMES[k][0] : "";
      if (k++ < frames.length) setTimeout(step, k === 1 ? 120 : 170);
      else playing = false;            // back on the resting poster; waits for the next hover
    };
    step();
  }
  // Once each time the cursor comes in. Moving counts too, so it also plays when the page
  // loads with the cursor already over the poster (no "enter" happens then).
  let inside = false;
  const enter = () => { if (!inside) { inside = true; playFlip(); } };
  poster.addEventListener("mouseenter", enter);
  poster.addEventListener("mousemove", enter);
  poster.addEventListener("mouseleave", () => { inside = false; });
  poster.addEventListener("pointerdown", (e) => {                // phones have no hover: a tap plays it
    if (e.pointerType === "touch" && !e.target.closest("a")) playFlip();
  });

})();
