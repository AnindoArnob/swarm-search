const INDEX_HTML = "<!doctype html>\r\n<html lang=\"en\">\r\n<head>\r\n<meta charset=\"utf-8\">\r\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\r\n<meta name=\"color-scheme\" content=\"light\">\r\n<title>Swarm — one search, every source</title>\r\n<style>\r\n:root{\r\n  color-scheme:light;\r\n  --paper:#fbf9f5;--paper-2:#f6f2e9;--card:#fff;--ink:#101010;--ink-soft:#5b564d;--ink-faint:#9c9487;\r\n  --line:#e7e1d4;--line-2:#f0ebe0;--green:#1e4a38;--green-2:#2b6150;--green-soft:#e9f0e8;--gold:#f6de8f;\r\n  --error:#a8352a;--error-soft:#fbeee9;--radius:32px;--pill:999px;\r\n  --font:\"Inter\",\"Inter Display\",ui-sans-serif,system-ui,-apple-system,\"Segoe UI\",Roboto,sans-serif;\r\n  font:16px/1.5 var(--font);\r\n}\r\n*{box-sizing:border-box}\r\n[hidden]{display:none!important}\r\nhtml{-webkit-text-size-adjust:100%}\r\nbody{margin:0;background:var(--paper);color:var(--ink);min-height:100vh}\r\nbody::before{content:\"\";position:fixed;inset:0;pointer-events:none;z-index:0;\r\n  background-image:radial-gradient(#ddd6c7 1px,transparent 1px);background-size:26px 26px;opacity:.55;\r\n  mask-image:linear-gradient(#000,transparent 58%);-webkit-mask-image:linear-gradient(#000,transparent 58%)}\r\n.wrap{position:relative;z-index:1;max-width:1180px;margin:0 auto;padding:0 24px}\r\nbutton,input,select{font:inherit;color:inherit}\r\na{color:inherit;text-decoration:none}\r\nbutton{cursor:pointer;border:0;background:none}\r\nbutton:disabled{cursor:wait;opacity:.55}\r\n:focus-visible{outline:2.5px solid var(--green);outline-offset:3px;border-radius:6px}\r\n.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;border:0}\r\nkbd{font:600 11px/1 var(--font);padding:4px 6px;border:1px solid var(--line);border-bottom-width:2px;border-radius:6px;background:var(--card);color:var(--ink-soft)}\r\n\r\n/* ── floating pill nav ───────────────────────────────────────────── */\r\n.topbar{position:sticky;top:16px;z-index:20;display:flex;align-items:center;justify-content:space-between;\r\n  gap:18px;margin:18px 0 0;padding:10px 12px 10px 22px;background:rgba(255,255,255,.86);\r\n  border:1px solid #efe9dc;border-radius:var(--pill);box-shadow:0 14px 34px -18px rgba(16,16,16,.28);\r\n  backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px)}\r\n.brand{display:flex;align-items:center;gap:9px;font-weight:750;font-size:19px;letter-spacing:-.03em}\r\n.brand-mark{display:grid;place-items:center;width:11px;height:11px;border-radius:50%;background:var(--green)}\r\n.brand-mark svg{display:none}\r\n.top-actions{display:flex;align-items:center;gap:14px}\r\n.local{display:inline-flex;align-items:center;gap:7px;font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:var(--ink-soft)}\r\n.local .dot{width:6px;height:6px;border-radius:50%;background:var(--green)}\r\n.subtle{background:var(--gold);color:var(--ink);font-weight:600;font-size:13.5px;padding:11px 20px;border-radius:var(--pill);\r\n  box-shadow:0 1px 0 rgba(16,16,16,.06);transition:background .18s}\r\n.subtle:hover{background:#f2d473}\r\n\r\n/* ── hero ────────────────────────────────────────────────────────── */\r\n.hero{max-width:960px;margin:0 auto;padding:70px 0 40px;text-align:center}\r\n.eyebrow{font-size:11.5px;font-weight:650;letter-spacing:.2em;text-transform:uppercase;color:var(--green)}\r\n.hero h1{margin:18px 0 0;font-size:clamp(40px,7.2vw,86px);line-height:.94;font-weight:750;letter-spacing:-.045em}\r\n.hero h1 span{color:var(--green)}\r\n.hero p{margin:22px auto 0;max-width:520px;color:var(--ink-soft);font-size:16.5px;line-height:1.55}\r\n.searchbox{display:flex;align-items:center;gap:8px;margin:34px auto 0;padding:10px 10px 10px 22px;background:var(--card);\r\n  border:1px solid var(--line);border-radius:var(--radius);box-shadow:0 26px 60px -34px rgba(16,16,16,.5);text-align:left}\r\n.searchbox:focus-within{border-color:#d5cbb4;box-shadow:0 26px 60px -30px rgba(16,16,16,.55)}\r\n.search-icon{flex:none;width:21px;height:21px;stroke:var(--ink-faint);fill:none;stroke-width:1.9;stroke-linecap:round}\r\n.searchbox input{flex:1;min-width:0;border:0;background:none;padding:14px 2px;font-size:17px;letter-spacing:-.01em}\r\n.searchbox input::placeholder{color:var(--ink-faint)}\r\n.searchbox input:focus{outline:none}\r\n.searchbox button{flex:none;padding:15px 30px;border-radius:var(--pill);background:var(--ink);color:var(--paper);\r\n  font-weight:600;font-size:14.5px;letter-spacing:-.01em;transition:background .18s}\r\n.searchbox button:hover{background:var(--green)}\r\n.searchhint{display:flex;justify-content:space-between;gap:14px;margin:14px auto 0;max-width:860px;font-size:12.5px;color:var(--ink-faint)}\r\n.coverage{margin:14px auto 0;max-width:860px;display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:center;\r\n  font-size:13px;color:var(--ink-soft);background:var(--paper-2);border:1px solid var(--line);border-radius:18px;padding:11px 16px}\r\n.coverage.warning{background:var(--error-soft);border-color:#f0d7cf;color:#7d2b21}\r\n.coverage a{margin-left:8px;font-weight:600;text-decoration:underline;text-underline-offset:3px}\r\n\r\n/* ── results ─────────────────────────────────────────────────────── */\r\n.results-area{padding:26px 0 70px}\r\n.results-heading{display:flex;align-items:baseline;flex-wrap:wrap;gap:12px 14px;padding:0 4px 18px}\r\n.results-heading h2{margin:0;font-size:clamp(22px,3vw,30px);font-weight:700;letter-spacing:-.035em}\r\n.count-tag{font-size:13px;font-weight:600;color:var(--green);background:var(--green-soft);border-radius:var(--pill);padding:5px 12px}\r\n.elapsed{font-size:12.5px;color:var(--ink-faint)}\r\n.retry{margin-left:auto;padding:9px 16px;border:1px solid var(--line);border-radius:var(--pill);background:var(--card);\r\n  font-size:12.5px;font-weight:600;color:var(--ink-soft)}\r\n.retry:hover{border-color:#d5cbb4;color:var(--ink)}\r\n.sources{display:flex;flex-wrap:wrap;gap:8px;padding:0 4px 20px}\r\n.source-pill{display:inline-flex;align-items:center;gap:7px;padding:7px 13px;border:1px solid var(--line);border-radius:var(--pill);\r\n  background:var(--card);font-size:12.5px;color:var(--ink-soft);white-space:nowrap}\r\n.source-pill .dot{width:7px;height:7px;border-radius:50%;background:#cfc7b8;flex:none}\r\n.source-pill.ok .dot{background:var(--green-2)}\r\n.source-pill.error{border-color:#f0d7cf;background:var(--error-soft);color:#7d2b21}\r\n.source-pill.error .dot{background:var(--error)}\r\n.source-pill.loading{color:var(--ink-faint)}\r\n.source-pill.loading .dot{background:#d9b862;animation:pulse 1.1s ease-in-out infinite}\r\n@keyframes pulse{50%{opacity:.25}}\r\n\r\n.title-card{display:flex;align-items:flex-start;gap:18px;margin:0 0 22px;padding:16px;background:var(--card);border:1px solid var(--line);border-radius:28px}\r\n.title-art{flex:none;width:92px;height:138px;object-fit:cover;border-radius:16px;background:var(--green-soft)}\r\n.title-body{flex:1;min-width:0}\r\n.title-kind{margin:2px 0 6px;font-size:11px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:var(--green)}\r\n.title-name{margin:0;font-size:clamp(19px,2.4vw,25px);font-weight:700;letter-spacing:-.03em;line-height:1.15}\r\n.title-meta{margin:8px 0 0;font-size:13.5px;color:var(--ink-soft)}\r\n.title-blurb{margin:10px 0 0;font-size:14px;line-height:1.5;color:var(--ink-soft);display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}\r\n.title-link{flex:none;align-self:center;padding:11px 20px;border-radius:var(--pill);background:var(--ink);color:var(--paper);font-size:13.5px;font-weight:600;text-decoration:none}\r\n.title-link:hover{background:var(--green)}\r\n@media(max-width:760px){.title-card{flex-wrap:wrap}.title-art{width:64px;height:96px}.title-link{width:100%;text-align:center}}\r\n.toolbar{display:flex;align-items:center;gap:12px;flex-wrap:wrap;padding:0 4px 18px}\r\n.filters{display:flex;align-items:center;gap:10px;flex-wrap:wrap}\r\n.filter-label,.sort-label{display:inline-flex;align-items:center;gap:8px;font-size:12px;font-weight:600;letter-spacing:.02em;color:var(--ink-soft)}\r\n.sort-label{margin-left:auto}\r\nselect{appearance:none;padding:10px 34px 10px 14px;border:1px solid var(--line);border-radius:var(--pill);background:var(--card);\r\n  background-image:url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'><path d='M1 1.5 6 6.5l5-5' fill='none' stroke='%235b564d' stroke-width='1.6' stroke-linecap='round'/></svg>\");\r\n  background-repeat:no-repeat;background-position:right 13px center;font-size:13px;font-weight:500;color:var(--ink)}\r\nselect:hover{border-color:#d5cbb4}\r\n.checkbox{display:inline-flex;align-items:center;gap:8px;padding:10px 16px;border:1px solid var(--line);border-radius:var(--pill);\r\n  background:var(--card);font-size:13px;font-weight:500;color:var(--ink);cursor:pointer}\r\n.checkbox input{accent-color:var(--green);width:15px;height:15px;margin:0}\r\n\r\n.table-shell{background:var(--card);border:1px solid var(--line);border-radius:var(--radius);overflow:hidden;\r\n  box-shadow:0 22px 50px -38px rgba(16,16,16,.55)}\r\ntable{width:100%;border-collapse:collapse}\r\nth{padding:15px 18px;text-align:left;font-size:10.5px;font-weight:650;letter-spacing:.14em;text-transform:uppercase;color:var(--ink-faint);\r\n  border-bottom:1px solid var(--line);white-space:nowrap}\r\ntd{padding:16px 18px;border-bottom:1px solid var(--line-2);vertical-align:top}\r\ntbody tr:last-child td{border-bottom:0}\r\ntbody tr:hover{background:#fbf8f1}\r\n.numeric{text-align:right;font-variant-numeric:tabular-nums}\r\ntd.seeds{font-weight:700;color:var(--green)}\r\n.unknown{color:var(--ink-faint)}\r\n.torrent-name{font-weight:600;font-size:14.5px;line-height:1.4;letter-spacing:-.012em}\r\na.torrent-name:hover{text-decoration:underline;text-underline-offset:3px}\r\n.torrent-meta{display:flex;flex-wrap:wrap;gap:4px 10px;margin-top:6px;font-size:11.5px;color:var(--ink-faint)}\r\n.torrent-meta a:hover{color:var(--green);text-decoration:underline;text-underline-offset:2px}\r\ntd.age{font-size:13px;color:var(--ink-soft);white-space:nowrap}\r\n.actions{text-align:right;white-space:nowrap}\r\n.magnet-button{display:inline-block;padding:9px 15px;border-radius:var(--pill);background:var(--ink);color:var(--paper);\r\n  font-size:12.5px;font-weight:600;transition:background .18s}\r\n.magnet-button:hover{background:var(--green)}\r\n.copy-button{margin-left:6px;padding:8px 12px;border:1px solid var(--line);border-radius:var(--pill);background:var(--card);\r\n  font-size:12.5px;color:var(--ink-soft)}\r\n.copy-button:hover{border-color:#d5cbb4;color:var(--ink)}\r\n.table-foot{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:16px 8px 0;font-size:12.5px;color:var(--ink-faint)}\r\n.table-foot button{padding:10px 18px;border:1px solid var(--line);border-radius:var(--pill);background:var(--card);\r\n  font-size:12.5px;font-weight:600;color:var(--ink)}\r\n.table-foot button:hover{border-color:#d5cbb4}\r\n\r\n.empty{margin:8px 0 0;padding:56px 28px;text-align:center;background:var(--card);border:1px solid var(--line);\r\n  border-radius:var(--radius)}\r\n.empty-icon{display:grid;place-items:center;width:44px;height:44px;margin:0 auto 18px;border-radius:50%;\r\n  background:var(--green-soft);color:var(--green);font-size:19px}\r\n.empty h3{margin:0 0 10px;font-size:clamp(21px,3vw,27px);font-weight:700;letter-spacing:-.035em}\r\n.empty p{margin:0 auto;max-width:520px;color:var(--ink-soft);font-size:14.5px}\r\n.examples{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-top:22px}\r\n.examples button{padding:10px 18px;border:1px solid var(--line);border-radius:var(--pill);background:var(--paper);\r\n  font-size:13px;font-weight:500;color:var(--ink)}\r\n.examples button:hover{background:var(--gold);border-color:#edda9d}\r\n\r\n.skeleton{height:64px;border-bottom:1px solid var(--line-2);background:linear-gradient(90deg,#f7f3ea,#fdfbf6,#f7f3ea);\r\n  background-size:220% 100%;animation:sheen 1.4s linear infinite}\r\n.skeleton:last-child{border-bottom:0}\r\n@keyframes sheen{from{background-position:120% 0}to{background-position:-120% 0}}\r\n\r\n.errors{margin:22px 0 0;padding:16px 20px;border:1px solid #f0d7cf;border-radius:22px;background:var(--error-soft);color:#7d2b21}\r\n.errors summary{font-size:13.5px;font-weight:600;cursor:pointer}\r\n.errors ul{margin:12px 0 0;padding-left:18px;font-size:12.5px;line-height:1.7;color:#8a3a2e}\r\n\r\n/* ── footer ──────────────────────────────────────────────────────── */\r\n.footer{margin:0 0 34px;padding:38px 34px;border-radius:var(--radius);background:var(--green);color:#eef3ec;\r\n  display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:16px;font-size:13px}\r\n.footer span:first-child{max-width:460px;color:#d3e0d5}\r\n.footer a{color:#fff;font-weight:600;text-decoration:underline;text-underline-offset:3px}\r\n\r\n/* ── sources dialog + toast ──────────────────────────────────────── */\r\ndialog{margin:auto;padding:0;border:0;border-radius:30px;background:var(--card);color:var(--ink);\r\n  width:min(620px,92vw);box-shadow:0 40px 90px -30px rgba(16,16,16,.55)}\r\ndialog::backdrop{background:rgba(16,16,16,.34);backdrop-filter:blur(3px)}\r\ndialog>div,dialog>p{margin:0;padding:0 30px}\r\n.dialog-heading{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:26px 30px 6px}\r\n.dialog-heading h2{margin:0;font-size:23px;font-weight:700;letter-spacing:-.035em}\r\n.dialog-heading button{width:34px;height:34px;border-radius:50%;background:var(--paper-2);color:var(--ink-soft);font-size:14px}\r\n.dialog-heading button:hover{background:var(--gold);color:var(--ink)}\r\ndialog p{padding:12px 30px 0;font-size:13.5px;line-height:1.65;color:var(--ink-soft)}\r\ndialog p a{font-weight:600;color:var(--green);text-decoration:underline;text-underline-offset:3px}\r\n.connection-list{display:flex;flex-wrap:wrap;gap:8px;padding:16px 30px 2px}\r\n.dialog-note{padding-bottom:28px!important;font-size:12.5px!important;color:var(--ink-faint)!important}\r\n\r\n#toast{position:fixed;left:50%;bottom:28px;transform:translateX(-50%);z-index:50;padding:13px 22px;border-radius:var(--pill);\r\n  background:var(--ink);color:var(--paper);font-size:13.5px;font-weight:500;box-shadow:0 18px 40px -16px rgba(16,16,16,.6);\r\n  max-width:min(560px,90vw);text-align:center}\r\n\r\n@media(max-width:760px){\r\n  .wrap{padding:0 16px}\r\n  .topbar{top:10px;margin-top:12px;padding:8px 8px 8px 18px;gap:10px}\r\n  .local{display:none}\r\n  .brand{font-size:17px}\r\n  .hero{padding:44px 0 26px}\r\n  .hero h1{letter-spacing:-.038em}\r\n  .searchbox{padding:8px 8px 8px 16px;border-radius:24px}\r\n  .searchbox input{font-size:15.5px;padding:12px 0}\r\n  .searchbox button{padding:13px 20px;font-size:13.5px}\r\n  .searchhint{flex-direction:column;gap:6px;align-items:center}\r\n  .searchhint span:last-child{display:none}\r\n  .filter-label,.sort-label{flex:1 1 44%}\r\n  .sort-label{margin-left:0}\r\n  select{width:100%}\r\n  .results-heading{gap:10px}\r\n  .retry{margin-left:0}\r\n  .table-shell{border:0;background:none;box-shadow:none;border-radius:0}\r\n  thead{display:none}\r\n  tbody{display:block}\r\n  tbody tr{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px 10px;margin:0 0 12px;padding:16px;\r\n    background:var(--card);border:1px solid var(--line);border-radius:22px}\r\n  tbody tr:hover{background:var(--card)}\r\n  tbody td{display:block;border:0;padding:0}\r\n  tbody td[data-label]::before{content:attr(data-label);display:block;font-size:10px;font-weight:650;letter-spacing:.12em;\r\n    text-transform:uppercase;color:var(--ink-faint);margin-bottom:2px}\r\n  tbody td.name-cell{grid-column:1/-1;padding-bottom:6px}\r\n  tbody td.actions{grid-column:1/-1;text-align:left;padding-top:10px}\r\n  .empty{padding:40px 20px;border-radius:24px}\r\n  .footer{padding:28px 22px;border-radius:24px;flex-direction:column;align-items:flex-start}\r\n  dialog>div,dialog>p{padding-left:22px;padding-right:22px}\r\n  .dialog-heading{padding-top:22px}\r\n}\r\n@media(prefers-reduced-motion:reduce){\r\n  .skeleton,.source-pill.loading .dot{animation:none}\r\n  *{transition:none!important}\r\n}\r\n</style>\r\n<script src=\"/app.js\" defer></script>\r\n</head>\r\n<body>\r\n<div class=\"wrap\">\r\n<header class=\"topbar\">\r\n<a class=\"brand\" href=\"/\" aria-label=\"Swarm home\"><span class=\"brand-mark\" aria-hidden=\"true\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"m3 7 5 10 4-10 4 10 5-10\"/></svg></span>Swarm</a>\r\n<div class=\"top-actions\"><span class=\"local\"><span class=\"dot\"></span>Local &amp; public sources</span><button class=\"subtle\" id=\"sources-button\" type=\"button\">Sources ↗</button></div>\r\n</header>\r\n<main>\r\n<section class=\"hero\" aria-labelledby=\"hero-title\">\r\n<div class=\"eyebrow\">The torrent metasearch</div>\r\n<h1 id=\"hero-title\">One search.<br><span>Every source.</span></h1>\r\n<p>The swarm keeps the tabs. You keep the search — public indexes queried together, honest seed counts, one clean list.</p>\r\n<form class=\"searchbox\" id=\"search-form\" role=\"search\">\r\n<svg class=\"search-icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"10.5\" cy=\"10.5\" r=\"6.5\"/><path d=\"m16 16 5 5\"/></svg>\r\n<label class=\"sr-only\" for=\"query\">Search torrents</label>\r\n<input id=\"query\" name=\"q\" type=\"search\" placeholder=\"Search torrents across public sources…\" required minlength=\"2\" maxlength=\"200\" autocomplete=\"off\" spellcheck=\"false\" autofocus>\r\n<button type=\"submit\" id=\"search-button\">Search</button>\r\n</form>\r\n<div class=\"searchhint\"><span id=\"search-hint\">Checking source connections…</span><span><kbd>/</kbd> to focus &nbsp; <kbd>↵</kbd> to search</span></div>\r\n<div class=\"coverage\" id=\"coverage\" hidden><strong id=\"coverage-text\"></strong></div>\r\n</section>\r\n<section class=\"results-area\" aria-labelledby=\"results-title\">\r\n<div class=\"results-heading\"><h2 id=\"results-title\">Your sources, together</h2><span class=\"count-tag\" id=\"result-count\">—</span><span class=\"elapsed\" id=\"elapsed\"></span><button id=\"retry-button\" class=\"retry\" type=\"button\" hidden>Retry failed sources</button></div>\r\n<div class=\"sources\" id=\"source-status\" aria-label=\"Source status\"></div>\r\n<div class=\"title-card\" id=\"title-card\" hidden><img class=\"title-art\" id=\"title-art\" alt=\"\" width=\"92\" height=\"138\"><div class=\"title-body\"><p class=\"title-kind\" id=\"title-kind\"></p><h2 class=\"title-name\" id=\"title-name\"></h2><p class=\"title-meta\" id=\"title-meta\"></p><p class=\"title-blurb\" id=\"title-blurb\" hidden></p></div><a class=\"title-link\" id=\"title-link\" href=\"#\" target=\"_blank\" rel=\"noreferrer noopener\" hidden>Where to watch ↗</a></div>\r\n<div class=\"toolbar\" id=\"toolbar\" hidden>\r\n<div class=\"filters\"><label class=\"filter-label\">Source <select id=\"source-filter\"><option value=\"all\">All sources</option></select></label><label class=\"filter-label\">Category <select id=\"category-filter\"><option value=\"all\">All categories</option></select></label><label class=\"checkbox\"><input id=\"seeded-only\" type=\"checkbox\">Has seeders</label></div>\r\n<label class=\"sort-label\">Sort by <select id=\"sort\"><option value=\"seeders-desc\">Most seeders</option><option value=\"leechers-desc\">Most leechers</option><option value=\"added-desc\">Newest</option><option value=\"size-desc\">Largest</option><option value=\"size-asc\">Smallest</option><option value=\"name-asc\">Name A–Z</option></select></label>\r\n</div>\r\n<div id=\"status-message\" class=\"sr-only\" role=\"status\" aria-live=\"polite\"></div>\r\n<div class=\"empty\" id=\"empty-state\"><span class=\"empty-icon\" aria-hidden=\"true\">⌘</span><h3 id=\"empty-title\">Less tab hopping. More finding.</h3><p id=\"empty-message\">One query searches every connected public source. Matching hashes merge into one result, with seed counts kept honest.</p><div class=\"examples\" id=\"examples\"><button type=\"button\" data-query=\"ubuntu\">Ubuntu</button><button type=\"button\" data-query=\"debian\">Debian</button><button type=\"button\" data-query=\"big buck bunny\">Big Buck Bunny</button></div></div>\r\n<div id=\"loading-state\" class=\"table-shell\" hidden aria-hidden=\"true\"><div class=\"skeleton\"></div><div class=\"skeleton\"></div><div class=\"skeleton\"></div></div>\r\n<div class=\"table-shell\" id=\"results-table\" hidden><table><caption class=\"sr-only\">Torrent search results. Seed and leech counts are reported by sources, not independently verified.</caption><thead><tr><th scope=\"col\">Torrent / sources</th><th scope=\"col\" class=\"numeric\">Size</th><th scope=\"col\" class=\"numeric\">Seeds</th><th scope=\"col\" class=\"numeric\">Leeches</th><th scope=\"col\">Added</th><th scope=\"col\" class=\"actions\">Get</th></tr></thead><tbody id=\"result-rows\"></tbody></table></div>\r\n<div class=\"table-foot\" id=\"table-foot\" hidden><span id=\"showing\"></span><button id=\"show-more\" type=\"button\" hidden>Show more</button></div>\r\n<details id=\"errors\" class=\"errors\" hidden><summary id=\"error-summary\"></summary><ul id=\"error-list\"></ul></details>\r\n</section>\r\n</main>\r\n<footer class=\"footer\"><span>Built for discovery, not pop-ups. Only download content you have the right to use.</span><span>Counts are source-reported · <a href=\"https://github.com/AnindoArnob/swarm-search\" target=\"_blank\" rel=\"noopener noreferrer\">Source on GitHub</a></span></footer>\r\n</div>\r\n<dialog id=\"sources-dialog\" aria-labelledby=\"sources-heading\"><div class=\"dialog-heading\"><h2 id=\"sources-heading\">Source connections</h2><button id=\"close-dialog\" type=\"button\" aria-label=\"Close source connections\">✕</button></div><p id=\"connection-summary\"></p><div class=\"connection-list\" id=\"connection-list\"></div><p>This page queries the public indexes straight from a Cloudflare Worker, with no backend server of ours in between.</p><p class=\"dialog-note\">Only configured public indexers are queried. Private trackers are excluded. Sites may block requests or go offline; failures are shown, never replaced with sample results. This app stores no search history; upstream sites and Jackett may log or cache queries.</p></dialog>\r\n<div id=\"toast\" role=\"status\" aria-live=\"polite\" hidden></div>\r\n</body>\r\n</html>\r\n";
const APP_JS = "\"use strict\";\r\n\r\nconst SORTS = [\"seeders-desc\", \"leechers-desc\", \"added-desc\", \"size-desc\", \"size-asc\", \"name-asc\"];\r\nconst CATEGORY_ORDER = [\"Movies\", \"TV\", \"Audio\", \"Books\", \"Games\", \"Software\", \"Other\"];\r\n\r\nfunction sortResults(rows, sort) {\r\n  const [field, direction] = sort.split(\"-\");\r\n  const sign = direction === \"asc\" ? 1 : -1;\r\n  const names = new Intl.Collator(undefined, {numeric: true, sensitivity: \"base\"});\r\n  return [...rows].sort((a, b) => {\r\n    if (field === \"name\") return names.compare(a.name, b.name) * sign;\r\n    const left = Number.isFinite(a[field]) ? a[field] : null;\r\n    const right = Number.isFinite(b[field]) ? b[field] : null;\r\n    if (left === null && right !== null) return 1;\r\n    if (right === null && left !== null) return -1;\r\n    return (left !== null && right !== null ? (left - right) * sign : 0) || names.compare(a.name, b.name);\r\n  });\r\n}\r\n\r\nfunction formatSize(bytes) {\r\n  if (!Number.isFinite(bytes) || bytes < 0) return \"—\";\r\n  if (bytes < 1024) return `${bytes} B`;\r\n  const units = [\"B\", \"KiB\", \"MiB\", \"GiB\", \"TiB\", \"PiB\", \"EiB\"];\r\n  const power = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1);\r\n  return `${(bytes / 1024 ** power).toFixed(1)} ${units[power]}`;\r\n}\r\n\r\nfunction filterResults(rows, source, seededOnly, category = \"all\") {\r\n  return rows.filter(row => (source === \"all\" || row.sources.some(item => item.id === source)) &&\r\n    (category === \"all\" || row.category === category) &&\r\n    (!seededOnly || (Number.isFinite(row.seeders) && row.seeders > 0)));\r\n}\r\n\r\n// Same semantics as the server: one row per info hash, best known stats, union of sources.\r\nfunction mergeRows(existing, incoming) {\r\n  const merged = existing.map(row => ({...row, sources: [...row.sources]}));\r\n  const byHash = new Map(merged.filter(row => row.hash).map(row => [row.hash, row]));\r\n  for (const row of incoming) {\r\n    const match = row.hash ? byHash.get(row.hash) : null;\r\n    if (!match) {\r\n      merged.push({...row, sources: [...row.sources]});\r\n      if (row.hash) byHash.set(row.hash, merged[merged.length - 1]);\r\n      continue;\r\n    }\r\n    for (const field of [\"seeders\", \"leechers\"]) {\r\n      const values = [match[field], row[field]].filter(Number.isFinite);\r\n      match[field] = values.length ? Math.max(...values) : null;\r\n    }\r\n    if (!Number.isFinite(match.size)) match.size = row.size;\r\n    if (Number.isFinite(row.added) && (!Number.isFinite(match.added) || row.added < match.added)) match.added = row.added;\r\n    match.magnet = match.magnet || row.magnet;\r\n    const categories = [match.category, row.category].filter(value => CATEGORY_ORDER.includes(value));\r\n    if (categories.length) match.category = categories.sort((a, b) => CATEGORY_ORDER.indexOf(a) - CATEGORY_ORDER.indexOf(b))[0];\r\n    for (const source of row.sources) if (!match.sources.some(item => item.id === source.id)) match.sources.push(source);\r\n  }\r\n  return merged;\r\n}\r\n\r\nfunction stateFromParams(params) {\r\n  const sort = params.get(\"sort\");\r\n  const category = params.get(\"category\");\r\n  return {\r\n    query: (params.get(\"q\") || \"\").slice(0, 200),\r\n    sort: SORTS.includes(sort) ? sort : \"seeders-desc\",\r\n    source: params.get(\"source\") || \"all\",\r\n    category: CATEGORY_ORDER.includes(category) ? category : \"all\",\r\n    seeded: params.get(\"seeded\") === \"1\",\r\n  };\r\n}\r\n\r\nfunction paramsFromState(state) {\r\n  const params = new URLSearchParams();\r\n  if (state.query) params.set(\"q\", state.query);\r\n  if (state.sort !== \"seeders-desc\") params.set(\"sort\", state.sort);\r\n  if (state.source && state.source !== \"all\") params.set(\"source\", state.source);\r\n  if (state.category && state.category !== \"all\") params.set(\"category\", state.category);\r\n  if (state.seeded) params.set(\"seeded\", \"1\");\r\n  return params;\r\n}\r\n\r\nfunction initialize() {\r\n  const $ = id => document.getElementById(id);\r\n  const node = (tag, text, className) => {\r\n    const element = document.createElement(tag);\r\n    if (text !== undefined) element.textContent = text;\r\n    if (className) element.className = className;\r\n    return element;\r\n  };\r\n  const link = (text, url, className) => {\r\n    const element = node(\"a\", text, className);\r\n    element.href = url;\r\n    if (!url.startsWith(\"magnet:\")) {\r\n      element.target = \"_blank\";\r\n      element.rel = \"noopener noreferrer\";\r\n    }\r\n    return element;\r\n  };\r\n  let rows = [], sources = [], busy = false, searched = false, visible = 100, toastTimer;\r\n  let backend = {connected: true, error: null, url: \"\", setupIssues: []};\r\n  const announce = text => { $(\"status-message\").textContent = text; };\r\n  const toast = text => {\r\n    $(\"toast\").textContent = text;\r\n    $(\"toast\").hidden = false;\r\n    clearTimeout(toastTimer);\r\n    toastTimer = setTimeout(() => { $(\"toast\").hidden = true; }, 3000);\r\n  };\r\n\r\n  // Clipboard permission is refused in some browsers/tabs, so fall back to the old\r\n  // selection trick before telling the user to copy the link by hand.\r\n  async function copyText(text) {\r\n    try {\r\n      await navigator.clipboard.writeText(text);\r\n      return true;\r\n    } catch {\r\n      const area = node(\"textarea\");\r\n      area.value = text;\r\n      area.setAttribute(\"readonly\", \"\");\r\n      area.style.position = \"fixed\";\r\n      area.style.opacity = \"0\";\r\n      document.body.append(area);\r\n      area.select();\r\n      let copied = false;\r\n      try {\r\n        copied = document.execCommand(\"copy\");\r\n      } catch {\r\n        copied = false;\r\n      }\r\n      area.remove();\r\n      return copied;\r\n    }\r\n  }\r\n\r\n  function showConnections(backend) {\r\n    const direct = sources.filter(source => source.direct).length;\r\n    const extra = sources.length - direct;\r\n    $(\"search-hint\").textContent = `${sources.length} public sources · parallel search · no private trackers`;\r\n    $(\"connection-summary\").textContent = `${sources.length} sources ready to query: ${direct} direct connections${extra ? ` and ${extra} configured public Jackett indexers` : \"\"}. Readiness is not a guarantee of site availability.`;\r\n    $(\"coverage\").hidden = !backend.error;\r\n    $(\"coverage\").classList.toggle(\"warning\", Boolean(backend.error));\r\n    $(\"coverage-text\").textContent = backend.error || \"\";\r\n    $(\"connection-list\").replaceChildren(...sources.map(source => link(source.name, source.url, \"source-pill\")));\r\n  }\r\n\r\n  function showSources(statuses, loading = false) {\r\n    $(\"source-status\").replaceChildren(...statuses.map(source => {\r\n      const pill = node(\"span\", undefined, `source-pill ${loading ? \"loading\" : source.status || \"idle\"}`);\r\n      pill.append(node(\"span\", undefined, \"dot\"), node(\"span\", source.name));\r\n      if (source.status === \"ok\" && !loading) pill.append(node(\"span\", source.count.toLocaleString()));\r\n      pill.title = loading ? \"Searching…\" : source.error || (source.status === \"ok\" ? `${source.count} results in ${source.elapsed}s` : \"Ready to search (direct API/RSS)\");\r\n      return pill;\r\n    }));\r\n  }\r\n\r\n  function showErrors(statuses, current) {\r\n    const failed = statuses.filter(source => source.status === \"error\");\r\n    const failures = failed.map(source => `${source.name}: ${source.error}`);\r\n    if (current.error) failures.push(current.error);\r\n    for (const issue of current.setupIssues || []) failures.push(`Setup — ${issue.name}: ${issue.error}`);\r\n    $(\"errors\").hidden = !failures.length;\r\n    $(\"retry-button\").hidden = !failed.length;\r\n    $(\"error-summary\").textContent = `${failures.length} source/connection issue${failures.length === 1 ? \"\" : \"s\"} — view details`;\r\n    $(\"error-list\").replaceChildren(...failures.map(message => node(\"li\", message)));\r\n  }\r\n\r\n  const readControls = () => ({\r\n    query: $(\"query\").value.trim(), sort: $(\"sort\").value, source: $(\"source-filter\").value,\r\n    category: $(\"category-filter\").value, seeded: $(\"seeded-only\").checked,\r\n  });\r\n\r\n  function applyControls(state) {\r\n    $(\"query\").value = state.query;\r\n    $(\"sort\").value = SORTS.includes(state.sort) ? state.sort : \"seeders-desc\";\r\n    $(\"seeded-only\").checked = Boolean(state.seeded);\r\n    for (const [id, value] of [[\"source-filter\", state.source], [\"category-filter\", state.category]]) {\r\n      if ([...$(id).options].some(option => option.value === value)) $(id).value = value;\r\n    }\r\n  }\r\n\r\n  function syncUrl(state) {\r\n    const params = paramsFromState(state);\r\n    history.replaceState(null, \"\", params.toString() ? `/?${params}` : \"/\");\r\n  }\r\n\r\n  function age(seconds) {\r\n    if (!Number.isFinite(seconds)) return \"—\";\r\n    const days = Math.floor((Date.now() / 1000 - seconds) / 86400);\r\n    if (days < 0) return new Date(seconds * 1000).toLocaleDateString();\r\n    if (!days) return \"Today\";\r\n    return days < 365 ? `${days}d ago` : `${Math.floor(days / 365)}y ago`;\r\n  }\r\n\r\n  function tableRow(row) {\r\n    const tr = node(\"tr\");\r\n    const nameCell = node(\"td\", undefined, \"name-cell\");\r\n    const nameLink = row.sources.find(source => source.url);\r\n    nameCell.append(nameLink ? link(row.name, nameLink.url, \"torrent-name\") : node(\"span\", row.name, \"torrent-name\"));\r\n    const meta = node(\"div\", undefined, \"torrent-meta\");\r\n    for (const source of row.sources) meta.append(source.url ? link(source.name, source.url) : node(\"span\", source.name));\r\n    nameCell.append(meta);\r\n    tr.append(nameCell);\r\n    tr.append(node(\"td\", formatSize(row.size), `numeric ${row.size === null ? \"unknown\" : \"\"}`));\r\n    tr.lastChild.dataset.label = \"Size\";\r\n    for (const field of [\"seeders\", \"leechers\"]) {\r\n      const known = Number.isFinite(row[field]);\r\n      const cell = node(\"td\", known ? row[field].toLocaleString() : \"—\", `numeric ${known ? field === \"seeders\" ? \"seeds\" : \"\" : \"unknown\"}`);\r\n      cell.title = known ? \"Source-reported; not independently verified\" : \"Not reported; not the same as zero\";\r\n      cell.dataset.label = field === \"seeders\" ? \"Seeds\" : \"Leeches\";\r\n      tr.append(cell);\r\n    }\r\n    const added = node(\"td\", age(row.added), \"age\");\r\n    added.dataset.label = \"Added\";\r\n    if (Number.isFinite(row.added)) added.title = new Date(row.added * 1000).toLocaleString();\r\n    tr.append(added);\r\n    const actions = node(\"td\", undefined, \"actions\");\r\n    if (row.magnet && row.magnet.startsWith(\"magnet:?\")) {\r\n      const magnet = link(\"Magnet ↗\", row.magnet, \"magnet-button\");\r\n      magnet.title = \"Open in your torrent client (does nothing if none is installed — use ⧉ to copy)\";\r\n      magnet.addEventListener(\"click\", () => {\r\n        copyText(row.magnet).then(copied => { if (copied) toast(\"Magnet copied — handing it to your torrent client\"); });\r\n      });\r\n      magnet.addEventListener(\"click\", () => {\r\n        copyText(row.magnet).then(copied => { if (copied) toast(\"Magnet copied — handing it to your torrent client\"); });\r\n      });\r\n      actions.append(magnet);\r\n      const copy = node(\"button\", \"⧉\", \"copy-button\");\r\n      copy.type = \"button\";\r\n      copy.title = \"Copy magnet link\";\r\n      copy.setAttribute(\"aria-label\", `Copy magnet link for ${row.name}`);\r\n      copy.addEventListener(\"click\", async () => {\r\n        if (await copyText(row.magnet)) toast(\"Magnet link copied\");\r\n        else toast(\"This browser blocks clipboard access — right-click Magnet ↗ and copy the link address.\");\r\n      });\r\n      actions.append(copy);\r\n    } else if (nameLink) {\r\n      actions.append(link(\"Source ↗\", nameLink.url, \"magnet-button\"));\r\n    } else {\r\n      actions.append(node(\"span\", \"—\", \"unknown\"));\r\n    }\r\n    tr.append(actions);\r\n    return tr;\r\n  }\r\n\r\n  function showTitle(info) {\r\n    const card = $(\"title-card\");\r\n    if (!info || !info.name) {\r\n      card.hidden = true;\r\n      return;\r\n    }\r\n    $(\"title-kind\").textContent = info.kind || \"Title\";\r\n    $(\"title-name\").textContent = info.name;\r\n    $(\"title-meta\").textContent = [info.year, info.minutes ? `${info.minutes} min` : \"\", info.rated, info.genre]\r\n      .filter(Boolean).join(\" \\u00b7 \");\r\n    const blurb = $(\"title-blurb\");\r\n    blurb.textContent = info.blurb || \"\";\r\n    blurb.hidden = !info.blurb;\r\n    const art = $(\"title-art\");\r\n    art.hidden = !info.art;\r\n    if (info.art) {\r\n      art.src = info.art;\r\n      art.alt = `${info.name} artwork`;\r\n    } else {\r\n      art.removeAttribute(\"src\");\r\n    }\r\n    const link = $(\"title-link\");\r\n    link.hidden = !info.link;\r\n    if (info.link) link.href = info.link;\r\n    card.hidden = false;\r\n  }\r\n\r\n  function render() {\r\n    const filtered = filterResults(rows, $(\"source-filter\").value, $(\"seeded-only\").checked, $(\"category-filter\").value);\r\n    const ordered = sortResults(filtered, $(\"sort\").value);\r\n    $(\"result-rows\").replaceChildren(...ordered.slice(0, visible).map(tableRow));\r\n    $(\"result-count\").textContent = `${filtered.length.toLocaleString()} result${filtered.length === 1 ? \"\" : \"s\"}`;\r\n    $(\"results-table\").hidden = !filtered.length;\r\n    $(\"table-foot\").hidden = !filtered.length;\r\n    $(\"empty-state\").hidden = Boolean(filtered.length);\r\n    $(\"examples\").hidden = searched;\r\n    $(\"show-more\").hidden = visible >= filtered.length;\r\n    $(\"showing\").textContent = `Showing ${Math.min(visible, filtered.length).toLocaleString()} of ${filtered.length.toLocaleString()} · — means unreported · retrieved results only`;\r\n    if (!filtered.length) {\r\n      const allFailed = sources.length && sources.every(source => source.status === \"error\");\r\n      $(\"empty-title\").textContent = rows.length ? \"No results match these filters\" : allFailed ? \"The sources couldn't be reached\" : \"No matching torrents returned\";\r\n      $(\"empty-message\").textContent = rows.length ? \"Try another source or switch off “Has seeders”.\" : allFailed ? \"Check the source errors below. No sample or invented results are shown.\" : \"Try fewer keywords. Some sites may be unavailable or only return a limited result window.\";\r\n    }\r\n  }\r\n\r\n  function updateFilters() {\r\n    const available = new Map();\r\n    for (const row of rows) for (const source of row.sources) available.set(source.id, source.name);\r\n    $(\"source-filter\").replaceChildren(node(\"option\", \"All sources\"));\r\n    $(\"source-filter\").firstChild.value = \"all\";\r\n    for (const [id, name] of [...available].sort((a, b) => a[1].localeCompare(b[1]))) {\r\n      const option = node(\"option\", name);\r\n      option.value = id;\r\n      $(\"source-filter\").append(option);\r\n    }\r\n  }\r\n\r\n  function updateCategories() {\r\n    const available = new Set(rows.map(row => row.category).filter(value => CATEGORY_ORDER.includes(value)));\r\n    $(\"category-filter\").replaceChildren(node(\"option\", \"All categories\"));\r\n    $(\"category-filter\").firstChild.value = \"all\";\r\n    for (const name of CATEGORY_ORDER.filter(name => available.has(name))) {\r\n      const option = node(\"option\", name);\r\n      option.value = name;\r\n      $(\"category-filter\").append(option);\r\n    }\r\n  }\r\n\r\n  async function retryFailed() {\r\n    const failed = sources.filter(source => source.status === \"error\").map(source => source.id);\r\n    if (!failed.length || busy) return;\r\n    const state = readControls(); // Keep the filters across the option rebuilds below.\r\n    busy = true;\r\n    $(\"retry-button\").disabled = true;\r\n    $(\"retry-button\").textContent = \"Retrying…\";\r\n    announce(`Retrying ${failed.length} sources.`);\r\n    try {\r\n      const params = new URLSearchParams({q: $(\"query\").value.trim(), sources: failed.join(\",\")});\r\n      const response = await fetch(`/api/search?${params}`, {signal: AbortSignal.timeout(120000)});\r\n      const payload = await response.json();\r\n      if (!response.ok) throw new Error(payload.error || `Retry failed (HTTP ${response.status}).`);\r\n      const retried = new Map(payload.sources.map(source => [source.id, source]));\r\n      sources = sources.map(source => retried.get(source.id) || source);\r\n      backend = payload.backend;\r\n      rows = mergeRows(rows, payload.results);\r\n      showSources(sources);\r\n      showErrors(sources, backend);\r\n      updateFilters();\r\n      updateCategories();\r\n      visible = 100;\r\n      applyControls(state);\r\n      render();\r\n      syncUrl(state);\r\n      announce(`${rows.length} results after retrying ${failed.length} sources.`);\r\n    } catch (error) {\r\n      toast(error.message);\r\n    } finally {\r\n      busy = false;\r\n      $(\"retry-button\").disabled = false;\r\n      $(\"retry-button\").textContent = \"Retry failed sources\";\r\n    }\r\n  }\r\n\r\n  async function runSearch(query, state = null) {\r\n    if (busy) return;\r\n    query = query.trim();\r\n    if (query.length < 2 || query.length > 200) return;\r\n    if (state) applyControls({...state, query});\r\n    const requested = {...(state || readControls()), query}; // Filters for this search, kept through the URL.\r\n    busy = true;\r\n    searched = true;\r\n    visible = 100;\r\n    $(\"query\").value = query;\r\n    $(\"search-button\").disabled = true;\r\n    $(\"search-button\").textContent = \"Searching…\";\r\n    $(\"results-title\").textContent = `Results for “${query}”`;\r\n    $(\"result-count\").textContent = \"Searching\";\r\n    $(\"elapsed\").textContent = \"Sites queried in parallel\";\r\n    for (const id of [\"empty-state\", \"results-table\", \"toolbar\", \"table-foot\", \"errors\"]) $(id).hidden = true;\r\n    $(\"loading-state\").hidden = false;\r\n    document.querySelector(\".results-area\").setAttribute(\"aria-busy\", \"true\");\r\n    showSources(sources, true);\r\n    announce(`Searching ${sources.length} public sources for ${query}.`);\r\n    syncUrl(requested);\r\n    try {\r\n      // ponytail: one response per search; stream per-source results if waiting becomes a problem.\r\n      const response = await fetch(`/api/search?${new URLSearchParams({q: query})}`, {signal: AbortSignal.timeout(120000)});\r\n      const payload = await response.json();\r\n      if (!response.ok) throw new Error(payload.error || `Search failed (HTTP ${response.status}).`);\r\n      rows = payload.results;\r\n      sources = payload.sources;\r\n      backend = payload.backend;\r\n      showConnections(payload.backend);\r\n      showSources(sources);\r\n      showErrors(sources, payload.backend);\r\n      showTitle(payload.title);\r\n      updateFilters();\r\n      updateCategories();\r\n      applyControls(requested); // Now that both selectors have their options.\r\n      syncUrl(readControls()); // Drop a saved filter the results cannot match, so the URL never lies.\r\n      $(\"toolbar\").hidden = !rows.length;\r\n      const duplicates = payload.rawCount - rows.length;\r\n      $(\"elapsed\").textContent = `${payload.elapsed}s${duplicates ? ` · ${duplicates} duplicates merged` : \"\"}`;\r\n      render();\r\n      const failed = sources.filter(source => source.status === \"error\").length;\r\n      announce(`${rows.length} results returned. ${failed} source${failed === 1 ? \"\" : \"s\"} failed.`);\r\n    } catch (error) {\r\n      rows = [];\r\n      $(\"empty-state\").hidden = false;\r\n      $(\"examples\").hidden = true;\r\n      $(\"empty-title\").textContent = \"Search couldn't finish\";\r\n      $(\"empty-message\").textContent = error.name === \"TimeoutError\" ? \"The search timed out. Pending source requests may still be finishing; try again shortly.\" : error.message;\r\n      $(\"result-count\").textContent = \"Failed\";\r\n      $(\"elapsed\").textContent = \"\";\r\n      showSources(sources.map(source => ({...source, status: \"idle\"})));\r\n      announce($(\"empty-message\").textContent);\r\n    } finally {\r\n      busy = false;\r\n      $(\"loading-state\").hidden = true;\r\n      $(\"search-button\").disabled = false;\r\n      $(\"search-button\").textContent = \"Search\";\r\n      document.querySelector(\".results-area\").setAttribute(\"aria-busy\", \"false\");\r\n    }\r\n  }\r\n\r\n  $(\"search-form\").addEventListener(\"submit\", event => { event.preventDefault(); runSearch($(\"query\").value, readControls()); });\r\n  for (const button of document.querySelectorAll(\"[data-query]\")) button.addEventListener(\"click\", () => runSearch(button.dataset.query, readControls()));\r\n  for (const id of [\"source-filter\", \"seeded-only\", \"sort\", \"category-filter\"]) $(id).addEventListener(\"change\", () => { visible = 100; render(); syncUrl(readControls()); });\r\n  $(\"retry-button\").addEventListener(\"click\", retryFailed);\r\n  window.addEventListener(\"popstate\", () => {\r\n    const state = stateFromParams(new URLSearchParams(location.search));\r\n    applyControls(state);\r\n    if (state.query.length >= 2) runSearch(state.query, state); else render();\r\n  });\r\n  $(\"show-more\").addEventListener(\"click\", () => { visible += 100; render(); });\r\n  $(\"sources-button\").addEventListener(\"click\", () => $(\"sources-dialog\").showModal());\r\n  $(\"close-dialog\").addEventListener(\"click\", () => $(\"sources-dialog\").close());\r\n  document.addEventListener(\"keydown\", event => {\r\n    if (event.key === \"/\" && !event.ctrlKey && !event.metaKey && !event.altKey && !$(\"sources-dialog\").open &&\r\n        ![\"INPUT\", \"TEXTAREA\", \"SELECT\"].includes(document.activeElement.tagName) && !document.activeElement.isContentEditable) {\r\n      event.preventDefault();\r\n      $(\"query\").focus();\r\n    }\r\n  });\r\n  const initial = stateFromParams(new URLSearchParams(location.search));\r\n  if (initial.query.length >= 2) runSearch(initial.query, initial);\r\n  else if (initial.sort !== \"seeders-desc\" || initial.seeded || initial.source !== \"all\" || initial.category !== \"all\") applyControls(initial);\r\n  fetch(\"/api/status\", {signal: AbortSignal.timeout(10000)}).then(async response => {\r\n    const payload = await response.json();\r\n    if (!response.ok) throw new Error(payload.error || \"Could not check sources.\");\r\n    if (searched) return; // A late startup check must not overwrite an actual search.\r\n    sources = payload.sources;\r\n    showConnections(payload.backend);\r\n    showSources(sources);\r\n    showErrors(sources, payload.backend);\r\n  }).catch(error => {\r\n    if (searched) return;\r\n    $(\"search-hint\").textContent = \"Source check unavailable — you can still try a search.\";\r\n    $(\"coverage\").hidden = false;\r\n    $(\"coverage\").classList.add(\"warning\");\r\n    $(\"coverage-text\").textContent = error.message;\r\n  });\r\n}\r\n\r\nif (typeof document !== \"undefined\") initialize();\r\nelse {\r\n  // Runnable check: node app.js. Unknown counts sort last even in ascending order.\r\n  const assert = require(\"node:assert/strict\");\r\n  const rows = [\r\n    {name: \"Unknown\", seeders: null, size: null, sources: [{id: \"a\"}]},\r\n    {name: \"Zero\", seeders: 0, size: 0, sources: [{id: \"b\"}]},\r\n    {name: \"Many\", seeders: 20, size: 1024, sources: [{id: \"a\"}, {id: \"b\"}]},\r\n  ];\r\n  assert.deepEqual(sortResults(rows, \"seeders-desc\").map(row => row.name), [\"Many\", \"Zero\", \"Unknown\"]);\r\n  assert.deepEqual(sortResults(rows, \"size-asc\").map(row => row.name), [\"Zero\", \"Many\", \"Unknown\"]);\r\n  assert.deepEqual(filterResults(rows, \"a\", true).map(row => row.name), [\"Many\"]);\r\n  assert.deepEqual(filterResults(rows.map((row, i) => ({...row, category: [\"Movies\", \"Other\", \"TV\"][i]})), \"all\", false, \"Movies\").map(row => row.name), [\"Unknown\"]);\r\n  const merged = mergeRows(\r\n    [{hash: \"h1\", name: \"A\", size: 10, seeders: 5, leechers: 1, added: 200, magnet: null, category: \"Other\", sources: [{id: \"a\", name: \"A\"}]}],\r\n    [\r\n      {hash: \"h1\", name: \"A\", size: 12, seeders: 9, leechers: null, added: 100, magnet: \"magnet:?xt=urn:btih:h1\", category: \"Movies\", sources: [{id: \"b\", name: \"B\"}]},\r\n      {hash: null, name: \"Hashless\", size: null, seeders: null, leechers: null, added: null, magnet: null, category: null, sources: [{id: \"a\", name: \"A\"}]},\r\n    ],\r\n  );\r\n  assert.equal(merged.length, 2);\r\n  assert.deepEqual([merged[0].seeders, merged[0].leechers, merged[0].added, merged[0].size, merged[0].category, merged[0].sources.length], [9, 1, 100, 10, \"Movies\", 2]);\r\n  const params = paramsFromState({query: \"ubuntu\", sort: \"size-asc\", source: \"a\", category: \"TV\", seeded: true});\r\n  assert.equal(params.toString(), \"q=ubuntu&sort=size-asc&source=a&category=TV&seeded=1\");\r\n  assert.deepEqual(stateFromParams(params), {query: \"ubuntu\", sort: \"size-asc\", source: \"a\", category: \"TV\", seeded: true});\r\n  assert.deepEqual(stateFromParams(new URLSearchParams(\"sort=bogus&category=bogus\")), {query: \"\", sort: \"seeders-desc\", source: \"all\", category: \"all\", seeded: false});\r\n  assert.equal(formatSize(null), \"—\");\r\n  assert.equal(formatSize(1024 ** 3), \"1.0 GiB\");\r\n  assert.equal(rows[0].name, \"Unknown\");\r\n  console.log(\"UI sort/filter/size checks passed.\");\r\n}\r\n\r\n";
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
  {id: "yts", name: "YTS", url: "https://yts.bz/", direct: true},
  {id: "archive", name: "Internet Archive", url: "https://archive.org/", direct: true},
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

