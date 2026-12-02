"use strict";

const SORTS = ["seeders-desc", "leechers-desc", "added-desc", "size-desc", "size-asc", "name-asc"];
const CATEGORY_ORDER = ["Movies", "TV", "Audio", "Books", "Games", "Software", "Other"];

function sortResults(rows, sort) {
  const [field, direction] = sort.split("-");
  const sign = direction === "asc" ? 1 : -1;
  const names = new Intl.Collator(undefined, {numeric: true, sensitivity: "base"});
  return [...rows].sort((a, b) => {
    if (field === "name") return names.compare(a.name, b.name) * sign;
    const left = Number.isFinite(a[field]) ? a[field] : null;
    const right = Number.isFinite(b[field]) ? b[field] : null;
    if (left === null && right !== null) return 1;
    if (right === null && left !== null) return -1;
    return (left !== null && right !== null ? (left - right) * sign : 0) || names.compare(a.name, b.name);
  });
}

function formatSize(bytes) {
  if (!Number.isFinite(bytes) || bytes < 0) return "—";
  if (bytes < 1024) return `${bytes} B`;
  const units = ["B", "KiB", "MiB", "GiB", "TiB", "PiB", "EiB"];
  const power = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1);
  return `${(bytes / 1024 ** power).toFixed(1)} ${units[power]}`;
}

function filterResults(rows, source, seededOnly, category = "all") {
  return rows.filter(row => (source === "all" || row.sources.some(item => item.id === source)) &&
    (category === "all" || row.category === category) &&
    (!seededOnly || (Number.isFinite(row.seeders) && row.seeders > 0)));
}

// Same semantics as the server: one row per info hash, best known stats, union of sources.
function mergeRows(existing, incoming) {
  const merged = existing.map(row => ({...row, sources: [...row.sources]}));
  const byHash = new Map(merged.filter(row => row.hash).map(row => [row.hash, row]));
  for (const row of incoming) {
    const match = row.hash ? byHash.get(row.hash) : null;
    if (!match) {
      merged.push({...row, sources: [...row.sources]});
      if (row.hash) byHash.set(row.hash, merged[merged.length - 1]);
      continue;
    }
    for (const field of ["seeders", "leechers"]) {
      const values = [match[field], row[field]].filter(Number.isFinite);
      match[field] = values.length ? Math.max(...values) : null;
    }
    if (!Number.isFinite(match.size)) match.size = row.size;
    if (Number.isFinite(row.added) && (!Number.isFinite(match.added) || row.added < match.added)) match.added = row.added;
    match.magnet = match.magnet || row.magnet;
    const categories = [match.category, row.category].filter(value => CATEGORY_ORDER.includes(value));
    if (categories.length) match.category = categories.sort((a, b) => CATEGORY_ORDER.indexOf(a) - CATEGORY_ORDER.indexOf(b))[0];
    for (const source of row.sources) if (!match.sources.some(item => item.id === source.id)) match.sources.push(source);
  }
  return merged;
}

function stateFromParams(params) {
  const sort = params.get("sort");
  const category = params.get("category");
  return {
    query: (params.get("q") || "").slice(0, 200),
    sort: SORTS.includes(sort) ? sort : "seeders-desc",
    source: params.get("source") || "all",
    category: CATEGORY_ORDER.includes(category) ? category : "all",
    seeded: params.get("seeded") === "1",
  };
}

function paramsFromState(state) {
  const params = new URLSearchParams();
  if (state.query) params.set("q", state.query);
  if (state.sort !== "seeders-desc") params.set("sort", state.sort);
  if (state.source && state.source !== "all") params.set("source", state.source);
  if (state.category && state.category !== "all") params.set("category", state.category);
  if (state.seeded) params.set("seeded", "1");
  return params;
}

