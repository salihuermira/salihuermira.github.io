/* Draws the section pages (Built, Writing, Journal, Friends, Gallery, Private) from the files in data/. */
(function () {
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const page = document.body.dataset.page;
  const main = $("#main");
  const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const day = (d) => { const [y, m, dd] = String(d || "").split("-"); return y && m ? `${+dd || ""} ${MONTHS[+m - 1]} ${y}`.trim() : esc(d); };
  const sample = (x) => (x.sample ? '<span class="sample-tag">Sample</span>' : "");
  const links = (arr) => (arr || []).map((l) =>
    `<a href="${esc(l.url)}"${/^https?:/.test(l.url) ? ' target="_blank" rel="noopener"' : ""}>${esc(l.label)} ↗</a>`).join("");
  // width and height, so the space is kept while a picture loads
  const wh = (x) => x.size ? ` width="${x.size[0]}" height="${x.size[1]}"` : "";
  // A blank stand-in until there is a real picture
  const ph = (label, ratio = 0.8, tone = "") => `<div class="ph ${tone}" style="aspect-ratio:${ratio}"><span>${esc(label)}</span></div>`;
  // [words](link) and _words_ inside a paragraph; links to other sites open in a new tab
  const rich = (t) => esc(t)
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, w, u) => `<a href="${u}"${/^https?:/.test(u) ? ' target="_blank" rel="noopener"' : ""}>${w}</a>`)
    .replace(/(^|[\s(])_([^_]+)_(?=$|[\s).,;:!?])/g, "$1<em>$2</em>");
  const paras = (body) => (body || []).map((p) =>
    p.image ? `<figure class="essay-inline"><img src="${esc(p.image)}" alt=""${wh(p)}>${p.caption ? `<figcaption>${esc(p.caption)}</figcaption>` : ""}</figure>` :
    p.startsWith("## ") ? `<h3>${esc(p.slice(3))}</h3>` : p.startsWith("> ") ? `<blockquote>${esc(p.slice(2))}</blockquote>`
    : p.startsWith("* ") ? `<ul>${p.split("\n").map((l) => `<li>${esc(l.replace(/^\* /, "")).replace(/-&gt;/g, "→")}</li>`).join("")}</ul>`
    : p.startsWith("*") ? `<p class="footnote">${esc(p)}</p>` : `<p>${rich(p)}</p>`).join("");

  const dlg = $("#detail");
  function open(html) { $("#detail-body").innerHTML = html; dlg.showModal(); }
  if (dlg) {
    dlg.querySelector(".close").addEventListener("click", () => dlg.close());
    dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
  }
  const onPick = (sel, fn) => main.addEventListener("click", (e) => {
    if (e.target.closest("a")) return;
    const el = e.target.closest(sel); if (el) fn(+el.dataset.i);
  });

  // A section with nothing in it yet says so, instead of showing an empty grid
  const LISTS = { built: window.PROJECTS, writing: window.WRITINGS, journal: window.JOURNAL, friends: window.FRIENDS, gallery: window.GALLERY };
  if (page in LISTS && !(LISTS[page] || []).length) { main.innerHTML = '<p class="empty-note">Nothing here yet.</p>'; return; }

  // ---------- Built ----------
  if (page === "built") {
    const P = window.PROJECTS || [];
    main.innerHTML = `<div class="proj-grid">${P.map((p, i) => `
      <article class="proj" data-i="${i}" tabindex="0">
        ${p.image ? `<img class="proj-pic" src="${esc(p.image)}" alt="">` : ph("Picture of the project", 1.25, i % 2 ? "ink" : "")}
        <p class="meta">${esc(p.year)} · ${esc(p.kind)} ${sample(p)}</p>
        <h2>${esc(p.title.replace(/^Sample: /, ""))}</h2>
        <p class="sum">${esc(p.summary)}</p>
        <p class="links">${links(p.links)}</p>
      </article>`).join("")}</div>`;
    onPick(".proj", (i) => {
      const p = P[i];
      open(`<div class="detail-top"><p class="meta">${esc(p.year)} · ${esc(p.kind)}</p><h2>${esc(p.title.replace(/^Sample: /, ""))}</h2></div>
        ${p.image ? `<figure class="detail-pic"><img src="${esc(p.image)}" alt=""></figure>` : ""}
        <div class="detail-body">${paras(p.body)}<p class="links">${links(p.links)}</p>
        <div class="tags">${(p.tags || []).map((t) => `<span>#${esc(t)}</span>`).join("")}</div></div>`);
    });
  }

  // ---------- Writing: an index, and each piece opens in place (link: writing.html#slug) ----------
  if (page === "writing") {
    const W = (window.WRITINGS || []).slice().sort((a, b) => String(b.date).localeCompare(a.date));
    function show() {
      const w = W.find((x) => x.slug === decodeURIComponent(location.hash.slice(1)));
      if (w) {
        main.innerHTML = `<article class="essay">
          <a class="back" href="#">← All writing</a>
          ${sample(w) ? `<p class="meta">${sample(w)}</p>` : ""}
          <h2>${esc(w.title.replace(/^Sample: /, ""))}</h2>
          <p class="dek">${esc(w.dek)}</p>
          ${w.image && !w.imageSide ? `<figure class="essay-pic"><img src="${esc(w.image)}" alt=""${wh(w)}>${w.imageCaption ? `<figcaption>${esc(w.imageCaption)}</figcaption>` : ""}</figure>` : ""}
          <div class="essay-body">${w.image && w.imageSide ? `<figure class="essay-side"><img src="${esc(w.image)}" alt=""${wh(w)}>${w.imageCaption ? `<figcaption>${esc(w.imageCaption)}</figcaption>` : ""}</figure>` : ""}${paras(w.body)}</div>
          <img class="essay-mark" src="images/icon/willow-mark.png" alt="" width="304" height="400">
          ${w.substack ? `<p class="essay-elsewhere"><a href="${esc(w.substack)}">Tell me what you think →</a></p>` : ""}
        </article>`;
        window.scrollTo(0, $(".page-top").offsetTop + $(".page-top").offsetHeight);
      } else {
        main.innerHTML = `<ol class="w-list">${W.map((w) => `
          <li><a class="w-row" href="#${esc(w.slug)}">
            <span class="w-title">${esc(w.title.replace(/^Sample: /, ""))} ${sample(w)}</span>
            <span class="w-dek">${esc(w.dek)}</span>
          </a></li>`).join("")}</ol>`;
      }
    }
    addEventListener("hashchange", show);
    show();
  }

  // ---------- Journal: scanned pages ----------
  if (page === "journal") {
    const J = (window.JOURNAL || []).slice().sort((a, b) => String(b.date).localeCompare(a.date));
    const blank = () => `<div class="paper"><span></span></div>`;
    main.innerHTML = `<div class="scans">${J.map((j, i) => `
      <figure class="scan" data-i="${i}" tabindex="0" style="--tilt:${[-1.2, .8, -.4, 1.1, -.9, .5][i % 6]}deg">
        ${j.image ? `<img src="${esc(j.image)}" alt="Journal page, ${esc(j.date)}"${wh(j)}>` : blank()}
        ${j.caption || j.date ? `<figcaption><span class="meta">${day(j.date)} ${sample(j)}</span>${esc((j.caption || "").replace(/^Sample: /, ""))}</figcaption>` : ""}
      </figure>`).join("")}</div>`;
    onPick(".scan", (i) => {
      const j = J[i];
      open(`${j.caption || j.date ? `<div class="detail-top"><p class="meta">${day(j.date)}</p><h2>${esc((j.caption || "").replace(/^Sample: /, ""))}</h2></div>` : ""}
        <figure class="detail-pic">${j.image ? `<img src="${esc(j.image)}" alt="">` : `<div class="paper big"><span></span></div>`}</figure>
        ${j.transcript ? `<div class="detail-body"><h3>Transcript</h3><p>${esc(j.transcript)}</p></div>` : ""}`);
    });
  }

  // ---------- Friends ----------
  if (page === "friends") {
    const F = window.FRIENDS || [];
    main.innerHTML = `<div class="friends">${F.map((f, i) => `
      <article class="friend">
        <span class="f-no">${String(i + 1).padStart(2, "0")}</span>
        ${f.image ? `<img class="friend-pic" src="${esc(f.image)}" alt="Work by ${esc(f.name)}">` : ph("Their work", 1, i % 2 ? "" : "ink")}
        <div class="friend-text">
          <p class="meta">${esc(f.does)} ${sample(f)}</p>
          <h2>${esc(f.name)}</h2>
          <p class="about-line">${esc(f.about)}</p>
          ${f.work ? `<p class="work">Look at: <a href="${esc(f.work.url)}" target="_blank" rel="noopener">${esc(f.work.title)} ↗</a></p>` : ""}
          <p class="links">${links(f.links)}</p>
        </div>
      </article>`).join("")}</div>`;
  }

  // ---------- Gallery ----------
  if (page === "gallery") {
    const G = window.GALLERY || [];
    const tones = ["", "ink", "pale", "pale", "", "ink", "ink", "pale", ""];
    main.innerHTML = `<div class="filters" id="g-filter">
        <button class="active" data-k="all">All</button><button data-k="photo">Photographs</button><button data-k="painting">Paintings</button>
      </div>
      <div class="gallery">${G.map((g, i) => `
        <figure class="g-item" data-i="${i}" data-k="${esc(g.kind)}" tabindex="0">
          ${g.src ? `<img src="${esc(g.src)}" alt="${esc(g.caption)}" loading="lazy">` : ph(g.kind === "painting" ? "Painting" : "Photograph", g.ratio || 1, tones[i % tones.length])}
          <figcaption>${esc(g.caption.replace(/^Sample: /, ""))} ${sample(g)}</figcaption>
        </figure>`).join("")}</div>`;
    $("#g-filter").addEventListener("click", (e) => {
      const b = e.target.closest("button"); if (!b) return;
      $("#g-filter").querySelectorAll("button").forEach((x) => x.classList.toggle("active", x === b));
      main.querySelectorAll(".g-item").forEach((el) => { el.hidden = b.dataset.k !== "all" && el.dataset.k !== b.dataset.k; });
    });
    onPick(".g-item", (i) => {
      const g = G[i];
      open(`<figure class="detail-pic">${g.src ? `<img src="${esc(g.src)}" alt="">` : ph("", g.ratio || 1)}</figure>
        <div class="detail-body"><p class="meta">${esc(g.kind)}${g.place ? " · " + esc(g.place) : ""}${g.year ? " · " + esc(g.year) : ""}</p>
        <p class="g-cap">${esc(g.caption.replace(/^Sample: /, ""))}</p></div>`);
    });
  }

  // keyboard: Enter opens a focused card
  main && main.addEventListener("keydown", (e) => { if (e.key === "Enter" && e.target.matches("[data-i]")) e.target.click(); });

  // ---------- Private: decrypted in the browser with your password; nothing readable is stored on the site ----------
  if (page === "private") {
    const P = window.PRIVATE;
    const b64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
    async function decrypt(pw) {
      const base = await crypto.subtle.importKey("raw", new TextEncoder().encode(pw), "PBKDF2", false, ["deriveKey"]);
      const key = await crypto.subtle.deriveKey({ name: "PBKDF2", salt: b64(P.salt), iterations: P.iter, hash: "SHA-256" },
        base, { name: "AES-GCM", length: 256 }, false, ["decrypt"]);
      const plain = await crypto.subtle.decrypt({ name: "AES-GCM", iv: b64(P.iv) }, key, b64(P.ct));
      return JSON.parse(new TextDecoder().decode(plain));
    }
    const form = $("#lock"), msg = $("#lock-msg"), secret = $("#secret");
    const show = (data) => {
      form.hidden = true; secret.hidden = false;
      secret.innerHTML = `<button class="relock" id="relock">Lock again</button>` + (data.entries || []).map((x) => `
        <article class="essay secret-entry">
          ${x.date ? `<p class="meta">${day(x.date)}</p>` : ""}
          <h2>${esc(x.title)}</h2>
          <div class="essay-body">${paras(x.body)}</div>
        </article>`).join("");
      $("#relock").addEventListener("click", () => { secret.innerHTML = ""; secret.hidden = true; form.hidden = false; msg.textContent = ""; });
    };
    if (P && P.entries) { show(P); $("#relock").remove(); }   // not locked: shown straight away
    if (!P) { msg.textContent = "Nothing has been locked here yet."; form.querySelector("button").disabled = true; }
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (!P) return;
      msg.textContent = "Unlocking…";
      try {
        const data = await decrypt($("#pw").value);
        $("#pw").value = "";
        show(data);
      } catch {
        msg.textContent = "That's not the password.";
      }
    });
  }
})();