// Some adapters hand back HTML-escaped titles ("Ubuntu &amp; Linux"), and the UI renders text, not HTML.
const ENTITIES = {amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", ndash: "–", mdash: "—", hellip: "…", rsquo: "’", lsquo: "‘", ldquo: "“", rdquo: "”"};
function decodeEntities(text) {
  return String(text).replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (match, code) => {
    if (code[0] === "#") {
      const point = code[1].toLowerCase() === "x" ? parseInt(code.slice(2), 16) : parseInt(code.slice(1), 10);
      return Number.isFinite(point) && point > 0 && point <= 0x10ffff ? String.fromCodePoint(point) : match;
    }
    return ENTITIES[code.toLowerCase()] || match;
  });
}

function result(source, name, size, seeders, leechers, added, digest, magnet, details, bucket) {
  const hash = infoHash(digest);
  if (!name) return null;
  if (!hash && !magnet) return null;
  return {
    name: decodeEntities(name).trim(),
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

// YTS lists one torrent per quality with its own seeder count; it is the only
// movie-specific index here, and it needs nothing but a query string.
export async function yts(query, source) {
  const url = "https://yts.bz/api/v2/list_movies.json?" + new URLSearchParams({query_term: query, limit: "50"});
  const response = await fetch(url, {headers: {"Accept": "application/json", "User-Agent": "SwarmSearch/1.0"}});
  if (!response.ok) throw new Error(`YTS answered HTTP ${response.status}.`);
  const body = await response.json();
  const data = body && typeof body === "object" ? body.data : null;
  if (!data || typeof data !== "object") throw new Error("YTS returned an unexpected response.");
  // YTS leaves "movies" out when nothing matched: that is an empty result, not a failure.
  const movies = data.movies === undefined ? [] : data.movies;
  if (!Array.isArray(movies)) throw new Error("YTS returned an unexpected response.");
  const rows = [];
  for (const movie of movies) {
    if (!movie || typeof movie !== "object" || !Array.isArray(movie.torrents)) continue;
    for (const torrent of movie.torrents) {
      if (!torrent || typeof torrent !== "object") continue;
      const label = [movie.title, movie.year ? `(${movie.year})` : "", torrent.quality, torrent.type]
        .filter(Boolean).join(" ");
      const row = result(source, label, torrent.size_bytes, torrent.seeds, torrent.peers,
        torrent.date_uploaded_unix, torrent.hash, null, torrent.url, "Movies");
      if (row) rows.push(row);
    }
  }
  return rows;
}

// Internet Archive publishes an infohash per item but no swarm counts, so its
// rows show seeders as unknown and sort last.
export async function archive(query, source) {
  const params = new URLSearchParams({q: `title:(${query})`, rows: "100", page: "1", output: "json"});
  for (const field of ["title", "item_size", "publicdate", "mediatype", "identifier", "btih"]) {
    params.append("fl[]", field);
  }
  const response = await fetch("https://archive.org/advancedsearch.php?" + params,
    {headers: {"Accept": "application/json", "User-Agent": "SwarmSearch/1.0"}});
  if (!response.ok) throw new Error(`Internet Archive answered HTTP ${response.status}.`);
  const body = await response.json();
  const docs = body && body.response && body.response.docs;
  if (!Array.isArray(docs)) throw new Error("Internet Archive returned an unexpected response.");
  const rows = [];
  for (const doc of docs) {
    if (!doc || typeof doc !== "object" || !doc.btih) continue;
    const details = doc.identifier
      ? "https://archive.org/details/" + encodeURIComponent(String(doc.identifier))
      : null;
    const row = result(source, doc.title, doc.item_size, null, null, doc.publicdate, doc.btih, null, details,
      category(`${doc.mediatype || ""} ${doc.title || ""}`));
    if (row) rows.push(row);
  }
  return rows;
}

const ADAPTERS = {thepiratebay: apibay, knaben, nyaasi: nyaa, torrentscsv, yts, archive};

export function validate(query) {
  const text = String(query || "").trim();
  if (text.length < 2 || text.length > 200 || /[\u0000-\u001f\u007f]/.test(text)) return null;
  return text;
}

// Title card metadata from the keyless iTunes Search API; the page shows it above the torrent rows.
export async function titleInfo(query) {
  try {
    const url = "https://itunes.apple.com/search?" + new URLSearchParams({term: query, limit: "25"});
    const response = await fetch(url, {headers: {"accept": "application/json"}});
    if (!response.ok) return null;
    const items = (await response.json()).results;
    if (!Array.isArray(items)) return null;
    const movies = items.filter(item => item && item.kind === "feature-movie");
    const episodes = items.filter(item => item && item.kind === "tv-episode");
    const item = movies[0] || episodes[0];
    if (!item) return null;
    const kind = movies.length ? "Movie" : "Series";
    const name = kind === "Movie" ? item.trackName : (item.collectionName || item.trackName);
    if (!name) return null;
    const art = /^https:\/\/[^/]*\.mzstatic\.com\//.test(String(item.artworkUrl100 || ""))
      ? String(item.artworkUrl100).replace("100x100", "600x600")
      : null;
    const link = /^https:\/\/[^\s]+$/.test(String(item.trackViewUrl || "")) ? item.trackViewUrl : null;
    const released = String(item.releaseDate || "");
    const millis = item.trackTimeMillis;
    return {
      name,
      year: /^\d{4}/.test(released) ? released.slice(0, 4) : null,
      kind,
      genre: item.primaryGenreName || null,
      rated: item.contentAdvisoryRating || null,
      minutes: Number.isInteger(millis) && millis > 0 ? Math.round(millis / 60000) : null,
      blurb: item.longDescription || item.shortDescription || null,
      art,
      link,
    };
  } catch (error) {
    return null; // A missing title card never breaks the search.
  }
}

export async function search(query, only = null) {
  const started = Date.now();
  const chosen = SOURCES.filter(source => !only || only.includes(source.id));
  const statuses = [];
  const rows = [];
  const titled = titleInfo(query);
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
  const title = await titled;
  const merged = mergeResults(rows);
  return {
    results: merged,
    sources: statuses.sort((a, b) => a.name.localeCompare(b.name)),
    backend: {connected: true, error: null, url: "", setupIssues: []},
    title,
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