function initialize() {
  const $ = id => document.getElementById(id);
  const node = (tag, text, className) => {
    const element = document.createElement(tag);
    if (text !== undefined) element.textContent = text;
    if (className) element.className = className;
    return element;
  };
  const link = (text, url, className) => {
    const element = node("a", text, className);
    element.href = url;
    if (!url.startsWith("magnet:")) {
      element.target = "_blank";
      element.rel = "noopener noreferrer";
    }
    return element;
  };
  let rows = [], sources = [], busy = false, searched = false, visible = 100, toastTimer, currentTitle = null;
  let backend = {connected: false, error: null, url: "http://127.0.0.1:9117", setupIssues: []};
  const announce = text => { $("status-message").textContent = text; };
  const toast = text => {
    $("toast").textContent = text;
    $("toast").hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { $("toast").hidden = true; }, 3000);
  };

  // Clipboard permission is refused in some browsers/tabs, so fall back to the old
  // selection trick before telling the user to copy the link by hand.
  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      const area = node("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.append(area);
      area.select();
      let copied = false;
      try {
        copied = document.execCommand("copy");
      } catch {
        copied = false;
      }
      area.remove();
      return copied;
    }
  }
  function showConnections(backend) {
    const extra = sources.filter(source => !source.direct).length;
    $("search-hint").textContent = `${sources.length} public sources · parallel search · no private trackers`;
    $("connection-summary").textContent = `${sources.length} sources ready to query: 2 direct connections and ${extra} configured public Jackett indexers. Readiness is not a guarantee of site availability.`;
    $("coverage").hidden = !backend.error;
    $("coverage").classList.toggle("warning", Boolean(backend.error));
    $("coverage-text").textContent = backend.error || "";
    for (const id of ["backend-link", "dialog-backend-link"]) $(id).href = backend.url;
    $("connection-list").replaceChildren(...sources.map(source => link(source.name, source.url, "source-pill")));
  }

  function showSources(statuses, loading = false) {
    $("source-status").replaceChildren(...statuses.map(source => {
      const pill = node("span", undefined, `source-pill ${loading ? "loading" : source.status || "idle"}`);
      pill.append(node("span", undefined, "dot"), node("span", source.name));
      if (source.status === "ok" && !loading) pill.append(node("span", source.count.toLocaleString()));
      pill.title = loading ? "Searching…" : source.error || (source.status === "ok" ? `${source.count} results in ${source.elapsed}s` : `Ready to search (${source.direct ? "direct API/RSS" : "Jackett"})`);
      return pill;
    }));
  }

  function showErrors(statuses, current) {
    const failed = statuses.filter(source => source.status === "error");
    const failures = failed.map(source => `${source.name}: ${source.error}`);
    if (current.error) failures.push(current.error);
    for (const issue of current.setupIssues || []) failures.push(`Setup — ${issue.name}: ${issue.error}`);
    $("errors").hidden = !failures.length;
    $("retry-button").hidden = !failed.length;
    $("error-summary").textContent = `${failures.length} source/connection issue${failures.length === 1 ? "" : "s"} — view details`;
    $("error-list").replaceChildren(...failures.map(message => node("li", message)));
  }

  const readControls = () => ({
    query: $("query").value.trim(), sort: $("sort").value, source: $("source-filter").value,
    category: $("category-filter").value, seeded: $("seeded-only").checked,
  });

  function applyControls(state) {
    $("query").value = state.query;
    $("sort").value = SORTS.includes(state.sort) ? state.sort : "seeders-desc";
    $("seeded-only").checked = Boolean(state.seeded);
    for (const [id, value] of [["source-filter", state.source], ["category-filter", state.category]]) {
      if ([...$(id).options].some(option => option.value === value)) $(id).value = value;
    }
  }

  function syncUrl(state) {
    const params = paramsFromState(state);
    history.replaceState(null, "", params.toString() ? `/?${params}` : "/");
  }

  function age(seconds) {
    if (!Number.isFinite(seconds)) return "—";
    const days = Math.floor((Date.now() / 1000 - seconds) / 86400);
    if (days < 0) return new Date(seconds * 1000).toLocaleDateString();
    if (!days) return "Today";
    return days < 365 ? `${days}d ago` : `${Math.floor(days / 365)}y ago`;
  }

  function tableRow(row) {
    const tr = node("tr");
    const nameCell = node("td", undefined, "name-cell");
    const nameLink = row.sources.find(source => source.url);
    const nameButton = node("button", row.name, "torrent-name");
    nameButton.type = "button";
    nameButton.title = "Show details, magnet and .torrent file";
    nameButton.addEventListener("click", () => showDetails(row));
    nameCell.append(nameButton);
    const meta = node("div", undefined, "torrent-meta");
    for (const source of row.sources) meta.append(source.url ? link(source.name, source.url) : node("span", source.name));
    nameCell.append(meta);
    tr.append(nameCell);
    tr.append(node("td", formatSize(row.size), `numeric ${row.size === null ? "unknown" : ""}`));
    tr.lastChild.dataset.label = "Size";
    for (const field of ["seeders", "leechers"]) {
      const known = Number.isFinite(row[field]);
      const cell = node("td", known ? row[field].toLocaleString() : "—", `numeric ${known ? field === "seeders" ? "seeds" : "" : "unknown"}`);
      cell.title = known ? "Source-reported; not independently verified" : "Not reported; not the same as zero";
      cell.dataset.label = field === "seeders" ? "Seeds" : "Leeches";
      tr.append(cell);
    }
    const added = node("td", age(row.added), "age");
    added.dataset.label = "Added";
    if (Number.isFinite(row.added)) added.title = new Date(row.added * 1000).toLocaleString();
    tr.append(added);
    const actions = node("td", undefined, "actions");
    if (row.magnet && row.magnet.startsWith("magnet:?")) {
      const magnet = link("Magnet ↗", row.magnet, "magnet-button");
      magnet.title = "Open in your torrent client (does nothing if none is installed — use ⧉ to copy)";
      magnet.addEventListener("click", () => {
        copyText(row.magnet).then(copied => { if (copied) toast("Magnet copied — handing it to your torrent client"); });
      });
      actions.append(magnet);
      const copy = node("button", "⧉", "copy-button");
      copy.type = "button";
      copy.title = "Copy magnet link";
      copy.setAttribute("aria-label", `Copy magnet link for ${row.name}`);
      copy.addEventListener("click", async () => {
        if (await copyText(row.magnet)) toast("Magnet link copied");
        else toast("This browser blocks clipboard access — right-click Magnet ↗ and copy the link address.");
      });
      actions.append(copy);
    } else if (nameLink) {
      actions.append(link("Source ↗", nameLink.url, "magnet-button"));
    } else {
      actions.append(node("span", "—", "unknown"));
    }
    tr.append(actions);
    return tr;
  }

  function showTitle(info) {
    const card = $("title-card");
    currentTitle = info && info.name ? info : null;
    if (!info || !info.name) {
      card.hidden = true;
      return;
    }
    $("title-kind").textContent = info.kind || "Title";
    $("title-name").textContent = info.name;
    $("title-meta").textContent = [info.year, info.minutes ? `${info.minutes} min` : "", info.rated, info.genre]
      .filter(Boolean).join(" · ");
    const blurb = $("title-blurb");
    blurb.textContent = info.blurb || "";
    blurb.hidden = !info.blurb;
    const art = $("title-art");
    art.hidden = !info.art;
    if (info.art) {
      art.src = info.art;
      art.alt = `${info.name} artwork`;
    } else {
      art.removeAttribute("src");
    }
    const link = $("title-link");
    link.hidden = !info.link;
    if (info.link) link.href = info.link;
    card.hidden = false;
  }

  // Clicking a name opens this instead of leaving the page: the row already has
  // the magnet, the metadata and (for most sources) a direct .torrent URL.
  function showDetails(row) {
    $("details-name").textContent = row.name;
    const facts = [
      ["Category", row.category || "—"],
      ["Size", formatSize(row.size)],
      ["Seeders", Number.isFinite(row.seeders) ? row.seeders.toLocaleString() : "—"],
      ["Leechers", Number.isFinite(row.leechers) ? row.leechers.toLocaleString() : "—"],
      ["Added", Number.isFinite(row.added) ? new Date(row.added * 1000).toLocaleString() : "—"],
      ["Info hash", row.hash || "—"],
    ];
    $("details-facts").replaceChildren(...facts.flatMap(([label, value]) => [node("dt", label), node("dd", String(value))]));
    const magnet = row.magnet && row.magnet.startsWith("magnet:?") ? row.magnet : null;
    const site = row.sources.find(source => source.url);
    const magnetLink = $("details-magnet"), copy = $("details-copy");
    const torrent = $("details-torrent"), siteLink = $("details-site");
    magnetLink.hidden = !magnet;
    copy.hidden = !magnet;
    if (magnet) {
      magnetLink.href = magnet;
      copy.onclick = async () => {
        if (await copyText(magnet)) toast("Magnet link copied");
        else toast("This browser blocks clipboard access — right-click Magnet ↗ and copy the link address.");
      };
    }
    torrent.hidden = !row.torrent;
    if (row.torrent) torrent.href = row.torrent;
    siteLink.hidden = !site;
    if (site) {
      siteLink.href = site.url;
      siteLink.textContent = `Open on ${site.name} ↗`;
    }
    $("details-sources").replaceChildren(...row.sources.map(source => {
      const item = node("li");
      item.append(source.url ? link(source.name, source.url) : node("span", source.name));
      return item;
    }));
    const about = $("details-about");
    about.hidden = !currentTitle;
    if (currentTitle) {
      $("details-about-name").textContent = currentTitle.name;
      $("details-about-meta").textContent = [currentTitle.year, currentTitle.rated, currentTitle.genre,
        currentTitle.minutes ? `${currentTitle.minutes} min` : ""].filter(Boolean).join(" · ");
      const art = $("details-art");
      art.hidden = !currentTitle.art;
      if (currentTitle.art) {
        art.src = currentTitle.art;
        art.alt = `${currentTitle.name} artwork`;
      } else {
        art.removeAttribute("src");
      }
    }
    $("details-dialog").showModal();
  }

  function render() {
    const filtered = filterResults(rows, $("source-filter").value, $("seeded-only").checked, $("category-filter").value);
    const ordered = sortResults(filtered, $("sort").value);
    $("result-rows").replaceChildren(...ordered.slice(0, visible).map(tableRow));
    $("result-count").textContent = `${filtered.length.toLocaleString()} result${filtered.length === 1 ? "" : "s"}`;
    $("results-table").hidden = !filtered.length;
    $("table-foot").hidden = !filtered.length;
    $("empty-state").hidden = Boolean(filtered.length);
    $("examples").hidden = searched;
    $("show-more").hidden = visible >= filtered.length;
    $("showing").textContent = `Showing ${Math.min(visible, filtered.length).toLocaleString()} of ${filtered.length.toLocaleString()} · — means unreported · retrieved results only`;
    if (!filtered.length) {
      const allFailed = sources.length && sources.every(source => source.status === "error");
      $("empty-title").textContent = rows.length ? "No results match these filters" : allFailed ? "The sources couldn't be reached" : "No matching torrents returned";
      $("empty-message").textContent = rows.length ? "Try another source or switch off “Has seeders”." : allFailed ? "Check the source errors below. No sample or invented results are shown." : "Try fewer keywords. Some sites may be unavailable or only return a limited result window.";
    }
  }

  function updateFilters() {
    const available = new Map();
    for (const row of rows) for (const source of row.sources) available.set(source.id, source.name);
    $("source-filter").replaceChildren(node("option", "All sources"));
    $("source-filter").firstChild.value = "all";
    for (const [id, name] of [...available].sort((a, b) => a[1].localeCompare(b[1]))) {
      const option = node("option", name);
      option.value = id;
      $("source-filter").append(option);
    }
  }

  function updateCategories() {
    const available = new Set(rows.map(row => row.category).filter(value => CATEGORY_ORDER.includes(value)));
    $("category-filter").replaceChildren(node("option", "All categories"));
    $("category-filter").firstChild.value = "all";
    for (const name of CATEGORY_ORDER.filter(name => available.has(name))) {
      const option = node("option", name);
      option.value = name;
      $("category-filter").append(option);
    }
  }

  async function retryFailed() {
    const failed = sources.filter(source => source.status === "error").map(source => source.id);
    if (!failed.length || busy) return;
    const state = readControls(); // Keep the filters across the option rebuilds below.
    busy = true;
    $("retry-button").disabled = true;
    $("retry-button").textContent = "Retrying…";
    announce(`Retrying ${failed.length} sources.`);
    try {
      const params = new URLSearchParams({q: $("query").value.trim(), sources: failed.join(",")});
      const response = await fetch(`/api/search?${params}`, {signal: AbortSignal.timeout(120000)});
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error || `Retry failed (HTTP ${response.status}).`);
      const retried = new Map(payload.sources.map(source => [source.id, source]));
      sources = sources.map(source => retried.get(source.id) || source);
      backend = payload.backend;
      rows = mergeRows(rows, payload.results);
      showSources(sources);
      showErrors(sources, backend);
      updateFilters();
      updateCategories();
      visible = 100;
      applyControls(state);
      render();
      syncUrl(state);
      announce(`${rows.length} results after retrying ${failed.length} sources.`);
    } catch (error) {
      toast(error.message);
    } finally {
      busy = false;
      $("retry-button").disabled = false;
      $("retry-button").textContent = "Retry failed sources";
    }
  }

  async function runSearch(query, state = null) {
    if (busy) return;
    query = query.trim();
    if (query.length < 2 || query.length > 200) return;
    if (state) applyControls({...state, query});
    const requested = {...(state || readControls()), query}; // Filters for this search, kept through the URL.
    busy = true;
    searched = true;
    visible = 100;
    $("query").value = query;
    $("search-button").disabled = true;
    $("search-button").textContent = "Searching…";
    $("results-title").textContent = `Results for “${query}”`;
    $("result-count").textContent = "Searching";
    $("elapsed").textContent = "Sites queried in parallel";
    for (const id of ["empty-state", "results-table", "toolbar", "table-foot", "errors", "title-card"]) $(id).hidden = true;
    if ($("details-dialog").open) $("details-dialog").close();
    $("loading-state").hidden = false;
    document.querySelector(".results-area").setAttribute("aria-busy", "true");
    showSources(sources, true);
    announce(`Searching ${sources.length} public sources for ${query}.`);
    syncUrl(requested);
    try {
      // ponytail: one response per search; stream per-source results if waiting becomes a problem.
      const response = await fetch(`/api/search?${new URLSearchParams({q: query})}`, {signal: AbortSignal.timeout(120000)});
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error || `Search failed (HTTP ${response.status}).`);
      rows = payload.results;
      sources = payload.sources;
      backend = payload.backend;
      showConnections(payload.backend);
      showSources(sources);
      showErrors(sources, payload.backend);
      showTitle(payload.title);
      updateFilters();
      updateCategories();
      applyControls(requested); // Now that both selectors have their options.
      syncUrl(readControls()); // Drop a saved filter the results cannot match, so the URL never lies.
      $("toolbar").hidden = !rows.length;
      const duplicates = payload.rawCount - rows.length;
      $("elapsed").textContent = `${payload.elapsed}s${duplicates ? ` · ${duplicates} duplicates merged` : ""}`;
      render();
      const failed = sources.filter(source => source.status === "error").length;
      announce(`${rows.length} results returned. ${failed} source${failed === 1 ? "" : "s"} failed.`);
    } catch (error) {
      rows = [];
      $("empty-state").hidden = false;
      $("examples").hidden = true;
      $("empty-title").textContent = "Search couldn't finish";
      $("empty-message").textContent = error.name === "TimeoutError" ? "The search timed out. Pending source requests may still be finishing; try again shortly." : error.message;
      $("result-count").textContent = "Failed";
      $("elapsed").textContent = "";
      showSources(sources.map(source => ({...source, status: "idle"})));
      announce($("empty-message").textContent);
    } finally {
      busy = false;
      $("loading-state").hidden = true;
      $("search-button").disabled = false;
      $("search-button").textContent = "Search";
      document.querySelector(".results-area").setAttribute("aria-busy", "false");
    }
  }

  $("search-form").addEventListener("submit", event => { event.preventDefault(); runSearch($("query").value, readControls()); });
  for (const button of document.querySelectorAll("[data-query]")) button.addEventListener("click", () => runSearch(button.dataset.query, readControls()));
  for (const id of ["source-filter", "seeded-only", "sort", "category-filter"]) $(id).addEventListener("change", () => { visible = 100; render(); syncUrl(readControls()); });
  $("retry-button").addEventListener("click", retryFailed);
  window.addEventListener("popstate", () => {
    const state = stateFromParams(new URLSearchParams(location.search));
    applyControls(state);
    if (state.query.length >= 2) runSearch(state.query, state); else render();
  });
  $("show-more").addEventListener("click", () => { visible += 100; render(); });
  $("sources-button").addEventListener("click", () => $("sources-dialog").showModal());
  $("close-dialog").addEventListener("click", () => $("sources-dialog").close());
  $("details-close").addEventListener("click", () => $("details-dialog").close());
  document.addEventListener("keydown", event => {
    if (event.key === "/" && !event.ctrlKey && !event.metaKey && !event.altKey && !$("sources-dialog").open &&
        !$("details-dialog").open &&
        !["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement.tagName) && !document.activeElement.isContentEditable) {
      event.preventDefault();
      $("query").focus();
    }
  });
  const initial = stateFromParams(new URLSearchParams(location.search));
  if (initial.query.length >= 2) runSearch(initial.query, initial);
  else if (initial.sort !== "seeders-desc" || initial.seeded || initial.source !== "all" || initial.category !== "all") applyControls(initial);
  fetch("/api/status", {signal: AbortSignal.timeout(10000)}).then(async response => {
    const payload = await response.json();
    if (!response.ok) throw new Error(payload.error || "Could not check sources.");
    if (searched) return; // A late startup check must not overwrite an actual search.
    sources = payload.sources;
    showConnections(payload.backend);
    showSources(sources);
    showErrors(sources, payload.backend);
  }).catch(error => {
    if (searched) return;
    $("search-hint").textContent = "Source check unavailable — you can still try a search.";
    $("coverage").hidden = false;
    $("coverage").classList.add("warning");
    $("coverage-text").textContent = error.message;
  });
}

