const INDEX_HTML = "<!doctype html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n<meta name=\"color-scheme\" content=\"dark light\">\n<title>Swarm — one search, every source</title>\n<style>\n:root{color-scheme:dark;--bg:#0c1015;--panel:#131920;--line:#28313d;--text:#e9eef4;--muted:#97a5b5;--accent:#a4f26b;--red:#ff9e9e;--amber:#f2c277;--radius:14px;font:15px/1.55 system-ui,-apple-system,BlinkMacSystemFont,\"Segoe UI\",sans-serif}\n*{box-sizing:border-box}body{margin:0;background:radial-gradient(ellipse at 50% -40%,#213524 0,transparent 62%),var(--bg);color:var(--text);min-height:100vh}button,input,select{font:inherit}button,a,input,select,summary{touch-action:manipulation}a{color:inherit;text-decoration:none}a:hover{text-decoration:underline}button{cursor:pointer}button:disabled{cursor:wait;opacity:.6}button:focus-visible,a:focus-visible,input:focus-visible,select:focus-visible,summary:focus-visible{outline:3px solid var(--accent);outline-offset:4px}button{border:1px solid var(--line);border-radius:9px;color:var(--text);background:var(--panel)}.wrap{max-width:1230px;padding:0 30px;margin:0 auto}.topbar{height:90px;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid var(--line)}.brand{display:flex;gap:12px;align-items:center;font-weight:760;font-size:21px;letter-spacing:3px}.brand-mark{display:grid;place-items:center;width:36px;height:36px;background:var(--accent);color:#17200f;border-radius:10px}.brand-mark svg{width:23px;height:23px}.top-actions{display:flex;gap:14px;align-items:center}.local{font-size:12px;color:var(--muted);display:flex;align-items:center;gap:7px}.dot{width:6px;height:6px;border-radius:50%;background:var(--accent)}.subtle{background:transparent;padding:8px 13px;color:var(--muted);font-size:13px}.hero{padding:65px 0 34px;max-width:930px;margin:auto;text-align:center}.eyebrow{color:var(--accent);font-size:11px;letter-spacing:2.6px;font-weight:700;text-transform:uppercase}.hero h1{font-size:clamp(32px,4.6vw,53px);line-height:1.16;font-weight:670;letter-spacing:-2px;margin:17px 0}.hero h1 span{color:var(--accent)}.hero p{color:var(--muted);margin:0 0 28px;font-size:15px}.searchbox{display:flex;align-items:center;background:var(--panel);border:1px solid #3d5042;border-radius:var(--radius);padding:9px;gap:12px;box-shadow:0 12px 45px #0003;text-align:left}.searchbox:focus-within{border-color:var(--accent);box-shadow:0 0 0 3px #a4f26b13}.search-icon{width:24px;height:24px;margin-left:12px;stroke:var(--muted);fill:none;stroke-width:1.7;flex-shrink:0}.searchbox input{background:transparent;border:0;outline:0;color:var(--text);width:100%;min-width:0;padding:12px 0;font-size:17px}.searchbox input::placeholder{color:#758392}.searchbox input:focus-visible{outline:none}.searchbox button{border:0;background:var(--accent);color:#182312;font-weight:720;padding:12px 25px;min-width:108px;white-space:nowrap}.searchhint{display:flex;justify-content:space-between;gap:12px;color:var(--muted);font-size:11px;margin:12px 5px}.searchhint kbd{border:1px solid var(--line);border-radius:4px;padding:1px 5px;font:inherit}.coverage{padding:13px 16px;border:1px solid var(--line);border-radius:10px;color:var(--muted);font-size:12px;text-align:left;margin:20px 0 0;display:flex;gap:12px;align-items:center}.coverage strong{color:var(--text);font-weight:550}.coverage a{color:var(--accent);white-space:nowrap;margin-left:auto}.coverage.warning{border-color:#5a4529;background:#f2c27707}.coverage.warning strong{color:var(--amber)}.coverage[hidden],*[hidden]{display:none!important}.results-area{padding:8px 0 25px}.results-heading{display:flex;align-items:center;gap:13px;margin:0 0 12px}.results-heading h2{font-size:16px;font-weight:600;margin:0;letter-spacing:-.2px}.count-tag{font-size:11px;border:1px solid var(--line);padding:2px 8px;border-radius:6px;color:var(--muted)}.results-heading .elapsed{margin-left:auto;color:var(--muted);font-size:12px}.sources{display:flex;flex-wrap:wrap;gap:7px;margin:0 0 22px}.source-pill{display:inline-flex;align-items:center;gap:7px;font-size:11px;border:1px solid var(--line);border-radius:6px;padding:5px 9px;color:var(--muted);background:#11171d}.source-pill .dot{background:#667281;width:5px;height:5px}.source-pill.ok .dot{background:var(--accent)}.source-pill.error{border-color:#653c3c;color:var(--red)}.source-pill.error .dot{background:var(--red)}.source-pill.loading .dot{background:var(--amber)}.toolbar{display:flex;justify-content:space-between;align-items:center;gap:14px;margin:0 0 15px}.filters{display:flex;align-items:center;gap:18px;flex-wrap:wrap}.filter-label,.sort-label{color:var(--muted);font-size:12px;display:flex;align-items:center;gap:8px}.toolbar select{appearance:auto;border:1px solid var(--line);border-radius:7px;background:var(--panel);color:var(--text);font-size:12px;padding:8px 10px;max-width:220px}.checkbox{font-size:12px;color:var(--muted);display:flex;gap:7px;align-items:center;cursor:pointer;white-space:nowrap}input[type=checkbox]{accent-color:var(--accent);width:15px;height:15px}.table-shell{border:1px solid var(--line);border-radius:var(--radius);overflow:auto;background:#10161c}table{border-collapse:collapse;width:100%;text-align:left;min-width:730px}th{font-size:10px;letter-spacing:1.1px;text-transform:uppercase;font-weight:600;color:var(--muted);background:#161d25;padding:13px 18px;border-bottom:1px solid var(--line);white-space:nowrap}td{padding:16px 18px;border-bottom:1px solid #232b35;vertical-align:middle;font-variant-numeric:tabular-nums;font-size:13px}tbody tr:last-child td{border:0}tbody tr:hover{background:#18222c}.name-cell{width:53%;min-width:280px}.torrent-name{font-weight:540;font-size:13px;line-height:1.5;overflow-wrap:anywhere;display:block}.torrent-meta{display:flex;flex-wrap:wrap;gap:7px;margin-top:7px;font-size:10px;color:var(--muted)}.torrent-meta a{border:1px solid #303a46;border-radius:4px;padding:1px 5px}.numeric{text-align:right;white-space:nowrap}.seeds{color:var(--accent);font-weight:650}.unknown{color:#6a7786}.age{color:var(--muted);white-space:nowrap;font-size:12px}.actions{white-space:nowrap;text-align:right}.magnet-button,.copy-button{display:inline-flex;align-items:center;justify-content:center;padding:6px 9px;border:1px solid #3a4e39;border-radius:7px;background:#a4f26b09;color:var(--accent);font-size:11px}.copy-button{margin-left:5px;background:transparent;color:var(--muted);border-color:var(--line);width:31px;height:30px;padding:0}.copy-button svg{width:13px;height:13px;stroke:currentColor;fill:none;stroke-width:1.7}.empty{border:1px dashed #34404d;border-radius:var(--radius);text-align:center;padding:53px 24px;background:#11171c80}.empty-icon{display:block;font-size:28px;color:var(--accent);margin-bottom:14px}.empty h3{font-size:16px;font-weight:550;margin:0 0 7px}.empty p{color:var(--muted);font-size:13px;margin:0;max-width:600px;margin:auto}.examples{display:flex;justify-content:center;gap:8px;flex-wrap:wrap;margin-top:23px}.examples button{font-size:12px;padding:6px 13px;border-radius:20px;color:var(--muted)}.examples button:hover{border-color:var(--accent);color:var(--accent)}.skeleton{height:65px;background:linear-gradient(90deg,#131b22,#1f2b32,#131b22);background-size:200% 100%;border-bottom:1px solid var(--line);animation:shimmer 2s infinite}@keyframes shimmer{to{background-position:-200% 0}}.table-foot{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:14px 2px;color:var(--muted);font-size:11px}.table-foot button{font-size:12px;padding:6px 14px}.errors{margin:14px 0;border:1px solid #593936;border-radius:10px;padding:12px 16px;font-size:12px;color:var(--red)}.errors summary{cursor:pointer}.errors ul{margin:10px 0 0;padding-left:18px;line-height:1.8}.footer{padding:24px 0 30px;border-top:1px solid var(--line);display:flex;justify-content:space-between;gap:16px;color:#748294;font-size:11px}.footer a{color:var(--muted)}dialog{background:var(--panel);color:var(--text);border:1px solid var(--line);border-radius:16px;padding:25px;width:min(610px,calc(100vw - 32px));max-height:80vh}dialog::backdrop{background:#0009;backdrop-filter:blur(3px)}.dialog-heading{display:flex;align-items:center;justify-content:space-between;gap:12px}.dialog-heading h2{font-size:20px;margin:0}.dialog-heading button{padding:5px 12px;color:var(--muted)}dialog p,dialog li{font-size:13px;color:var(--muted)}dialog a{color:var(--accent)}.connection-list{display:flex;flex-wrap:wrap;gap:7px;margin:17px 0}.dialog-note{border-top:1px solid var(--line);padding-top:15px}#toast{position:fixed;bottom:25px;left:50%;transform:translateX(-50%);border:1px solid #465e40;background:#1c2a1a;color:var(--accent);border-radius:9px;padding:10px 19px;font-size:13px;z-index:3;box-shadow:0 10px 35px #0008}.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}\n@media(max-width:700px){.wrap{padding:0 18px}.topbar{height:72px}.local{display:none}.hero{padding:43px 0 25px}.hero h1{letter-spacing:-1.3px}.hero p{font-size:13px}.searchbox{gap:8px}.searchbox input{font-size:15px}.searchbox button{padding:12px 16px;min-width:85px}.search-icon{margin-left:5px;width:20px}.searchhint span:last-child{display:none}.coverage{flex-wrap:wrap}.coverage a{margin-left:0}.toolbar{align-items:flex-start;flex-wrap:wrap}.filters{gap:12px}.sort-label{margin-left:auto}.footer{flex-direction:column;gap:7px}.results-heading{gap:9px}.results-heading h2{max-width:60%;overflow-wrap:anywhere}.table-foot{align-items:flex-start}.brand{font-size:18px}.subtle{padding:6px 10px}.empty{padding:36px 18px}}\n@media(prefers-reduced-motion:reduce){.skeleton{animation:none}}\n.retry{padding:8px 13px;font-size:13px;background:#1b2530}\n@media(max-width:760px){.table-shell{border:0;background:none;padding:0}table{min-width:0}thead{display:none}tbody{display:block}tbody tr{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:4px 14px;margin:0 0 12px;padding:14px;background:var(--panel);border:1px solid var(--line);border-radius:12px}tbody td{display:block;border:0;padding:0}tbody td[data-label]::before{content:attr(data-label);display:block;font-size:11px;letter-spacing:.6px;text-transform:uppercase;color:var(--muted)}tbody td.name-cell{grid-column:1/-1;font-size:14px}tbody td.actions{grid-column:1/-1;display:flex;gap:8px;padding-top:6px}tbody td.actions a,tbody td.actions button{padding:9px 14px}}\n</style>\n<script src=\"/app.js\" defer></script>\n</head>\n<body>\n<div class=\"wrap\">\n<header class=\"topbar\">\n<a class=\"brand\" href=\"/\" aria-label=\"Swarm home\"><span class=\"brand-mark\" aria-hidden=\"true\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"m3 7 5 10 4-10 4 10 5-10\"/><path d=\"M3 7h18\"/></svg></span>SWARM</a>\n<div class=\"top-actions\"><span class=\"local\"><span class=\"dot\"></span>LOCAL &amp; PUBLIC SOURCES</span><button class=\"subtle\" id=\"sources-button\" type=\"button\">Sources ↗</button></div>\n</header>\n<main>\n<section class=\"hero\" aria-labelledby=\"hero-title\">\n<div class=\"eyebrow\">The torrent metasearch</div>\n<h1 id=\"hero-title\">One search.<br><span>A whole swarm of sources.</span></h1>\n<p>Search public indexes together. Find the swarm worth joining.</p>\n<form class=\"searchbox\" id=\"search-form\" role=\"search\">\n<svg class=\"search-icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"10.5\" cy=\"10.5\" r=\"6.5\"/><path d=\"m16 16 5 5\"/></svg>\n<label class=\"sr-only\" for=\"query\">Search torrents</label>\n<input id=\"query\" name=\"q\" type=\"search\" placeholder=\"Search torrents across public sources…\" required minlength=\"2\" maxlength=\"200\" autocomplete=\"off\" spellcheck=\"false\" autofocus>\n<button type=\"submit\" id=\"search-button\">Search</button>\n</form>\n<div class=\"searchhint\"><span id=\"search-hint\">Checking source connections…</span><span><kbd>/</kbd> to focus &nbsp; <kbd>↵</kbd> to search</span></div>\n<div class=\"coverage\" id=\"coverage\" hidden><strong id=\"coverage-text\"></strong></div>\n</section>\n<section class=\"results-area\" aria-labelledby=\"results-title\">\n<div class=\"results-heading\"><h2 id=\"results-title\">Your sources, together</h2><span class=\"count-tag\" id=\"result-count\">—</span><span class=\"elapsed\" id=\"elapsed\"></span><button id=\"retry-button\" class=\"retry\" type=\"button\" hidden>Retry failed sources</button></div>\n<div class=\"sources\" id=\"source-status\" aria-label=\"Source status\"></div>\n<div class=\"toolbar\" id=\"toolbar\" hidden>\n<div class=\"filters\"><label class=\"filter-label\">Source <select id=\"source-filter\"><option value=\"all\">All sources</option></select></label><label class=\"filter-label\">Category <select id=\"category-filter\"><option value=\"all\">All categories</option></select></label><label class=\"checkbox\"><input id=\"seeded-only\" type=\"checkbox\">Has seeders</label></div>\n<label class=\"sort-label\">Sort by <select id=\"sort\"><option value=\"seeders-desc\">Most seeders</option><option value=\"leechers-desc\">Most leechers</option><option value=\"added-desc\">Newest</option><option value=\"size-desc\">Largest</option><option value=\"size-asc\">Smallest</option><option value=\"name-asc\">Name A–Z</option></select></label>\n</div>\n<div id=\"status-message\" class=\"sr-only\" role=\"status\" aria-live=\"polite\"></div>\n<div class=\"empty\" id=\"empty-state\"><span class=\"empty-icon\" aria-hidden=\"true\">⌘</span><h3 id=\"empty-title\">Less tab hopping. More finding.</h3><p id=\"empty-message\">One query searches every connected public source. Matching hashes merge into one result, with seed counts kept honest.</p><div class=\"examples\" id=\"examples\"><button type=\"button\" data-query=\"ubuntu\">Ubuntu</button><button type=\"button\" data-query=\"debian\">Debian</button><button type=\"button\" data-query=\"big buck bunny\">Big Buck Bunny</button></div></div>\n<div id=\"loading-state\" class=\"table-shell\" hidden aria-hidden=\"true\"><div class=\"skeleton\"></div><div class=\"skeleton\"></div><div class=\"skeleton\"></div></div>\n<div class=\"table-shell\" id=\"results-table\" hidden><table><caption class=\"sr-only\">Torrent search results. Seed and leech counts are reported by sources, not independently verified.</caption><thead><tr><th scope=\"col\">Torrent / sources</th><th scope=\"col\" class=\"numeric\">Size</th><th scope=\"col\" class=\"numeric\">Seeds</th><th scope=\"col\" class=\"numeric\">Leeches</th><th scope=\"col\">Added</th><th scope=\"col\" class=\"actions\">Get</th></tr></thead><tbody id=\"result-rows\"></tbody></table></div>\n<div class=\"table-foot\" id=\"table-foot\" hidden><span id=\"showing\"></span><button id=\"show-more\" type=\"button\" hidden>Show more</button></div>\n<details id=\"errors\" class=\"errors\" hidden><summary id=\"error-summary\"></summary><ul id=\"error-list\"></ul></details>\n</section>\n</main>\n<footer class=\"footer\"><span>Built for discovery, not pop-ups. Only download content you have the right to use.</span><span>Counts are source-reported · <a href=\"https://github.com/AnindoArnob/swarm-search\" target=\"_blank\" rel=\"noopener noreferrer\">Source on GitHub</a></span></footer>\n</div>\n<dialog id=\"sources-dialog\" aria-labelledby=\"sources-heading\"><div class=\"dialog-heading\"><h2 id=\"sources-heading\">Source connections</h2><button id=\"close-dialog\" type=\"button\" aria-label=\"Close source connections\">✕</button></div><p id=\"connection-summary\"></p><div class=\"connection-list\" id=\"connection-list\"></div><p>This page queries <a href=\"https://thepiratebay.org/\" target=\"_blank\" rel=\"noopener noreferrer\">The Pirate Bay</a> and <a href=\"https://nyaa.si/\" target=\"_blank\" rel=\"noopener noreferrer\">Nyaa</a> directly from a Cloudflare Worker, with no backend server of ours in between.</p><p class=\"dialog-note\">Only configured public indexers are queried. Private trackers are excluded. Sites may block requests or go offline; failures are shown, never replaced with sample results. This app stores no search history; upstream sites and Jackett may log or cache queries.</p></dialog>\n<div id=\"toast\" role=\"status\" aria-live=\"polite\" hidden></div>\n</body>\n</html>\n";
const APP_JS = "\"use strict\";\n\nconst SORTS = [\"seeders-desc\", \"leechers-desc\", \"added-desc\", \"size-desc\", \"size-asc\", \"name-asc\"];\nconst CATEGORY_ORDER = [\"Movies\", \"TV\", \"Audio\", \"Books\", \"Games\", \"Software\", \"Other\"];\n\nfunction sortResults(rows, sort) {\n  const [field, direction] = sort.split(\"-\");\n  const sign = direction === \"asc\" ? 1 : -1;\n  const names = new Intl.Collator(undefined, {numeric: true, sensitivity: \"base\"});\n  return [...rows].sort((a, b) => {\n    if (field === \"name\") return names.compare(a.name, b.name) * sign;\n    const left = Number.isFinite(a[field]) ? a[field] : null;\n    const right = Number.isFinite(b[field]) ? b[field] : null;\n    if (left === null && right !== null) return 1;\n    if (right === null && left !== null) return -1;\n    return (left !== null && right !== null ? (left - right) * sign : 0) || names.compare(a.name, b.name);\n  });\n}\n\nfunction formatSize(bytes) {\n  if (!Number.isFinite(bytes) || bytes < 0) return \"—\";\n  if (bytes < 1024) return `${bytes} B`;\n  const units = [\"B\", \"KiB\", \"MiB\", \"GiB\", \"TiB\", \"PiB\", \"EiB\"];\n  const power = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1);\n  return `${(bytes / 1024 ** power).toFixed(1)} ${units[power]}`;\n}\n\nfunction filterResults(rows, source, seededOnly, category = \"all\") {\n  return rows.filter(row => (source === \"all\" || row.sources.some(item => item.id === source)) &&\n    (category === \"all\" || row.category === category) &&\n    (!seededOnly || (Number.isFinite(row.seeders) && row.seeders > 0)));\n}\n\n// Same semantics as the server: one row per info hash, best known stats, union of sources.\nfunction mergeRows(existing, incoming) {\n  const merged = existing.map(row => ({...row, sources: [...row.sources]}));\n  const byHash = new Map(merged.filter(row => row.hash).map(row => [row.hash, row]));\n  for (const row of incoming) {\n    const match = row.hash ? byHash.get(row.hash) : null;\n    if (!match) {\n      merged.push({...row, sources: [...row.sources]});\n      if (row.hash) byHash.set(row.hash, merged[merged.length - 1]);\n      continue;\n    }\n    for (const field of [\"seeders\", \"leechers\"]) {\n      const values = [match[field], row[field]].filter(Number.isFinite);\n      match[field] = values.length ? Math.max(...values) : null;\n    }\n    if (!Number.isFinite(match.size)) match.size = row.size;\n    if (Number.isFinite(row.added) && (!Number.isFinite(match.added) || row.added < match.added)) match.added = row.added;\n    match.magnet = match.magnet || row.magnet;\n    const categories = [match.category, row.category].filter(value => CATEGORY_ORDER.includes(value));\n    if (categories.length) match.category = categories.sort((a, b) => CATEGORY_ORDER.indexOf(a) - CATEGORY_ORDER.indexOf(b))[0];\n    for (const source of row.sources) if (!match.sources.some(item => item.id === source.id)) match.sources.push(source);\n  }\n  return merged;\n}\n\nfunction stateFromParams(params) {\n  const sort = params.get(\"sort\");\n  const category = params.get(\"category\");\n  return {\n    query: (params.get(\"q\") || \"\").slice(0, 200),\n    sort: SORTS.includes(sort) ? sort : \"seeders-desc\",\n    source: params.get(\"source\") || \"all\",\n    category: CATEGORY_ORDER.includes(category) ? category : \"all\",\n    seeded: params.get(\"seeded\") === \"1\",\n  };\n}\n\nfunction paramsFromState(state) {\n  const params = new URLSearchParams();\n  if (state.query) params.set(\"q\", state.query);\n  if (state.sort !== \"seeders-desc\") params.set(\"sort\", state.sort);\n  if (state.source && state.source !== \"all\") params.set(\"source\", state.source);\n  if (state.category && state.category !== \"all\") params.set(\"category\", state.category);\n  if (state.seeded) params.set(\"seeded\", \"1\");\n  return params;\n}\n\nfunction initialize() {\n  const $ = id => document.getElementById(id);\n  const node = (tag, text, className) => {\n    const element = document.createElement(tag);\n    if (text !== undefined) element.textContent = text;\n    if (className) element.className = className;\n    return element;\n  };\n  const link = (text, url, className) => {\n    const element = node(\"a\", text, className);\n    element.href = url;\n    if (!url.startsWith(\"magnet:\")) {\n      element.target = \"_blank\";\n      element.rel = \"noopener noreferrer\";\n    }\n    return element;\n  };\n  let rows = [], sources = [], busy = false, searched = false, visible = 100, toastTimer;\n  let backend = {connected: true, error: null, url: \"\", setupIssues: []};\n  const announce = text => { $(\"status-message\").textContent = text; };\n  const toast = text => {\n    $(\"toast\").textContent = text;\n    $(\"toast\").hidden = false;\n    clearTimeout(toastTimer);\n    toastTimer = setTimeout(() => { $(\"toast\").hidden = true; }, 3000);\n  };\n\n  // Clipboard permission is refused in some browsers/tabs, so fall back to the old\n  // selection trick before telling the user to copy the link by hand.\n  async function copyText(text) {\n    try {\n      await navigator.clipboard.writeText(text);\n      return true;\n    } catch {\n      const area = node(\"textarea\");\n      area.value = text;\n      area.setAttribute(\"readonly\", \"\");\n      area.style.position = \"fixed\";\n      area.style.opacity = \"0\";\n      document.body.append(area);\n      area.select();\n      let copied = false;\n      try {\n        copied = document.execCommand(\"copy\");\n      } catch {\n        copied = false;\n      }\n      area.remove();\n      return copied;\n    }\n  }\n\n  function showConnections(backend) {\n    const direct = sources.filter(source => source.direct).length;\n    const extra = sources.length - direct;\n    $(\"search-hint\").textContent = `${sources.length} public sources · parallel search · no private trackers`;\n    $(\"connection-summary\").textContent = `${sources.length} sources ready to query: ${direct} direct connections${extra ? ` and ${extra} configured public Jackett indexers` : \"\"}. Readiness is not a guarantee of site availability.`;\n    $(\"coverage\").hidden = !backend.error;\n    $(\"coverage\").classList.toggle(\"warning\", Boolean(backend.error));\n    $(\"coverage-text\").textContent = backend.error || \"\";\n    $(\"connection-list\").replaceChildren(...sources.map(source => link(source.name, source.url, \"source-pill\")));\n  }\n\n  function showSources(statuses, loading = false) {\n    $(\"source-status\").replaceChildren(...statuses.map(source => {\n      const pill = node(\"span\", undefined, `source-pill ${loading ? \"loading\" : source.status || \"idle\"}`);\n      pill.append(node(\"span\", undefined, \"dot\"), node(\"span\", source.name));\n      if (source.status === \"ok\" && !loading) pill.append(node(\"span\", source.count.toLocaleString()));\n      pill.title = loading ? \"Searching…\" : source.error || (source.status === \"ok\" ? `${source.count} results in ${source.elapsed}s` : \"Ready to search (direct API/RSS)\");\n      return pill;\n    }));\n  }\n\n  function showErrors(statuses, current) {\n    const failed = statuses.filter(source => source.status === \"error\");\n    const failures = failed.map(source => `${source.name}: ${source.error}`);\n    if (current.error) failures.push(current.error);\n    for (const issue of current.setupIssues || []) failures.push(`Setup — ${issue.name}: ${issue.error}`);\n    $(\"errors\").hidden = !failures.length;\n    $(\"retry-button\").hidden = !failed.length;\n    $(\"error-summary\").textContent = `${failures.length} source/connection issue${failures.length === 1 ? \"\" : \"s\"} — view details`;\n    $(\"error-list\").replaceChildren(...failures.map(message => node(\"li\", message)));\n  }\n\n  const readControls = () => ({\n    query: $(\"query\").value.trim(), sort: $(\"sort\").value, source: $(\"source-filter\").value,\n    category: $(\"category-filter\").value, seeded: $(\"seeded-only\").checked,\n  });\n\n  function applyControls(state) {\n    $(\"query\").value = state.query;\n    $(\"sort\").value = SORTS.includes(state.sort) ? state.sort : \"seeders-desc\";\n    $(\"seeded-only\").checked = Boolean(state.seeded);\n    for (const [id, value] of [[\"source-filter\", state.source], [\"category-filter\", state.category]]) {\n      if ([...$(id).options].some(option => option.value === value)) $(id).value = value;\n    }\n  }\n\n  function syncUrl(state) {\n    const params = paramsFromState(state);\n    history.replaceState(null, \"\", params.toString() ? `/?${params}` : \"/\");\n  }\n\n  function age(seconds) {\n    if (!Number.isFinite(seconds)) return \"—\";\n    const days = Math.floor((Date.now() / 1000 - seconds) / 86400);\n    if (days < 0) return new Date(seconds * 1000).toLocaleDateString();\n    if (!days) return \"Today\";\n    return days < 365 ? `${days}d ago` : `${Math.floor(days / 365)}y ago`;\n  }\n\n  function tableRow(row) {\n    const tr = node(\"tr\");\n    const nameCell = node(\"td\", undefined, \"name-cell\");\n    const nameLink = row.sources.find(source => source.url);\n    nameCell.append(nameLink ? link(row.name, nameLink.url, \"torrent-name\") : node(\"span\", row.name, \"torrent-name\"));\n    const meta = node(\"div\", undefined, \"torrent-meta\");\n    for (const source of row.sources) meta.append(source.url ? link(source.name, source.url) : node(\"span\", source.name));\n    nameCell.append(meta);\n    tr.append(nameCell);\n    tr.append(node(\"td\", formatSize(row.size), `numeric ${row.size === null ? \"unknown\" : \"\"}`));\n    tr.lastChild.dataset.label = \"Size\";\n    for (const field of [\"seeders\", \"leechers\"]) {\n      const known = Number.isFinite(row[field]);\n      const cell = node(\"td\", known ? row[field].toLocaleString() : \"—\", `numeric ${known ? field === \"seeders\" ? \"seeds\" : \"\" : \"unknown\"}`);\n      cell.title = known ? \"Source-reported; not independently verified\" : \"Not reported; not the same as zero\";\n      cell.dataset.label = field === \"seeders\" ? \"Seeds\" : \"Leeches\";\n      tr.append(cell);\n    }\n    const added = node(\"td\", age(row.added), \"age\");\n    added.dataset.label = \"Added\";\n    if (Number.isFinite(row.added)) added.title = new Date(row.added * 1000).toLocaleString();\n    tr.append(added);\n    const actions = node(\"td\", undefined, \"actions\");\n    if (row.magnet && row.magnet.startsWith(\"magnet:?\")) {\n      const magnet = link(\"Magnet ↗\", row.magnet, \"magnet-button\");\n      magnet.title = \"Open in your torrent client (does nothing if none is installed — use ⧉ to copy)\";\n      magnet.addEventListener(\"click\", () => {\n        copyText(row.magnet).then(copied => { if (copied) toast(\"Magnet copied — handing it to your torrent client\"); });\n      });\n      magnet.addEventListener(\"click\", () => {\n        copyText(row.magnet).then(copied => { if (copied) toast(\"Magnet copied — handing it to your torrent client\"); });\n      });\n      actions.append(magnet);\n      const copy = node(\"button\", \"⧉\", \"copy-button\");\n      copy.type = \"button\";\n      copy.title = \"Copy magnet link\";\n      copy.setAttribute(\"aria-label\", `Copy magnet link for ${row.name}`);\n      copy.addEventListener(\"click\", async () => {\n        if (await copyText(row.magnet)) toast(\"Magnet link copied\");\n        else toast(\"This browser blocks clipboard access — right-click Magnet ↗ and copy the link address.\");\n      });\n      actions.append(copy);\n    } else if (nameLink) {\n      actions.append(link(\"Source ↗\", nameLink.url, \"magnet-button\"));\n    } else {\n      actions.append(node(\"span\", \"—\", \"unknown\"));\n    }\n    tr.append(actions);\n    return tr;\n  }\n\n  function render() {\n    const filtered = filterResults(rows, $(\"source-filter\").value, $(\"seeded-only\").checked, $(\"category-filter\").value);\n    const ordered = sortResults(filtered, $(\"sort\").value);\n    $(\"result-rows\").replaceChildren(...ordered.slice(0, visible).map(tableRow));\n    $(\"result-count\").textContent = `${filtered.length.toLocaleString()} result${filtered.length === 1 ? \"\" : \"s\"}`;\n    $(\"results-table\").hidden = !filtered.length;\n    $(\"table-foot\").hidden = !filtered.length;\n    $(\"empty-state\").hidden = Boolean(filtered.length);\n    $(\"examples\").hidden = searched;\n    $(\"show-more\").hidden = visible >= filtered.length;\n    $(\"showing\").textContent = `Showing ${Math.min(visible, filtered.length).toLocaleString()} of ${filtered.length.toLocaleString()} · — means unreported · retrieved results only`;\n    if (!filtered.length) {\n      const allFailed = sources.length && sources.every(source => source.status === \"error\");\n      $(\"empty-title\").textContent = rows.length ? \"No results match these filters\" : allFailed ? \"The sources couldn't be reached\" : \"No matching torrents returned\";\n      $(\"empty-message\").textContent = rows.length ? \"Try another source or switch off “Has seeders”.\" : allFailed ? \"Check the source errors below. No sample or invented results are shown.\" : \"Try fewer keywords. Some sites may be unavailable or only return a limited result window.\";\n    }\n  }\n\n  function updateFilters() {\n    const available = new Map();\n    for (const row of rows) for (const source of row.sources) available.set(source.id, source.name);\n    $(\"source-filter\").replaceChildren(node(\"option\", \"All sources\"));\n    $(\"source-filter\").firstChild.value = \"all\";\n    for (const [id, name] of [...available].sort((a, b) => a[1].localeCompare(b[1]))) {\n      const option = node(\"option\", name);\n      option.value = id;\n      $(\"source-filter\").append(option);\n    }\n  }\n\n  function updateCategories() {\n    const available = new Set(rows.map(row => row.category).filter(value => CATEGORY_ORDER.includes(value)));\n    $(\"category-filter\").replaceChildren(node(\"option\", \"All categories\"));\n    $(\"category-filter\").firstChild.value = \"all\";\n    for (const name of CATEGORY_ORDER.filter(name => available.has(name))) {\n      const option = node(\"option\", name);\n      option.value = name;\n      $(\"category-filter\").append(option);\n    }\n  }\n\n  async function retryFailed() {\n    const failed = sources.filter(source => source.status === \"error\").map(source => source.id);\n    if (!failed.length || busy) return;\n    const state = readControls(); // Keep the filters across the option rebuilds below.\n    busy = true;\n    $(\"retry-button\").disabled = true;\n    $(\"retry-button\").textContent = \"Retrying…\";\n    announce(`Retrying ${failed.length} sources.`);\n    try {\n      const params = new URLSearchParams({q: $(\"query\").value.trim(), sources: failed.join(\",\")});\n      const response = await fetch(`/api/search?${params}`, {signal: AbortSignal.timeout(120000)});\n      const payload = await response.json();\n      if (!response.ok) throw new Error(payload.error || `Retry failed (HTTP ${response.status}).`);\n      const retried = new Map(payload.sources.map(source => [source.id, source]));\n      sources = sources.map(source => retried.get(source.id) || source);\n      backend = payload.backend;\n      rows = mergeRows(rows, payload.results);\n      showSources(sources);\n      showErrors(sources, backend);\n      updateFilters();\n      updateCategories();\n      visible = 100;\n      applyControls(state);\n      render();\n      syncUrl(state);\n      announce(`${rows.length} results after retrying ${failed.length} sources.`);\n    } catch (error) {\n      toast(error.message);\n    } finally {\n      busy = false;\n      $(\"retry-button\").disabled = false;\n      $(\"retry-button\").textContent = \"Retry failed sources\";\n    }\n  }\n\n  async function runSearch(query, state = null) {\n    if (busy) return;\n    query = query.trim();\n    if (query.length < 2 || query.length > 200) return;\n    if (state) applyControls({...state, query});\n    const requested = {...(state || readControls()), query}; // Filters for this search, kept through the URL.\n    busy = true;\n    searched = true;\n    visible = 100;\n    $(\"query\").value = query;\n    $(\"search-button\").disabled = true;\n    $(\"search-button\").textContent = \"Searching…\";\n    $(\"results-title\").textContent = `Results for “${query}”`;\n    $(\"result-count\").textContent = \"Searching\";\n    $(\"elapsed\").textContent = \"Sites queried in parallel\";\n    for (const id of [\"empty-state\", \"results-table\", \"toolbar\", \"table-foot\", \"errors\"]) $(id).hidden = true;\n    $(\"loading-state\").hidden = false;\n    document.querySelector(\".results-area\").setAttribute(\"aria-busy\", \"true\");\n    showSources(sources, true);\n    announce(`Searching ${sources.length} public sources for ${query}.`);\n    syncUrl(requested);\n    try {\n      // ponytail: one response per search; stream per-source results if waiting becomes a problem.\n      const response = await fetch(`/api/search?${new URLSearchParams({q: query})}`, {signal: AbortSignal.timeout(120000)});\n      const payload = await response.json();\n      if (!response.ok) throw new Error(payload.error || `Search failed (HTTP ${response.status}).`);\n      rows = payload.results;\n      sources = payload.sources;\n      backend = payload.backend;\n      showConnections(payload.backend);\n      showSources(sources);\n      showErrors(sources, payload.backend);\n      updateFilters();\n      updateCategories();\n      applyControls(requested); // Now that both selectors have their options.\n      syncUrl(readControls()); // Drop a saved filter the results cannot match, so the URL never lies.\n      $(\"toolbar\").hidden = !rows.length;\n      const duplicates = payload.rawCount - rows.length;\n      $(\"elapsed\").textContent = `${payload.elapsed}s${duplicates ? ` · ${duplicates} duplicates merged` : \"\"}`;\n      render();\n      const failed = sources.filter(source => source.status === \"error\").length;\n      announce(`${rows.length} results returned. ${failed} source${failed === 1 ? \"\" : \"s\"} failed.`);\n    } catch (error) {\n      rows = [];\n      $(\"empty-state\").hidden = false;\n      $(\"examples\").hidden = true;\n      $(\"empty-title\").textContent = \"Search couldn't finish\";\n      $(\"empty-message\").textContent = error.name === \"TimeoutError\" ? \"The search timed out. Pending source requests may still be finishing; try again shortly.\" : error.message;\n      $(\"result-count\").textContent = \"Failed\";\n      $(\"elapsed\").textContent = \"\";\n      showSources(sources.map(source => ({...source, status: \"idle\"})));\n      announce($(\"empty-message\").textContent);\n    } finally {\n      busy = false;\n      $(\"loading-state\").hidden = true;\n      $(\"search-button\").disabled = false;\n      $(\"search-button\").textContent = \"Search\";\n      document.querySelector(\".results-area\").setAttribute(\"aria-busy\", \"false\");\n    }\n  }\n\n  $(\"search-form\").addEventListener(\"submit\", event => { event.preventDefault(); runSearch($(\"query\").value, readControls()); });\n  for (const button of document.querySelectorAll(\"[data-query]\")) button.addEventListener(\"click\", () => runSearch(button.dataset.query, readControls()));\n  for (const id of [\"source-filter\", \"seeded-only\", \"sort\", \"category-filter\"]) $(id).addEventListener(\"change\", () => { visible = 100; render(); syncUrl(readControls()); });\n  $(\"retry-button\").addEventListener(\"click\", retryFailed);\n  window.addEventListener(\"popstate\", () => {\n    const state = stateFromParams(new URLSearchParams(location.search));\n    applyControls(state);\n    if (state.query.length >= 2) runSearch(state.query, state); else render();\n  });\n  $(\"show-more\").addEventListener(\"click\", () => { visible += 100; render(); });\n  $(\"sources-button\").addEventListener(\"click\", () => $(\"sources-dialog\").showModal());\n  $(\"close-dialog\").addEventListener(\"click\", () => $(\"sources-dialog\").close());\n  document.addEventListener(\"keydown\", event => {\n    if (event.key === \"/\" && !event.ctrlKey && !event.metaKey && !event.altKey && !$(\"sources-dialog\").open &&\n        ![\"INPUT\", \"TEXTAREA\", \"SELECT\"].includes(document.activeElement.tagName) && !document.activeElement.isContentEditable) {\n      event.preventDefault();\n      $(\"query\").focus();\n    }\n  });\n  const initial = stateFromParams(new URLSearchParams(location.search));\n  if (initial.query.length >= 2) runSearch(initial.query, initial);\n  else if (initial.sort !== \"seeders-desc\" || initial.seeded || initial.source !== \"all\" || initial.category !== \"all\") applyControls(initial);\n  fetch(\"/api/status\", {signal: AbortSignal.timeout(10000)}).then(async response => {\n    const payload = await response.json();\n    if (!response.ok) throw new Error(payload.error || \"Could not check sources.\");\n    if (searched) return; // A late startup check must not overwrite an actual search.\n    sources = payload.sources;\n    showConnections(payload.backend);\n    showSources(sources);\n    showErrors(sources, payload.backend);\n  }).catch(error => {\n    if (searched) return;\n    $(\"search-hint\").textContent = \"Source check unavailable — you can still try a search.\";\n    $(\"coverage\").hidden = false;\n    $(\"coverage\").classList.add(\"warning\");\n    $(\"coverage-text\").textContent = error.message;\n  });\n}\n\nif (typeof document !== \"undefined\") initialize();\nelse {\n  // Runnable check: node app.js. Unknown counts sort last even in ascending order.\n  const assert = require(\"node:assert/strict\");\n  const rows = [\n    {name: \"Unknown\", seeders: null, size: null, sources: [{id: \"a\"}]},\n    {name: \"Zero\", seeders: 0, size: 0, sources: [{id: \"b\"}]},\n    {name: \"Many\", seeders: 20, size: 1024, sources: [{id: \"a\"}, {id: \"b\"}]},\n  ];\n  assert.deepEqual(sortResults(rows, \"seeders-desc\").map(row => row.name), [\"Many\", \"Zero\", \"Unknown\"]);\n  assert.deepEqual(sortResults(rows, \"size-asc\").map(row => row.name), [\"Zero\", \"Many\", \"Unknown\"]);\n  assert.deepEqual(filterResults(rows, \"a\", true).map(row => row.name), [\"Many\"]);\n  assert.deepEqual(filterResults(rows.map((row, i) => ({...row, category: [\"Movies\", \"Other\", \"TV\"][i]})), \"all\", false, \"Movies\").map(row => row.name), [\"Unknown\"]);\n  const merged = mergeRows(\n    [{hash: \"h1\", name: \"A\", size: 10, seeders: 5, leechers: 1, added: 200, magnet: null, category: \"Other\", sources: [{id: \"a\", name: \"A\"}]}],\n    [\n      {hash: \"h1\", name: \"A\", size: 12, seeders: 9, leechers: null, added: 100, magnet: \"magnet:?xt=urn:btih:h1\", category: \"Movies\", sources: [{id: \"b\", name: \"B\"}]},\n      {hash: null, name: \"Hashless\", size: null, seeders: null, leechers: null, added: null, magnet: null, category: null, sources: [{id: \"a\", name: \"A\"}]},\n    ],\n  );\n  assert.equal(merged.length, 2);\n  assert.deepEqual([merged[0].seeders, merged[0].leechers, merged[0].added, merged[0].size, merged[0].category, merged[0].sources.length], [9, 1, 100, 10, \"Movies\", 2]);\n  const params = paramsFromState({query: \"ubuntu\", sort: \"size-asc\", source: \"a\", category: \"TV\", seeded: true});\n  assert.equal(params.toString(), \"q=ubuntu&sort=size-asc&source=a&category=TV&seeded=1\");\n  assert.deepEqual(stateFromParams(params), {query: \"ubuntu\", sort: \"size-asc\", source: \"a\", category: \"TV\", seeded: true});\n  assert.deepEqual(stateFromParams(new URLSearchParams(\"sort=bogus&category=bogus\")), {query: \"\", sort: \"seeders-desc\", source: \"all\", category: \"all\", seeded: false});\n  assert.equal(formatSize(null), \"—\");\n  assert.equal(formatSize(1024 ** 3), \"1.0 GiB\");\n  assert.equal(rows[0].name, \"Unknown\");\n  console.log(\"UI sort/filter/size checks passed.\");\n}\n\n";
function serveStatic(url) {
  if (url.pathname === "/app.js") return new Response(APP_JS, {headers: {"content-type": "text/javascript; charset=utf-8"}});
  if (url.pathname === "/" || url.pathname === "/index.html") return new Response(INDEX_HTML, {headers: {"content-type": "text/html; charset=utf-8"}});
  return new Response("Not found", {status: 404, headers: {"content-type": "text/plain; charset=utf-8"}});
}
// Cloudflare Pages Worker (advanced mode): serves the static UI and answers
// /api/status + /api/search from two public APIs directly, no Jackett, no server.
const SOURCES = [
  {id: "thepiratebay", name: "The Pirate Bay", url: "https://thepiratebay.org/", direct: true},
  {id: "knaben", name: "Knaben", url: "https://knaben.org/", direct: true},
  {id: "nyaasi", name: "Nyaa", url: "https://nyaa.si/", direct: true},
  {id: "torrentscsv", name: "Torrents.csv", url: "https://torrents-csv.com/", direct: true},
];

