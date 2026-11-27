// Filtering, sorting and deal arithmetic for DealVerdict. One job: given the
// deals and the user's state, return the deals to show, in order.

export const pctOff = (d) => Math.round((1 - d.price / d.was) * 100);
export const saved = (d) => Math.round((d.was - d.price) * 100) / 100;

const VERDICT_RANK = { "NEW LOW": 0, STRONG: 1, ROUTINE: 2, WEAK: 3 };

export const SORTS = {
  discount: { label: "Biggest % off", fn: (a, b) => pctOff(b) - pctOff(a) || saved(b) - saved(a) },
  saving: { label: "Biggest $ saving", fn: (a, b) => saved(b) - saved(a) || pctOff(b) - pctOff(a) },
  price: { label: "Lowest price", fn: (a, b) => a.price - b.price },
  verdict: { label: "New lows first", fn: (a, b) => VERDICT_RANK[a.verdict] - VERDICT_RANK[b.verdict] || pctOff(b) - pctOff(a) },
};

export function applyFilters(deals, state) {
  const q = (state.q || "").trim().toLowerCase();
  const min = Number(state.min || 0);
  return deals
    .filter((d) => {
      if (q && !`${d.title} ${d.store} ${d.category} ${d.verdict}`.toLowerCase().includes(q)) return false;
      if (state.cat && state.cat !== "All" && d.category !== state.cat) return false;
      if (state.store && state.store !== "All" && d.store !== state.store) return false;
      if (pctOff(d) < min) return false;
      if (state.newlow && d.verdict !== "NEW LOW") return false;
      return true;
    })
    .sort((SORTS[state.sort] || SORTS.discount).fn);
}

export function verdictCounts(deals) {
  const counts = { "NEW LOW": 0, STRONG: 0, ROUTINE: 0, WEAK: 0 };
  for (const d of deals) counts[d.verdict] = (counts[d.verdict] || 0) + 1;
  return counts;
}
