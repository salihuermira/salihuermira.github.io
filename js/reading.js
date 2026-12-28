(function () {
  const items = window.READINGS || [];
  const TYPE_LABEL = { book: "Book", article: "Article", essay: "Essay", newsletter: "Newsletter", poem: "Poem" };
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  function recText(r) {
    if (typeof r.recommend !== "boolean") return "";
    return r.recommend ? "Recommended" : "Not recommended";
  }

  function meta(r) {
    return [TYPE_LABEL[r.type] || r.type, r.source].filter(Boolean).map(esc).join(" · ");
  }

  // One row in the table
  function card(r, i) {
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
        ${r.why ? `<p class="why">${esc(r.why)}</p>` : ""}
        ${label ? `<span class="label">${label}</span>` : ""}
      </div>
    </button>`;
  }

  // Empty rows carry a short table on down to the footer
  const ROW = 58;
  function fillDown() {
    const grid = $("#grid");
    grid.querySelectorAll(".blank").forEach((b) => b.remove());
    if (!grid.children.length) return;
    grid.style.alignContent = "start";   // measure the rows at their natural height
    const left = grid.getBoundingClientRect().bottom - grid.lastElementChild.getBoundingClientRect().bottom;
    grid.style.alignContent = "";
    grid.insertAdjacentHTML("beforeend", `<div class="blank" style="min-height:${ROW}px" aria-hidden="true"></div>`.repeat(Math.max(0, Math.floor(left / ROW))));
  }
  window.addEventListener("resize", fillDown);
  document.fonts?.ready.then(fillDown);

  function openDetail(r) {
    const sections = [];
    const rec = recText(r);
    if (rec) sections.push(`<h3>Would I recommend it?</h3><p class="rec${r.recommend ? " yes" : ""}">${rec}</p>${r.why ? `<p>${esc(r.why)}</p>` : ""}`);
    if (r.notes) sections.push(`<h3>Notes</h3><p>${esc(r.notes)}</p>`);
    if (r.url) sections.push(`<h3>Link</h3><p><a href="${esc(r.url)}" target="_blank" rel="noopener">${esc(r.url)}</a></p>`);
    if (r.tags && r.tags.length) sections.push(`<div class="tags">${r.tags.map((t) => `<span>#${esc(t)}</span>`).join("")}</div>`);

    $("#detail-body").innerHTML = `<div class="detail-top t-${esc(r.type)}"><span class="meta">${meta(r)}</span>
      <h2>${esc(r.title)}</h2>${r.subtitle ? `<p class="subtitle">${esc(r.subtitle)}</p>` : ""}<p class="author">${esc(r.author)}</p></div>
      ${r.image ? `<figure class="detail-pic"><img src="${esc(r.image)}" alt="${esc(r.imageCaption || r.title)}">${r.imageCaption ? `<figcaption>${esc(r.imageCaption)}</figcaption>` : ""}</figure>` : ""}
      <div class="detail-body">${sections.join("")}</div>`;
    $("#detail").showModal();
  }

  $("#grid").addEventListener("click", (e) => {
    const c = e.target.closest(".card"); if (c) openDetail(items[+c.dataset.i]);
  });
  const dlg = $("#detail");
  dlg.querySelector(".close").addEventListener("click", () => dlg.close());
  dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });

  $("#grid").innerHTML = items.map(card).join("");
  fillDown();
})();