const CATEGORY_ORDER = ["Movies", "TV", "Audio", "Books", "Games", "Software", "Other"];
const CATEGORY_WORDS = {
  Movies: /movie|film|anime|video|dvd|blu-?ray|uhd/i,
  TV: /\btv\b|television|series|episode|sport/i,
  Audio: /audio|music|mp3|flac|lossless/i,
  Books: /book|ebook|comic|magazine|literature/i,
  Games: /console|game/i,
  Software: /\bpc\b|software|application|windows|mac\b|linux|mobile|android|app\b/i,
};

function category(text) {
  if (!text) return null;
  for (const name of CATEGORY_ORDER) {
    const words = CATEGORY_WORDS[name];
    if (words && words.test(text)) return name;
  }
  return "Other";
}

function number(value) {
  if (value === null || value === undefined || value === "") return null;
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : null;
}

function infoHash(value) {
  const text = String(value || "").trim().toLowerCase();
  if (/^[0-9a-f]{40}$/.test(text) && !/^0{40}$/.test(text)) return text;
  if (/^[a-z2-7]{32}$/.test(text) && !/^a{32}$/.test(text)) {
    // base32 -> hex
    const alphabet = "abcdefghijklmnopqrstuvwxyz234567";
    let bits = "";
    for (const char of text) bits += alphabet.indexOf(char).toString(2).padStart(5, "0");
    let hex = "";
    for (let i = 0; i + 4 <= bits.length; i += 4) hex += parseInt(bits.slice(i, i + 4), 2).toString(16);
    return /^[0-9a-f]{40}$/.test(hex) && !/^0{40}$/.test(hex) ? hex : null;
  }
  return null;
}