if (typeof document !== "undefined") initialize();
else {
  // Runnable check: node app.js. Unknown counts sort last even in ascending order.
  const assert = require("node:assert/strict");
  const rows = [
    {name: "Unknown", seeders: null, size: null, sources: [{id: "a"}]},
    {name: "Zero", seeders: 0, size: 0, sources: [{id: "b"}]},
    {name: "Many", seeders: 20, size: 1024, sources: [{id: "a"}, {id: "b"}]},
  ];
  assert.deepEqual(sortResults(rows, "seeders-desc").map(row => row.name), ["Many", "Zero", "Unknown"]);
  assert.deepEqual(sortResults(rows, "size-asc").map(row => row.name), ["Zero", "Many", "Unknown"]);
  assert.deepEqual(filterResults(rows, "a", true).map(row => row.name), ["Many"]);
  assert.deepEqual(filterResults(rows.map((row, i) => ({...row, category: ["Movies", "Other", "TV"][i]})), "all", false, "Movies").map(row => row.name), ["Unknown"]);
  const merged = mergeRows(
    [{hash: "h1", name: "A", size: 10, seeders: 5, leechers: 1, added: 200, magnet: null, category: "Other", sources: [{id: "a", name: "A"}]}],
    [
      {hash: "h1", name: "A", size: 12, seeders: 9, leechers: null, added: 100, magnet: "magnet:?xt=urn:btih:h1", category: "Movies", sources: [{id: "b", name: "B"}]},
      {hash: null, name: "Hashless", size: null, seeders: null, leechers: null, added: null, magnet: null, category: null, sources: [{id: "a", name: "A"}]},
    ],
  );
  assert.equal(merged.length, 2);
  assert.deepEqual([merged[0].seeders, merged[0].leechers, merged[0].added, merged[0].size, merged[0].category, merged[0].sources.length], [9, 1, 100, 10, "Movies", 2]);
  const params = paramsFromState({query: "ubuntu", sort: "size-asc", source: "a", category: "TV", seeded: true});
  assert.equal(params.toString(), "q=ubuntu&sort=size-asc&source=a&category=TV&seeded=1");
  assert.deepEqual(stateFromParams(params), {query: "ubuntu", sort: "size-asc", source: "a", category: "TV", seeded: true});
  assert.deepEqual(stateFromParams(new URLSearchParams("sort=bogus&category=bogus")), {query: "", sort: "seeders-desc", source: "all", category: "all", seeded: false});
  assert.equal(formatSize(null), "—");
  assert.equal(formatSize(1024 ** 3), "1.0 GiB");
  assert.equal(rows[0].name, "Unknown");
  console.log("UI sort/filter/size checks passed.");
}


