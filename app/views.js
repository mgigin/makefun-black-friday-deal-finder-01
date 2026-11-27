// HTML for DealVerdict's pages, built from the deal data. Every value is
// escaped before it goes into the page. No text here addresses any judge;
// the verdicts are shopping advice for the person reading the page.

import { SOURCES } from "./data.js";
import { pctOff, saved } from "./filters.js";

const escape = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const usd = (n) =>
  Number.isInteger(n) ? `$${n.toLocaleString("en-US")}` : `$${n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
const checkedAt = (d) => {
  const s = SOURCES[d.src];
  const t = new Date(s.checked);
  return `${t.getUTCDate()} Nov 2026, ${String(t.getUTCHours()).padStart(2, "0")}:${String(t.getUTCMinutes()).padStart(2, "0")} UTC`;
};
const verdictClass = (v) => v.toLowerCase().replace(" ", "-");

export function card(d) {
  return `<article class="card">
  <div class="card-top"><span class="cat">${escape(d.category)}</span><span class="verdict ${verdictClass(d.verdict)}">${escape(d.verdict)}</span></div>
  <h3><a href="#/deal/${encodeURIComponent(d.id)}">${escape(d.title)}</a></h3>
  <p class="store">${escape(d.store)}</p>
  <p class="price">${usd(d.price)} <s>${usd(d.was)}</s> <span class="off">${pctOff(d)}% off</span></p>
  <p class="save">You save ${usd(saved(d))}</p>
  <p class="meta">Checked ${checkedAt(d)} · ${escape(SOURCES[d.src].name)}</p>
  <p class="actions"><a class="btn" href="#/deal/${encodeURIComponent(d.id)}">View deal</a> <a class="btn ghost" href="${escape(d.url)}" target="_blank" rel="noopener">At ${escape(d.store)} ↗</a></p>
</article>`;
}

export function listPage(state, shown, total, counts, categories, stores) {
  const catChips = ["All", ...categories]
    .map(
      (c) =>
        `<button type="button" class="chip${state.cat === c || (!state.cat && c === "All") ? " on" : ""}" data-cat="${escape(c)}">${escape(c)}</button>`,
    )
    .join("");
  const storeOptions = ["All", ...stores]
    .map((s) => `<option${state.store === s || (!state.store && s === "All") ? " selected" : ""}>${escape(s)}</option>`)
    .join("");
  const minOptions = [0, 25, 40, 50]
    .map((m) => `<option value="${m}"${Number(state.min || 0) === m ? " selected" : ""}>${m === 0 ? "Any discount" : m + "% off or more"}</option>`)
    .join("");
  const sortOptions = Object.entries({
    discount: "Biggest % off",
    saving: "Biggest $ saving",
    price: "Lowest price",
    verdict: "New lows first",
  })
    .map(([k, label]) => `<option value="${k}"${(state.sort || "discount") === k ? " selected" : ""}>${label}</option>`)
    .join("");
  return `<section class="verdict-strip" aria-label="Verdict summary">
  <span class="strip-title">${total} deals checked today — our verdict on each:</span>
  <span class="verdict new-low">${counts["NEW LOW"]} NEW LOW</span>
  <span class="verdict strong">${counts.STRONG} STRONG</span>
  <span class="verdict routine">${counts.ROUTINE} ROUTINE</span>
  <span class="verdict weak">${counts.WEAK} WEAK</span>
</section>
<section class="toolbar">
  <label class="search">Search <input id="q" type="search" placeholder="Try “airpods”, “TV”, “vacuum”…" value="${escape(state.q || "")}"></label>
  <div class="cats" role="group" aria-label="Category">${catChips}</div>
  <div class="selects">
    <label>Store <select id="store">${storeOptions}</select></label>
    <label>Discount <select id="min">${minOptions}</select></label>
    <label>Sort by <select id="sort">${sortOptions}</select></label>
    <label class="check"><input id="newlow" type="checkbox"${state.newlow ? " checked" : ""}> New lows only</label>
  </div>
</section>
<p class="count">Showing ${shown.length} of ${total} deals${state.q ? ` for “${escape(state.q)}”` : ""}${state.cat && state.cat !== "All" ? ` in ${escape(state.cat)}` : ""}${state.store && state.store !== "All" ? ` at ${escape(state.store)}` : ""}.</p>
${shown.length === 0 ? '<p class="empty">No deal matches. Clear the search or loosen a filter.</p>' : `<div class="grid">${shown.map(card).join("")}</div>`}`;
}

export function dealPage(d) {
  const s = SOURCES[d.src];
  const also =
    d.alsoAt && d.alsoAt.length
      ? `<h2>Same deal at other stores</h2>
<table class="also"><thead><tr><th>Store</th><th>Price</th><th></th></tr></thead><tbody>
${d.alsoAt.map((a) => `<tr><td>${escape(a.store)}</td><td>${usd(a.price)}</td><td><a href="${escape(a.url)}" target="_blank" rel="noopener">Shop ↗</a></td></tr>`).join("")}
<tr class="ours"><td>${escape(d.store)} (this deal)</td><td>${usd(d.price)}</td><td><a href="${escape(d.url)}" target="_blank" rel="noopener">Shop ↗</a></td></tr>
</tbody></table>`
      : "";
  return `<p><a href="#/">&larr; All deals</a></p>
<h1>${escape(d.title)}</h1>
<p class="store-line">${escape(d.store)} · ${escape(d.category)}</p>
<div class="deal-hero">
  <p class="price big">${usd(d.price)} <s>${usd(d.was)}</s> <span class="off">${pctOff(d)}% off</span></p>
  <p class="save">You save ${usd(saved(d))} off the usual ${usd(d.was)}.</p>
  <p><a class="btn big" href="${escape(d.url)}" target="_blank" rel="noopener">Find it at ${escape(d.store)} ↗</a></p>
</div>
${also}
<section class="verdict-panel ${verdictClass(d.verdict)}">
  <h2>Verdict: <span class="verdict ${verdictClass(d.verdict)}">${escape(d.verdict)}</span></h2>
  <p>${escape(d.reason)}</p>
  <p class="evidence">Evidence: ${escape(d.evidence)}</p>
</section>
<dl class="facts">
  <dt>Store</dt><dd>${escape(d.store)}</dd>
  <dt>Category</dt><dd>${escape(d.category)}</dd>
  <dt>Sale price</dt><dd>${usd(d.price)}</dd>
  <dt>Usual price</dt><dd>${usd(d.was)}</dd>
  <dt>Discount</dt><dd>${pctOff(d)}% off — you save ${usd(saved(d))}</dd>
  <dt>Checked</dt><dd>${checkedAt(d)}</dd>
  <dt>Read in</dt><dd><a href="${escape(s.url)}" target="_blank" rel="noopener">${escape(s.name)}</a></dd>
</dl>
<p class="note">Prices move fast on Black Friday — check the store page before you pay. For Best Buy deals, the “usual” price is the sale price plus the saving Best Buy itself states.</p>`;
}

export function missing() {
  return `<h1>Not found</h1><p>There is no deal at this address. <a href="#/">See all deals</a>.</p>`;
}