function timestamp(value) {
  if (value === null || value === undefined || value === "") return null;
  const text = String(value).trim();
  if (/^\d+$/.test(text)) {
    const seconds = Number(text);
    return seconds > 0 ? seconds : null;
  }
  const parsed = Date.parse(text);
  return Number.isFinite(parsed) && parsed > 0 ? Math.floor(parsed / 1000) : null;
}

const SIZE_UNITS = {B: 1, KIB: 1024, MIB: 1024 ** 2, GIB: 1024 ** 3, TIB: 1024 ** 4, KB: 1000, MB: 1000 ** 2, GB: 1000 ** 3, TB: 1000 ** 4};

function humanSize(value) {
  const match = /^([\d.]+)\s*([a-z]+)$/i.exec(String(value || "").trim());
  if (!match) return null;
  const unit = SIZE_UNITS[match[2].toUpperCase()];
  const amount = Number(match[1]);
  return unit && Number.isFinite(amount) ? Math.round(amount * unit) : null;
}

function result(source, name, size, seeders, leechers, added, digest, magnet, details, bucket) {
  const hash = infoHash(digest);
  if (!name) return null;
  if (!hash && !magnet) return null;
  return {
    name: String(name).trim(),
    size: number(size),
    seeders: number(seeders),
    leechers: number(leechers),
    added: timestamp(added),
    hash,
    magnet: magnet || (hash ? `magnet:?xt=urn:btih:${hash}&dn=${encodeURIComponent(String(name).trim())}` : null),
    sources: [{id: source.id, name: source.name, url: source.url}],
    category: CATEGORY_ORDER.includes(bucket) ? bucket : null,
  };
}

