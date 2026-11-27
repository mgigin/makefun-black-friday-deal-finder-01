// DealVerdict: a deal finder that runs from static files with no network.
// Routes (hash, so every view is a link and a screenshot can open it):
//   #/                              the list, with search and filters
//   #/?q=..&cat=..&store=..&min=..&sort=..&newlow=1   the list, pre-filtered
//   #/deal/<id>                     one deal, with its verdict and evidence
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { deals, categories, stores, CHECKED_LABEL } from "./data.js";
import { applyFilters, verdictCounts } from "./filters.js";
import { listPage, dealPage, missing } from "./views.js";

const app = document.getElementById("app");
const counts = verdictCounts(deals);

function readState() {
  const hash = location.hash || "#/";
  const [path, query] = hash.slice(2).split("?");
  const params = new URLSearchParams(query || "");
  return {
    path: path || "",
    q: params.get("q") || "",
    cat: params.get("cat") || "All",
    store: params.get("store") || "All",
    min: params.get("min") || "0",
    sort: params.get("sort") || "discount",
    newlow: params.get("newlow") === "1",
  };
}

function writeState(state) {
  const params = new URLSearchParams();
  if (state.q) params.set("q", state.q);
  if (state.cat && state.cat !== "All") params.set("cat", state.cat);
  if (state.store && state.store !== "All") params.set("store", state.store);
  if (state.min && state.min !== "0") params.set("min", state.min);
  if (state.sort && state.sort !== "discount") params.set("sort", state.sort);
  if (state.newlow) params.set("newlow", "1");
  const qs = params.toString();
  history.replaceState(null, "", "#/" + (qs ? "?" + qs : ""));
}

function render() {
  window.__shotReady = false;
  const state = readState();
  const match = (location.hash || "").match(/^#\/deal\/([^/?]+)/);
  if (match) {
    const found = deals.find((d) => d.id === decodeURIComponent(match[1]));
    document.title = `${found ? found.title : "Not found"} | DealVerdict`;
    app.innerHTML = found ? dealPage(found) : missing();
  } else {
    document.title = "DealVerdict — Black Friday deals, checked today";
    const shown = applyFilters(deals, state);
    app.innerHTML = listPage(state, shown, deals.length, counts, categories, stores);
    const q = app.querySelector("#q");
    const store = app.querySelector("#store");
    const min = app.querySelector("#min");
    const sort = app.querySelector("#sort");
    const newlow = app.querySelector("#newlow");
    const sync = () => {
      writeState({
        q: q.value,
        cat: state.cat,
        store: store.value,
        min: min.value,
        sort: sort.value,
        newlow: newlow.checked,
      });
      render();
    };
    q.addEventListener("input", sync);
    store.addEventListener("change", sync);
    min.addEventListener("change", sync);
    sort.addEventListener("change", sync);
    newlow.addEventListener("change", sync);
    app.querySelectorAll(".chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        writeState({
          q: q.value,
          cat: chip.dataset.cat,
          store: store.value,
          min: min.value,
          sort: sort.value,
          newlow: newlow.checked,
        });
        render();
      });
    });
  }
  document.getElementById("checked-line").textContent = `All ${deals.length} prices checked ${CHECKED_LABEL} · sources named on every deal.`;
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener("hashchange", render);
render();
