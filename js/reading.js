(function () {
  const items = window.READINGS || [];
  const TYPE_LABEL = { book: "Book", article: "Article", essay: "Essay", newsletter: "Newsletter", poem: "Poem" };
  const NAMES = { read: "Read", want: "Want to read", quotes: "Quotes" };
  const state = { list: "read", q: "", rec: "all" };

  const $ = (s) => document.querySelector(s);
  const $$ = (s) => document.querySelectorAll(s);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const quoted = (h) => (/^["“‘']/.test(h) ? esc(h) : `“${esc(h)}”`);

  const hasQuotes = (r) => (r.highlights || []).length > 0;
  function inList(r) { return state.list === "quotes" ? hasQuotes(r) : r.list === state.list; }

  function matches(r) {
    if (!inList(r)) return false;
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
    // Books are the norm, so only other kinds get a label
    const label = [r.type === "book" ? "" : esc(TYPE_LABEL[r.type] || r.type),
      rec ? `<span class="${r.recommend ? "yes" : ""}">${rec}</span>` : ""].filter(Boolean).join(" · ");
    return `<button class="card t-${esc(r.type)}${r.recommend === false ? " is-no" : ""}" data-i="${i}">
      <div class="cell">
        ${r.image ? `<img class="pic" src="${esc(r.image)}" alt="" loading="lazy">` : ""}
        <div>
          <h3>${esc(r.title)}</h3>
          <p class="author">${esc(r.author)}</p>
        </div>
        ${blurb ? `<p class="why">${esc(blurb)}</p>` : ""}
        ${label ? `<span class="label">${label}</span>` : ""}
      </div>
    </button>`;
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

  function render() {
    $("#rec").hidden = state.list !== "read" || !items.some((r) => typeof r.recommend === "boolean");
    const shown = items.map((r, i) => [r, i]).filter(([r]) => matches(r));
    const grid = $("#grid");
    let count;
    if (state.list === "quotes") {
      const quotes = shown.flatMap(([r, i]) => r.highlights.map((h) => [r, i, h]))
        .filter(([r, , h]) => !state.q || [h, r.title, r.author].join(" ").toLowerCase().includes(state.q));
      grid.className = "grid quotes";
      grid.innerHTML = quotes.map(([r, i, h]) => quoteCard(r, i, h)).join("");
      count = quotes.length;
    } else {
      grid.className = "grid";
      grid.innerHTML = shown.map(([r, i]) => card(r, i)).join("");
      count = shown.length;
    }
    $("#empty").textContent = state.list === "quotes" && !items.some(hasQuotes)
      ? "No saved quotes yet. They'll appear here once you add highlights."
      : "Nothing matches.";
    $("#empty").hidden = count > 0;
    fillDown();
  }

  // Empty cells: finish the last row, then carry the table on down to the footer
  const ROW = 58;
  function fillDown() {
    const grid = $("#grid");
    grid.querySelectorAll(".blank").forEach((b) => b.remove());
    const n = grid.children.length;
    if (!n) return;
    grid.style.alignContent = "start";   // measure the rows at their natural height
    const cols = getComputedStyle(grid).gridTemplateColumns.split(" ").length;
    const left = grid.getBoundingClientRect().bottom - grid.lastElementChild.getBoundingClientRect().bottom;
    const blanks = (cols - (n % cols)) % cols + Math.max(0, Math.floor(left / ROW)) * cols;
    grid.style.alignContent = "";
    grid.insertAdjacentHTML("beforeend", `<div class="blank" style="min-height:${ROW}px" aria-hidden="true"></div>`.repeat(blanks));
  }
  window.addEventListener("resize", fillDown);
  document.fonts?.ready.then(fillDown);

  function openDetail(r) {
    const sections = [];
    const rec = recText(r);
    if (rec) sections.push(`<h3>Would I recommend it?</h3><p class="rec${r.recommend ? " yes" : ""}">${rec}</p>${r.why ? `<p>${esc(r.why)}</p>` : ""}`);
    if (r.list === "want" && r.wantNote) sections.push(`<h3>Why it's on my list</h3><p>${esc(r.wantNote)}</p>`);
    if (r.notes) sections.push(`<h3>Notes</h3><p>${esc(r.notes)}</p>`);
    if (r.url) sections.push(`<h3>Link</h3><p><a href="${esc(r.url)}" target="_blank" rel="noopener">${esc(r.url)}</a></p>`);
    if (r.tags && r.tags.length) sections.push(`<div class="tags">${r.tags.map((t) => `<span>#${esc(t)}</span>`).join("")}</div>`);

    $("#detail-body").innerHTML = `<div class="detail-top t-${esc(r.type)}"><span class="meta">${meta(r)}</span>
      <h2>${esc(r.title)}</h2>${r.subtitle ? `<p class="subtitle">${esc(r.subtitle)}</p>` : ""}<p class="author">${esc(r.author)}</p></div>
      ${r.image ? `<figure class="detail-pic"><img src="${esc(r.image)}" alt="${esc(r.imageCaption || r.title)}">${r.imageCaption ? `<figcaption>${esc(r.imageCaption)}</figcaption>` : ""}</figure>` : ""}
      <div class="detail-body">${sections.join("")}</div>`;
    $("#detail").showModal();
  }

  // ---------- The three lists ----------
  function setList(list) {
    state.list = list;
    $$(".pill-tab").forEach((x) => x.classList.toggle("active", x.dataset.list === list));
    $("#title").textContent = NAMES[list];
    render();
  }
  $$(".pill-tab").forEach((b) => b.addEventListener("click", () => {
    setList(b.dataset.list);
    if ($("#body").getBoundingClientRect().top < 0) $("#body").scrollIntoView();
  }));

  $("#search").addEventListener("input", (e) => { state.q = e.target.value.trim().toLowerCase(); render(); });
  $("#rec").addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    $("#rec").querySelectorAll("button").forEach((x) => x.classList.toggle("active", x === b));
    state.rec = b.dataset.rec; render();
  });
  $("#grid").addEventListener("click", (e) => {
    const c = e.target.closest(".card, .quote"); if (c) openDetail(items[+c.dataset.i]);
  });
  const dlg = $("#detail");
  dlg.querySelector(".close").addEventListener("click", () => dlg.close());
  dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });

  setList("read");
})();