// One row per info hash: best known stats, earliest date, union of sources.
export function mergeResults(rows) {
  const merged = [];
  const byHash = new Map();
  for (const row of rows) {
    const match = row.hash ? byHash.get(row.hash) : null;
    if (!match) {
      merged.push({...row, sources: [...row.sources]});
      if (row.hash) byHash.set(row.hash, merged[merged.length - 1]);
      continue;
    }
    for (const field of ["seeders", "leechers", "size"]) {
      const values = [match[field], row[field]].filter(Number.isFinite);
      match[field] = values.length ? Math.max(...values) : null;
    }
    if (Number.isFinite(row.added) && (!Number.isFinite(match.added) || row.added < match.added)) match.added = row.added;
    match.magnet = match.magnet || row.magnet;
    const categories = [match.category, row.category].filter(value => CATEGORY_ORDER.includes(value));
    if (categories.length) match.category = categories.sort((a, b) => CATEGORY_ORDER.indexOf(a) - CATEGORY_ORDER.indexOf(b))[0];
    for (const source of row.sources) if (!match.sources.some(item => item.id === source.id)) match.sources.push(source);
  }
  return merged;
}

// The Pirate Bay category codes; anything unmapped falls back to Other.
const TPB_CATEGORY = {
  "101": "Audio", "102": "Audio", "103": "Audio", "104": "Audio",
  "201": "Movies", "202": "Movies", "203": "Movies", "204": "Movies", "206": "Movies", "207": "Movies", "209": "Movies",
  "205": "TV", "208": "TV",
  "301": "Software", "302": "Software", "303": "Software", "304": "Software", "305": "Software", "306": "Software",
  "401": "Games", "402": "Games", "403": "Games", "404": "Games", "405": "Games", "406": "Games", "407": "Games", "408": "Games",
  "601": "Books", "602": "Books",
};

