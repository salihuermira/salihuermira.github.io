(function () {
  const items = window.READINGS || [];
  const TYPE_LABEL = { book: "Book", article: "Article", essay: "Essay", newsletter: "Newsletter", poem: "Poem" };
  const state = { list: "read", q: "", type: "all", tag: "all", rec: "all", view: "grid" };

  const $ = (s) => document.querySelector(s);
  const $$ = (s) => document.querySelectorAll(s);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const quoted = (h) => (/^["“‘']/.test(h) ? esc(h) : `“${esc(h)}”`);

  const hasQuotes = (r) => (r.highlights || []).length > 0;
  function inList(r) { return state.list === "quotes" ? hasQuotes(r) : r.list === state.list; }

  function matches(r) {
    if (!inList(r)) return false;
    if (state.type !== "all" && r.type !== state.type) return false;
    if (state.tag !== "all" && !(r.tags || []).includes(state.tag)) return false;
    if (state.list === "read" && state.rec !== "all" && r.recommend !== (state.rec === "yes")) return false;
    if (state.q && state.list !== "quotes") {
      const hay = [r.title, r.author, r.source, r.why, r.notes, r.wantNote, ...(r.tags || []), ...(r.highlights || [])].join(" ").toLowerCase();
      if (!hay.includes(state.q)) return false;
    }
    return true;
  }

  function recText(r) {
    if (r.list !== "read" || typeof r.recommend !== "boolean") return "";
    return r.recommend ? "Recommended" : "Not recommended";
  }

  function meta(r) {
    return [TYPE_LABEL[r.type] || r.type, r.source].filter(Boolean).map(esc).join(" · ");
  }

  // One cell in the hairline grid. Quotes live in the Quotes tab and the detail view.
  function card(r, i) {
    const blurb = r.list === "read" ? r.why : r.wantNote;
    const rec = recText(r);
    return `<button class="card t-${esc(r.type)}${r.recommend === false ? " is-no" : ""}" data-i="${i}">
      <div class="cell">
        ${r.image ? `<img class="pic" src="${esc(r.image)}" alt="" loading="lazy">` : ""}
        <div>
          <h3>${esc(r.title)}</h3>
          <p class="author">${esc(r.author)}</p>
        </div>
        ${blurb ? `<p class="why">${esc(blurb)}</p>` : ""}
        <div class="foot">
          <span class="label">${esc(TYPE_LABEL[r.type] || r.type)}${rec ? ` · <span class="${r.recommend ? "yes" : ""}">${rec}</span>` : ""}</span>
          <span class="arrow" aria-hidden="true">↘</span>
        </div>
      </div>
    </button>`;
  }

  // Repeatable "random" number between 0 and 1, so the piles look the same on every visit
  const rnd = (n) => { const x = Math.sin(n * 9301 + 49297) * 233280; return x - Math.floor(x); };

  // STACKS: readings lie flat like books piled on a table, a few per pile
  function stacks(shown) {
    const PER_PILE = 4;
    const piles = [];
    for (let k = 0; k < shown.length; k += PER_PILE) piles.push(shown.slice(k, k + PER_PILE));
    return `<div class="stacks">${piles.map((pile, p) => `
      <div class="pile">${pile.map(([r, i], k) => {
        const n = i + 1;
        const width = Math.min(100, 66 + r.title.length * .9 + rnd(n) * 10);   // longer titles, longer books
        const height = Math.round(46 + rnd(n + 7) * 26);                      // thickness
        const rot = ((rnd(n + 3) - .5) * 5).toFixed(2);                        // slight tilt
        const shift = Math.round((rnd(n + 11) - .5) * 26);                      // not perfectly aligned
        return `<button class="book${r.recommend === false ? " is-no" : ""}" data-i="${i}" title="${esc(r.title)} — ${esc(r.author)}"
            style="--w:${width}%;--h:${height}px;--rot:${rot}deg;--x:${shift}px">
            <span class="b-title">${esc(r.title)}</span>
            <span class="b-author">${esc(r.author)}</span>
          </button>`;
      }).reverse().join("")}</div>`).join("")}</div>`;
  }

  // LIST: an orderly index in columns, one column per type, framed by
  // paper slips scattered along the top and right edges.
  const TYPE_ORDER = ["book", "essay", "article", "newsletter", "poem"];
  const PLURAL = { book: "Books", essay: "Essays", article: "Articles", newsletter: "Newsletters", poem: "Poems" };

  function list(shown) {
    const cols = TYPE_ORDER
      .map((t) => [t, shown.filter(([r]) => r.type === t)])
      .filter(([, rows]) => rows.length);
    return `<div class="index-wrap">
      ${scatter(shown)}
      <div class="columns">${cols.map(([t, rows]) => `
        <section class="col">
          <h4>${PLURAL[t]}</h4>
          ${rows.map(([r, i]) => `<button class="entry" data-i="${i}" title="${esc(r.author)}">${esc(r.title)}</button>`).join("")}
        </section>`).join("")}
      </div>
    </div>`;
  }

  // Slips of paper: a title, an author or a saved quote, tilted and half off the edge
  function scatter(shown) {
    const bits = shown.flatMap(([r]) => [
      { text: r.title, kind: "s-title" },
      ...(r.highlights || []).slice(0, 1).map((h) => ({ text: h, kind: "s-quote" })),
    ]);
    const styles = ["paper", "ink", "lined", "plain"];
    const slips = [];
    const TOP = 14, SIDE = 7;   // how many slips along the top, and down the right side
    for (let k = 0; k < TOP + SIDE && bits.length; k++) {
      const b = bits[k % bits.length];
      const top = k < TOP;
      const x = top ? (k / TOP) * 100 + rnd(k) * 4 - 2 : 96 + rnd(k) * 6;     // %
      const y = top ? -28 + rnd(k + 5) * 26 : 8 + ((k - TOP) / SIDE) * 84;     // px for top row, % for side
      const w = Math.round(110 + rnd(k + 9) * 110);
      const h = Math.round(56 + rnd(k + 13) * 50);
      const rot = ((rnd(k + 17) - .5) * (top ? 22 : 40)).toFixed(1);
      const style = styles[Math.floor(rnd(k + 21) * styles.length)];
      slips.push(`<span class="slip ${style} ${b.kind}" style="left:${x.toFixed(1)}%;top:${top ? y.toFixed(0) + "px" : y.toFixed(1) + "%"};width:${w}px;height:${h}px;transform:rotate(${rot}deg)">${esc(b.text)}</span>`);
    }
    return `<div class="scatter" aria-hidden="true">${slips.join("")}</div>`;
  }

  function quoteCard(r, i, h) {
    return `<button class="quote t-${esc(r.type)}" data-i="${i}">
      <p>${quoted(h)}</p>
      <div class="foot">
        <span class="label">${esc(r.author)} · ${esc(r.title)}</span>
        <span class="arrow" aria-hidden="true">↘</span>
      </div>
    </button>`;
  }

  function fillTags() {
    const tags = [...new Set(items.filter(inList).flatMap((r) => r.tags || []))].sort();
    if (!tags.includes(state.tag)) state.tag = "all";
    $("#tag").innerHTML = '<option value="all">All topics</option>' +
      tags.map((t) => `<option value="${esc(t)}"${t === state.tag ? " selected" : ""}>${esc(t)}</option>`).join("");
  }

  function render() {
    $("#rec").hidden = state.list !== "read";
    $("#view").hidden = state.list === "quotes";
    const shown = items.map((r, i) => [r, i]).filter(([r]) => matches(r));
    const grid = $("#grid");
    let count;
    if (state.list === "quotes") {
      const quotes = shown.flatMap(([r, i]) => r.highlights.map((h) => [r, i, h]))
        .filter(([r, , h]) => !state.q || [h, r.title, r.author].join(" ").toLowerCase().includes(state.q));
      grid.className = "grid quotes";
      grid.innerHTML = quotes.map(([r, i, h]) => quoteCard(r, i, h)).join("");
      count = quotes.length;
    } else if (state.view === "stacks") {
      grid.className = "";
      grid.innerHTML = shown.length ? stacks(shown) : "";
      count = shown.length;
    } else if (state.view === "list") {
      grid.className = "";
      grid.innerHTML = shown.length ? list(shown) : "";
      count = shown.length;
    } else {
      grid.className = "grid";
      grid.innerHTML = shown.map(([r, i]) => card(r, i)).join("");
      count = shown.length;
    }
    $("#empty").textContent = state.list === "quotes" && !items.some(hasQuotes)
      ? "No saved quotes yet. They'll appear here once you add highlights."
      : "Nothing matches these filters.";
    $("#empty").hidden = count > 0;
  }

  function openDetail(r) {
    const sections = [];
    const rec = recText(r);
    if (rec) sections.push(`<h3>Would I recommend it?</h3><p class="rec${r.recommend ? " yes" : ""}">${rec}</p>${r.why ? `<p>${esc(r.why)}</p>` : ""}`);
    if (r.list === "want" && r.wantNote) sections.push(`<h3>Why it's on my list</h3><p>${esc(r.wantNote)}</p>`);
    if (r.notes) sections.push(`<h3>Notes</h3><p>${esc(r.notes)}</p>`);
    if (hasQuotes(r)) sections.push(`<h3>Highlights</h3>${r.highlights.map((h) => `<blockquote>${esc(h)}</blockquote>`).join("")}`);
    if (r.url) sections.push(`<h3>Link</h3><p><a href="${esc(r.url)}" target="_blank" rel="noopener">${esc(r.url)}</a></p>`);
    if (r.tags && r.tags.length) sections.push(`<div class="tags">${r.tags.map((t) => `<span>#${esc(t)}</span>`).join("")}</div>`);

    $("#detail-body").innerHTML = `<div class="detail-top t-${esc(r.type)}"><span class="meta">${corner(r)}</span>
      <h2>${esc(r.title)}</h2>${r.subtitle ? `<p class="subtitle">${esc(r.subtitle)}</p>` : ""}<p class="author">${esc(r.author)}</p></div>
      ${r.image ? `<figure class="detail-pic"><img src="${esc(r.image)}" alt="${esc(r.imageCaption || r.title)}">${r.imageCaption ? `<figcaption>${esc(r.imageCaption)}</figcaption>` : ""}</figure>` : ""}
      <div class="detail-body">${sections.join("")}</div>`;
    $("#detail").showModal();
  }

  // ---------- Folding columns ----------
  const COUNTS = {
    read: items.filter((r) => r.list === "read").length,
    want: items.filter((r) => r.list === "want").length,
    quotes: items.reduce((n, r) => n + (r.highlights || []).length, 0),
  };
  const CAPTION = {
    read: "Books, essays and poems I've finished. Each one says whether I'd hand it to you, and why.",
    want: "What's waiting: books I mean to get to, kept here so I stop forgetting them.",
    quotes: "Lines I marked while reading, gathered in one place. Click one to see where it came from.",
  };
  // The pull-quote over the Read list: a short line you highlighted
  const allQuotes = items.flatMap((r) => (r.highlights || []).map((h) => [r, h]));
  const pullPick = allQuotes.find(([, h]) => /^Instructions for living/.test(h))
    || allQuotes.filter(([, h]) => h.length > 30 && h.length < 110 && !h.startsWith("…"))[0];

  $$(".part").forEach((p) => {
    // A div (not a <button>) so the labels can stick to the top while you scroll past
    p.innerHTML = `<div class="strip" role="button" tabindex="0" aria-label="Open ${p.dataset.name}"><div class="strip-in">
      <span class="n">Part ${p.dataset.n}</span><span>${p.dataset.name} — ${COUNTS[p.dataset.list]}</span></div></div>`;
    const strip = p.querySelector(".strip");
    const open = () => { setList(p.dataset.list); $("#parts").scrollIntoView(); };
    strip.addEventListener("click", open);
    strip.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } });
  });

  function setList(list) {
    state.list = list;
    const part = $(`.part[data-list="${list}"]`);
    $$(".part").forEach((p) => p.classList.toggle("open", p === part));
    part.appendChild($("#body"));
    $$(".pill-tab").forEach((x) => x.classList.toggle("active", x.dataset.list === list));
    $("#kicker").textContent = "Part " + part.dataset.n;
    $("#title").innerHTML = `${esc(part.dataset.name)}<span class="count">${COUNTS[list]}</span>`;
    $("#caption").textContent = CAPTION[list];
    const pull = $("#pull");
    pull.hidden = !(list === "read" && pullPick);
    if (!pull.hidden) pull.innerHTML = `“${esc(pullPick[1])}”<cite>${esc(pullPick[0].author)}, ${esc(pullPick[0].title)}</cite>`;
    fillTags(); render();
  }
  $$(".pill-tab").forEach((b) => b.addEventListener("click", () => {
    setList(b.dataset.list);
    $("#parts").scrollIntoView();
  }));

  // ---------- Tiny pictures in the intro, and the poster's picture ----------
  const byTitle = (t) => items.findIndex((r) => r.title.toLowerCase().startsWith(t.toLowerCase()));
  function miniFor(r, quote) {
    if (r.image && !quote) return `<img src="${esc(r.image)}" alt="">`;
    if (quote) return `<span class="mini q">${esc((r.highlights || [""])[0].slice(0, 90))}</span>`;
    return `<span class="mini${r.recommend ? " b" : ""}">${esc(r.title)}</span>`;
  }
  $$(".thumb").forEach((b) => {
    const i = byTitle(b.dataset.find || b.dataset.quote);
    if (i < 0) { b.remove(); return; }
    const r = items[i];
    b.dataset.i = i;
    b.title = r.title;
    b.setAttribute("aria-label", `${r.title}, ${r.author}`);
    b.innerHTML = miniFor(r, !!b.dataset.quote);
    b.addEventListener("click", () => openDetail(r));
  });
  // ---------- Poster flipbook: plays once on hover (tap on phones), never loops ----------
  const ME = "images/me-4.jpg";   // one picture, used in every frame
  const pic = (cls) => `<img class="${cls}" src="${ME}" alt="">`;
  const corner = (l, r) => `<span class="f-meta l">${l}</span><span class="f-meta r">${r}</span>`;
  // Each frame: background tone and its HTML. The photo is always big: full height, half the poster, or full bleed.
  const FRAMES = [
    ["blue",  `<p class="f-vert serif white l">Read</p>${pic("f-tall")}<p class="f-vert cond white r">Stayed</p>${corner("A reading<br>archive", "Books<br>Essays<br>Poems")}`],
    ["dark",  `${pic("f-half")}<div class="f-side blue-bg"><p class="f-say white">Every page I kept brought me a little closer to myself.</p></div>${corner("", "Read<br>What<br>Stayed")}`],
    ["light", `${pic("f-bleed r")}<p class="f-type blue tl">Pay<br>atten-<br>tion.</p>`],
    ["blue",  `${pic("f-tall")}<p class="f-vert cond white over">Reading</p>${corner(`${COUNTS.read} read`, `${COUNTS.quotes}<br>lines kept`)}`],
    ["dark",  `${pic("f-bleed")}<p class="f-serif white bl">Be<br>astonished.</p>`],
    ["blue",  `<div class="f-side l"><p class="f-num white">${COUNTS.read}<small>read · ${COUNTS.want} waiting</small></p></div>${pic("f-half r")}`],
    ["light", `<p class="f-vert serif blue l">What</p>${pic("f-tall")}<p class="f-vert cond blue r">Stayed</p>`],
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
  poster.addEventListener("mouseenter", playFlip);             // once each time the cursor comes in
  poster.addEventListener("pointerdown", (e) => {                // phones have no hover: a tap plays it
    if (e.pointerType === "touch" && !e.target.closest("a")) playFlip();
  });

  $("#search").addEventListener("input", (e) => { state.q = e.target.value.trim().toLowerCase(); render(); });
  $("#type").addEventListener("change", (e) => { state.type = e.target.value; render(); });
  $("#tag").addEventListener("change", (e) => { state.tag = e.target.value; render(); });
  $("#rec").addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    $("#rec").querySelectorAll("button").forEach((x) => x.classList.toggle("active", x === b));
    state.rec = b.dataset.rec; render();
  });
  $("#view").addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    $("#view").querySelectorAll("button").forEach((x) => x.classList.toggle("active", x === b));
    state.view = b.dataset.view; render();
  });
  $("#grid").addEventListener("click", (e) => {
    const c = e.target.closest(".card, .quote, .book, .entry"); if (c) openDetail(items[+c.dataset.i]);
  });
  const dlg = $("#detail");
  dlg.querySelector(".close").addEventListener("click", () => dlg.close());
  dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });

  // Show the floating pill only once the big tabs have scrolled out of view
  const pill = $(".pill");
  new IntersectionObserver(([e]) => pill.classList.toggle("show", !e.isIntersecting && e.boundingClientRect.top < 0))
    .observe($(".intro"));

  setList("read");
})();
