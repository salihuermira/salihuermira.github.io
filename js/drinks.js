/* Ranks each drink by its average score per bar. Data: data/drinks.js */
(function () {
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const M = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const day = (d) => { const [y, m, dd] = String(d || "").split("-"); return y && m && dd ? `${+dd} ${M[+m - 1]} ${y}` : ""; };
  const avg = (a) => (a.length ? a.reduce((x, y) => x + y, 0) / a.length : null);
  const one = (x) => (x == null ? "–" : (Math.round(x * 10) / 10).toFixed(1));
  const all = window.DRINKS || [];
  const CATS = window.DRINK_CATEGORIES || {};
  // One person's score for one drink: a plain number, or the average of the categories they filled in
  const total = (x) => (x && typeof x === "object" ? avg(Object.values(x).filter(Number.isFinite)) : x);

  function rank(drink) {
    const bars = new Map();
    for (const v of all.filter((x) => x.drink === drink)) {
      if (!bars.has(v.bar)) bars.set(v.bar, []);
      bars.get(v.bar).push(v);
    }
    return [...bars.values()].map((visits) => {
      visits.sort((a, b) => String(b.date).localeCompare(String(a.date)));
      const people = {};
      visits.forEach((v) => Object.entries(v.scores || {}).forEach(([who, x]) => {
        const n = total(x);
        if (n != null) (people[who] ||= []).push(n);
      }));
      const cats = (CATS[drink] || []).map((c) => ({
        ...c,
        score: avg(visits.flatMap((v) => Object.values(v.scores || {}).map((x) => x?.[c.id])).filter(Number.isFinite)),
        detail: visits.map((v) => v.details?.[c.id]).find(Boolean),
      }));
      return { ...visits[0], visits: visits.length, people, cats, score: avg(Object.values(people).flat()) };
    }).sort((a, b) => (b.score ?? -1) - (a.score ?? -1));
  }

  // The whole list of bars, with the score for each drink once there is one
  const E = rank("espresso"), A = rank("amaretto");
  const cell = (list, bar, drink) => {
    const score = list.find((r) => r.bar === bar.name)?.score;
    return score == null && bar.serves && !bar.serves.includes(drink) ? '<span class="d-none">Not served</span>' : one(score);
  };
  // Opens Google Maps on the bar's name and address; set "map" on a bar to use an exact link instead
  const mapUrl = (b) => b.map || "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent([b.name, b.street, "Berlin"].filter(Boolean).join(", "));
  const bars = [...(window.DRINK_BARS || [])];
  [...E, ...A].forEach((r) => { if (!bars.some((b) => b.name === r.bar)) bars.push({ name: r.bar, area: r.area }); });
  document.getElementById("bars").innerHTML = `
    <table><caption>The bars</caption>
      <thead><tr><th scope="col">Bar</th><th scope="col">Espresso martini</th><th scope="col">Amaretto sour</th></tr></thead>
      <tbody>${bars.map((b) => `<tr><th scope="row"><a href="${esc(mapUrl(b))}" target="_blank" rel="noopener" title="Open in Google Maps">${esc(b.name)} ↗</a><small>${[b.street, b.area].filter(Boolean).map(esc).join(", ")}</small></th>
        <td>${cell(E, b, "espresso")}</td><td>${cell(A, b, "amaretto")}</td></tr>`).join("")}</tbody>
    </table>`;

  // One ranked bar for one drink; the first is the best so far
  const row = (r, i) => `
        <li class="d-row${i === 0 ? " best" : ""}">
          <span class="d-rank">${i + 1}</span>
          <div>
            ${i === 0 ? '<p class="d-best">Best so far</p>' : ""}
            <h3>${esc(r.bar)}</h3>
            <p class="meta">${[esc(r.area), r.price != null ? `€${esc(r.price)}` : "", day(r.date), r.visits > 1 ? `${r.visits} visits` : ""].filter(Boolean).join(" · ")}${r.sample ? ' <span class="sample-tag">Sample</span>' : ""}</p>
            ${r.note ? `<p class="d-note">${esc(r.note)}</p>` : ""}
            ${r.cats.some((c) => c.score != null) ? `<ul class="d-cats">${r.cats.map((c) =>
              `<li><span>${esc(c.name)}${c.detail ? `<i>${esc(c.detail)}</i>` : ""}</span><b>${one(c.score)}</b></li>`).join("")}</ul>` : ""}
            <p class="d-people">${Object.entries(r.people).map(([who, n]) => `<span>${esc(who)} ${one(avg(n))}</span>`).join("")}</p>
          </div>
          <span class="d-score">${one(r.score)}<small>/10</small></span>
        </li>`;

  for (const [drink, name] of [["espresso", "Espresso martini"], ["amaretto", "Amaretto sour"]]) {
    const rows = rank(drink);
    document.getElementById(drink).innerHTML = `
      <h2>${name}</h2>
      <p class="meta">${rows.length ? `${rows.length} ${rows.length === 1 ? "bar" : "bars"} scored` : "No scores yet"}</p>
      ${(CATS[drink] || []).length ? `<details class="d-how"><summary>How we judge it</summary><ol>${CATS[drink].map((c) =>
        `<li><b>${esc(c.name)}</b> ${esc(c.what)}</li>`).join("")}</ol></details>` : ""}
      <ol class="d-list"${rows.length ? "" : " hidden"}>${rows.slice(0, 3).map(row).join("")}</ol>
      ${rows.length > 3 ? `<details class="d-more"><summary>More bars</summary><ol class="d-list">${rows.slice(3).map((r, i) => row(r, i + 3)).join("")}</ol></details>` : ""}`;
  }
})();