export async function apibay(query, source) {
  const outcome = await attempted(
    ["https://apibay.org/q.php"],
    base => `${base}?q=${encodeURIComponent(query)}&cat=0`,
    {"Accept": "application/json", "User-Agent": "Mozilla/5.0 (compatible; SwarmSearch/1.0)"},
    response => response.json(),
  );
  const response = outcome.response;
  if (!response) throw new Error("The Pirate Bay is unreachable from this network.");
  if (response.status === 429) throw new Error("The Pirate Bay is rate-limiting this network (HTTP 429); try again in a moment.");
  if (!response.ok) throw new Error(`The Pirate Bay answered HTTP ${response.status}.`);
  const body = outcome.body;
  if (!Array.isArray(body)) throw new Error("The Pirate Bay returned an unexpected response.");
  const rows = [];
  for (const item of body) {
    if (!item || typeof item !== "object") continue;
    if (String(item.id) === "0" || /no results/i.test(String(item.name || ""))) continue;
    const cat = String(item.category || "");
    const bucket = TPB_CATEGORY[cat] || category(cat);
    const row = result(source, item.name, item.size, item.seeders, item.leechers, item.added, item.info_hash, null, null, bucket);
    if (row) rows.push(row);
  }
  return rows;
}

// Shared cloud egress gets 429s from sites behind the same CDN filters, so each attempt
// falls through a short host list and retries once before reporting the failure.
async function attempted(hosts, build, headers, parse) {
  let last = null;
  for (const host of hosts) {
    for (const pause of [0, 700]) {
      if (pause) await new Promise(resolve => setTimeout(resolve, pause));
      const response = await fetch(build(host), {headers});
      if (response.status === 429 || response.status >= 500) {
        last = response;
        continue;
      }
      if (!response.ok) return {response};
      return {response, body: await parse(response)};
    }
  }
  return {response: last};
}

