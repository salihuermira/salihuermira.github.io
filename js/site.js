/* Shared by every page: the section list, the top nav, the home index, and the poster animation. */
(function () {
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // Add, rename or reorder sections here; the nav and the home index follow.
  const SECTIONS = [
    { id: "reading", href: "reading.html", n: "I",    name: "Reading", desc: "Books, essays and poems, and the lines I kept." },
    { id: "built",   href: "built.html",   n: "II",   name: "Built",   desc: "Things I made on my own time." },
    { id: "writing", href: "writing.html", n: "III",  name: "Writing", desc: "Essays and notes in my own words." },
    { id: "journal", href: "journal.html", n: "IV",   name: "Journal", desc: "Pages scanned from my notebooks." },
    { id: "friends", href: "friends.html", n: "V",    name: "Friends", desc: "Work by people I love, and how to reach them." },
    { id: "gallery", href: "gallery.html", n: "VI",   name: "Gallery", desc: "Photographs I took, and paintings." },
    { id: "random",  href: "random.html",  n: "VII",  name: "Random",  desc: "Things that don't fit anywhere else." },
    { id: "about",   href: "about.html",   n: "VIII", name: "About",   desc: "Who I am, and how to reach me." },
    { id: "private", href: "private.html", n: "IX",   name: "Private", desc: "Locked. Only for me." },
  ];
  window.SECTIONS = SECTIONS;
  const page = document.body.dataset.page;

  const R = window.READINGS || [];
  const COUNTS = {
    read: R.filter((r) => r.list === "read").length,
    want: R.filter((r) => r.list === "want").length,
    quotes: R.reduce((n, r) => n + (r.highlights || []).length, 0),
  };
  const COUNT_LABEL = {
    reading: COUNTS.read ? `${COUNTS.read} read` : "",
    built: window.PROJECTS ? `${window.PROJECTS.length} projects` : "",
    writing: window.WRITINGS ? `${window.WRITINGS.length} pieces` : "",
    journal: window.JOURNAL ? `${window.JOURNAL.length} pages` : "",
    friends: window.FRIENDS ? `${window.FRIENDS.length} friends` : "",
    gallery: window.GALLERY ? `${window.GALLERY.length} pictures` : "",
    private: "Locked",
  };

  // Top nav on every page
  document.querySelectorAll(".site-nav").forEach((nav) => {
    nav.innerHTML = SECTIONS.map((s) =>
      `<a href="${s.href}"${s.id === page ? ' class="active" aria-current="page"' : ""}>${esc(s.name)}</a>`).join("");
  });

  // Home index: one big row per section
  const toc = $("#toc");
  if (toc) {
    toc.innerHTML = SECTIONS.map((s) => `
      <a class="toc-row${s.id === "private" ? " locked" : ""}" href="${s.href}">
        <span class="toc-n">${s.n}</span>
        <span class="toc-name">${esc(s.name)}</span>
        <span class="toc-desc">${esc(s.desc)}</span>
        <span class="toc-count">${esc(COUNT_LABEL[s.id] || "")}</span>
        <span class="toc-arr" aria-hidden="true">→</span>
      </a>`).join("");
  }

  // ---------- Poster animation: plays once on hover (tap on phones), never loops ----------
  if (!$("#flip")) return;
  const ME = "images/me-4.jpg";   // one picture, used in every frame
  const pic = (cls) => `<img class="${cls}" src="${ME}" alt="">`;
  const corner = (l, r) => `<span class="f-meta l">${l}</span><span class="f-meta r">${r}</span>`;
  // Each frame: background tone and its HTML. The photo is always big: full height, half the poster, or full bleed.
  // Words cover the whole site; counts come from the data files loaded on the home page.
  const n = (arr) => (arr || []).length;
  const FRAMES = [
    ["blue",  `<p class="f-vert serif white l">Read</p>${pic("f-tall")}<p class="f-vert cond white r">Built</p>${corner("A personal<br>website", "Reading<br>Writing<br>Journal")}`],
    ["dark",  `${pic("f-half")}<div class="f-side blue-bg"><p class="f-say white">A place for what I read, make, write, and keep.</p></div>${corner("", "Made<br>Read<br>Kept")}`],
    ["light", `${pic("f-bleed r")}<p class="f-type blue tl">Pay<br>atten-<br>tion.</p>`],
    ["blue",  `${pic("f-tall")}<p class="f-vert cond white over">Writing</p>${corner(`${COUNTS.read} read`, `${n(window.PROJECTS)}<br>projects`)}`],
    ["dark",  `${pic("f-bleed")}<p class="f-serif white bl">Be<br>astonished.</p>`],
    ["blue",  `<div class="f-side l"><p class="f-num white">${COUNTS.read}<small>read · ${n(window.PROJECTS)} built · ${n(window.WRITINGS)} written · ${n(window.JOURNAL)} pages</small></p></div>${pic("f-half r")}`],
    ["light", `<p class="f-vert serif blue l">Made</p>${pic("f-tall")}<p class="f-vert cond blue r">Kept</p>`],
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