export async function nyaa(query, source) {
  const outcome = await attempted(
    ["https://nyaa.si", "https://nyaa.ink"],
    host => `${host}/?page=rss&q=${encodeURIComponent(query)}&c=0_0&f=0`,
    {"Accept": "application/rss+xml", "User-Agent": "Mozilla/5.0 (compatible; SwarmSearch/1.0)"},
    response => response.text(),
  );
  const response = outcome.response;
  if (!response) throw new Error("Nyaa is unreachable from this network.");
  if (!response.ok) throw new Error(`Nyaa answered HTTP ${response.status}.`);
  const body = outcome.body;
  const tag = (block, name) => {
    const match = new RegExp(`<${name}[^>]*>([\\s\\S]*?)</${name}>`, "i").exec(block);
    return match ? match[1].replace(/<!\[CDATA\[|\]\]>/g, "").trim() : "";
  };
  const rows = [];
  for (const match of body.matchAll(/<item>([\s\S]*?)<\/item>/gi)) {
    const block = match[1];
    const row = result(
      source,
      tag(block, "title").replace(/^\[[^\]]*\]\s*/, ""),
      humanSize(tag(block, "nyaa:size")),
      tag(block, "nyaa:seeders"),
      tag(block, "nyaa:leechers"),
      tag(block, "pubDate"),
      tag(block, "nyaa:infoHash"),
      null,
      tag(block, "link"),
      category(tag(block, "nyaa:category")),
    );
    if (row) {
      row.sources[0].url = tag(block, "link") || source.url;
      rows.push(row);
    }
  }
  return rows;
}

export async function torrentscsv(query, source) {
  const url = `https://torrents-csv.com/service/search?q=${encodeURIComponent(query)}&size=100`;
  const response = await fetch(url, {headers: {"Accept": "application/json", "User-Agent": "SwarmSearch/1.0"}});
  if (!response.ok) throw new Error(`Torrents.csv answered HTTP ${response.status}.`);
  const body = await response.json();
  if (!body || !Array.isArray(body.torrents)) throw new Error("Torrents.csv returned an unexpected response.");
  const rows = [];
  for (const item of body.torrents) {
    if (!item || typeof item !== "object") continue;
    const row = result(source, item.name, item.size_bytes, item.seeders, item.leechers, item.created_unix, item.infohash, null, null, category(item.name));
    if (row) rows.push(row);
  }
  return rows;
}

// Knaben indexes a dozen public trackers (Pirate Bay, 1337x, RARBG mirrors, TorrentGalaxy,
// LimeTorrents, ...) behind one JSON API, so it covers sites a Worker cannot scrape itself.
export async function knaben(query, source) {
  const response = await fetch("https://api.knaben.org/v1", {
    method: "POST",
    headers: {"Accept": "application/json", "Content-Type": "application/json", "User-Agent": "SwarmSearch/1.0"},
    body: JSON.stringify({
      search_type: "100%",
      search_field: "title",
      query,
      order_by: "seeders",
      order_direction: "desc",
      from: 0,
      size: 100,
      hide_unsafe: true,
      hide_xxx: true,
    }),
  });
  if (!response.ok) throw new Error(`Knaben answered HTTP ${response.status}.`);
  const body = await response.json();
  if (!body || !Array.isArray(body.hits)) throw new Error("Knaben returned an unexpected response.");
  const rows = [];
  for (const item of body.hits) {
    if (!item || typeof item !== "object") continue;
    // Knaben reports seeders and peers (leechers) per swarm; peers is not a total.
    const row = result(source, item.title, item.bytes, item.seeders, item.peers, item.date, item.hash, item.magnetUrl, item.details, category(item.category));
    if (row) rows.push(row);
  }
  return rows;
}

const ADAPTERS = {thepiratebay: apibay, knaben, nyaasi: nyaa, torrentscsv};

export function validate(query) {
  const text = String(query || "").trim();
  if (text.length < 2 || text.length > 200 || /[\u0000-\u001f\u007f]/.test(text)) return null;
  return text;
}

export async function search(query, only = null) {
  const started = Date.now();
  const chosen = SOURCES.filter(source => !only || only.includes(source.id));
  const statuses = [];
  const rows = [];
  await Promise.all(chosen.map(async source => {
    const at = Date.now();
    try {
      const found = await ADAPTERS[source.id](query, source);
      rows.push(...found);
      statuses.push({...source, status: "ok", count: found.length, elapsed: ((Date.now() - at) / 1000).toFixed(2), error: null});
    } catch (error) {
      statuses.push({...source, status: "error", count: 0, elapsed: ((Date.now() - at) / 1000).toFixed(2), error: String(error && error.message || error).slice(0, 240)});
    }
  }));
  const merged = mergeResults(rows);
  return {
    results: merged,
    sources: statuses.sort((a, b) => a.name.localeCompare(b.name)),
    backend: {connected: true, error: null, url: "", setupIssues: []},
    rawCount: rows.length,
    elapsed: ((Date.now() - started) / 1000).toFixed(2),
  };
}

const payload = (data, status = 200) => new Response(JSON.stringify(data), {
  status,
  headers: {"content-type": "application/json; charset=utf-8", "cache-control": "no-store"},
});

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/api/status" && request.method === "GET") {
      return payload({
        sources: SOURCES.map(source => ({...source, status: "idle", count: 0, elapsed: 0, error: null})),
        backend: {connected: true, error: null, url: "", setupIssues: []},
      });
    }
    if (url.pathname === "/api/search" && request.method === "GET") {
      const query = validate(url.searchParams.get("q"));
      if (!query) return payload({error: "Search needs 2 to 200 characters."}, 400);
      const only = url.searchParams.get("sources");
      if (only && (/[^a-z0-9_,-]/.test(only) || only.split(",").length > 8)) {
        return payload({error: "Invalid source list."}, 400);
      }
      const ids = only ? only.split(",").filter(Boolean) : null;
      return payload(await search(query, ids));
    }
    if (url.pathname.startsWith("/api/")) return payload({error: "No such endpoint."}, 404);
    return serveStatic(url);
  },
};



