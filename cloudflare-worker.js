const INDEX_HTML = "<!doctype html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n<meta name=\"color-scheme\" content=\"light\">\n<title>Swarm — one search, every source</title>\n<style>\n:root{\n  color-scheme:light;\n  --paper:#fbf9f5;--paper-2:#f6f2e9;--card:#fff;--ink:#101010;--ink-soft:#5b564d;--ink-faint:#9c9487;\n  --line:#e7e1d4;--line-2:#f0ebe0;--green:#1e4a38;--green-2:#2b6150;--green-soft:#e9f0e8;--gold:#f6de8f;\n  --error:#a8352a;--error-soft:#fbeee9;--radius:32px;--pill:999px;\n  --font:\"Inter\",\"Inter Display\",ui-sans-serif,system-ui,-apple-system,\"Segoe UI\",Roboto,sans-serif;\n  font:16px/1.5 var(--font);\n}\n*{box-sizing:border-box}\n[hidden]{display:none!important}\nhtml{-webkit-text-size-adjust:100%}\nbody{margin:0;background:var(--paper);color:var(--ink);min-height:100vh}\nbody::before{content:\"\";position:fixed;inset:0;pointer-events:none;z-index:0;\n  background-image:radial-gradient(#ddd6c7 1px,transparent 1px);background-size:26px 26px;opacity:.55;\n  mask-image:linear-gradient(#000,transparent 58%);-webkit-mask-image:linear-gradient(#000,transparent 58%)}\n.wrap{position:relative;z-index:1;max-width:1180px;margin:0 auto;padding:0 24px}\nbutton,input,select{font:inherit;color:inherit}\na{color:inherit;text-decoration:none}\nbutton{cursor:pointer;border:0;background:none}\nbutton:disabled{cursor:wait;opacity:.55}\n:focus-visible{outline:2.5px solid var(--green);outline-offset:3px;border-radius:6px}\n.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;border:0}\nkbd{font:600 11px/1 var(--font);padding:4px 6px;border:1px solid var(--line);border-bottom-width:2px;border-radius:6px;background:var(--card);color:var(--ink-soft)}\n\n/* ── floating pill nav ───────────────────────────────────────────── */\n.topbar{position:sticky;top:16px;z-index:20;display:flex;align-items:center;justify-content:space-between;\n  gap:18px;margin:18px 0 0;padding:10px 12px 10px 22px;background:rgba(255,255,255,.86);\n  border:1px solid #efe9dc;border-radius:var(--pill);box-shadow:0 14px 34px -18px rgba(16,16,16,.28);\n  backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px)}\n.brand{display:flex;align-items:center;gap:9px;font-weight:750;font-size:19px;letter-spacing:-.03em}\n.brand-mark{display:grid;place-items:center;width:11px;height:11px;border-radius:50%;background:var(--green)}\n.brand-mark svg{display:none}\n.top-actions{display:flex;align-items:center;gap:14px}\n.local{display:inline-flex;align-items:center;gap:7px;font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:var(--ink-soft)}\n.local .dot{width:6px;height:6px;border-radius:50%;background:var(--green)}\n.subtle{background:var(--gold);color:var(--ink);font-weight:600;font-size:13.5px;padding:11px 20px;border-radius:var(--pill);\n  box-shadow:0 1px 0 rgba(16,16,16,.06);transition:background .18s}\n.subtle:hover{background:#f2d473}\n\n/* ── hero ────────────────────────────────────────────────────────── */\n.hero{max-width:960px;margin:0 auto;padding:70px 0 40px;text-align:center}\n.eyebrow{font-size:11.5px;font-weight:650;letter-spacing:.2em;text-transform:uppercase;color:var(--green)}\n.hero h1{margin:18px 0 0;font-size:clamp(40px,7.2vw,86px);line-height:.94;font-weight:750;letter-spacing:-.045em}\n.hero h1 span{color:var(--green)}\n.hero p{margin:22px auto 0;max-width:520px;color:var(--ink-soft);font-size:16.5px;line-height:1.55}\n.searchbox{display:flex;align-items:center;gap:8px;margin:34px auto 0;padding:10px 10px 10px 22px;background:var(--card);\n  border:1px solid var(--line);border-radius:var(--radius);box-shadow:0 26px 60px -34px rgba(16,16,16,.5);text-align:left}\n.searchbox:focus-within{border-color:#d5cbb4;box-shadow:0 26px 60px -30px rgba(16,16,16,.55)}\n.search-icon{flex:none;width:21px;height:21px;stroke:var(--ink-faint);fill:none;stroke-width:1.9;stroke-linecap:round}\n.searchbox input{flex:1;min-width:0;border:0;background:none;padding:14px 2px;font-size:17px;letter-spacing:-.01em}\n.searchbox input::placeholder{color:var(--ink-faint)}\n.searchbox input:focus{outline:none}\n.searchbox button{flex:none;padding:15px 30px;border-radius:var(--pill);background:var(--ink);color:var(--paper);\n  font-weight:600;font-size:14.5px;letter-spacing:-.01em;transition:background .18s}\n.searchbox button:hover{background:var(--green)}\n.searchhint{display:flex;justify-content:space-between;gap:14px;margin:14px auto 0;max-width:860px;font-size:12.5px;color:var(--ink-faint)}\n.coverage{margin:14px auto 0;max-width:860px;display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:center;\n  font-size:13px;color:var(--ink-soft);background:var(--paper-2);border:1px solid var(--line);border-radius:18px;padding:11px 16px}\n.coverage.warning{background:var(--error-soft);border-color:#f0d7cf;color:#7d2b21}\n.coverage a{margin-left:8px;font-weight:600;text-decoration:underline;text-underline-offset:3px}\n\n/* ── results ─────────────────────────────────────────────────────── */\n.results-area{padding:26px 0 70px}\n.results-heading{display:flex;align-items:baseline;flex-wrap:wrap;gap:12px 14px;padding:0 4px 18px}\n.results-heading h2{margin:0;font-size:clamp(22px,3vw,30px);font-weight:700;letter-spacing:-.035em}\n.count-tag{font-size:13px;font-weight:600;color:var(--green);background:var(--green-soft);border-radius:var(--pill);padding:5px 12px}\n.elapsed{font-size:12.5px;color:var(--ink-faint)}\n.retry{margin-left:auto;padding:9px 16px;border:1px solid var(--line);border-radius:var(--pill);background:var(--card);\n  font-size:12.5px;font-weight:600;color:var(--ink-soft)}\n.retry:hover{border-color:#d5cbb4;color:var(--ink)}\n.sources{display:flex;flex-wrap:wrap;gap:8px;padding:0 4px 20px}\n.source-pill{display:inline-flex;align-items:center;gap:7px;padding:7px 13px;border:1px solid var(--line);border-radius:var(--pill);\n  background:var(--card);font-size:12.5px;color:var(--ink-soft);white-space:nowrap}\n.source-pill .dot{width:7px;height:7px;border-radius:50%;background:#cfc7b8;flex:none}\n.source-pill.ok .dot{background:var(--green-2)}\n.source-pill.error{border-color:#f0d7cf;background:var(--error-soft);color:#7d2b21}\n.source-pill.error .dot{background:var(--error)}\n.source-pill.loading{color:var(--ink-faint)}\n.source-pill.loading .dot{background:#d9b862;animation:pulse 1.1s ease-in-out infinite}\n@keyframes pulse{50%{opacity:.25}}\n\n.title-card{display:flex;align-items:flex-start;gap:18px;margin:0 0 22px;padding:16px;background:var(--card);border:1px solid var(--line);border-radius:28px}\n.title-art{flex:none;width:92px;height:138px;object-fit:cover;border-radius:16px;background:var(--green-soft)}\n.title-body{flex:1;min-width:0}\n.title-kind{margin:2px 0 6px;font-size:11px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:var(--green)}\n.title-name{margin:0;font-size:clamp(19px,2.4vw,25px);font-weight:700;letter-spacing:-.03em;line-height:1.15}\n.title-meta{margin:8px 0 0;font-size:13.5px;color:var(--ink-soft)}\n.title-blurb{margin:10px 0 0;font-size:14px;line-height:1.5;color:var(--ink-soft);display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}\n.title-link{flex:none;align-self:center;padding:11px 20px;border-radius:var(--pill);background:var(--ink);color:var(--paper);font-size:13.5px;font-weight:600;text-decoration:none}\n.title-link:hover{background:var(--green)}\n@media(max-width:760px){.title-card{flex-wrap:wrap}.title-art{width:64px;height:96px}.title-link{width:100%;text-align:center}}\n.toolbar{display:flex;align-items:center;gap:12px;flex-wrap:wrap;padding:0 4px 18px}\n.filters{display:flex;align-items:center;gap:10px;flex-wrap:wrap}\n.filter-label,.sort-label{display:inline-flex;align-items:center;gap:8px;font-size:12px;font-weight:600;letter-spacing:.02em;color:var(--ink-soft)}\n.sort-label{margin-left:auto}\nselect{appearance:none;padding:10px 34px 10px 14px;border:1px solid var(--line);border-radius:var(--pill);background:var(--card);\n  background-image:url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'><path d='M1 1.5 6 6.5l5-5' fill='none' stroke='%235b564d' stroke-width='1.6' stroke-linecap='round'/></svg>\");\n  background-repeat:no-repeat;background-position:right 13px center;font-size:13px;font-weight:500;color:var(--ink)}\nselect:hover{border-color:#d5cbb4}\n.checkbox{display:inline-flex;align-items:center;gap:8px;padding:10px 16px;border:1px solid var(--line);border-radius:var(--pill);\n  background:var(--card);font-size:13px;font-weight:500;color:var(--ink);cursor:pointer}\n.checkbox input{accent-color:var(--green);width:15px;height:15px;margin:0}\n\n.table-shell{background:var(--card);border:1px solid var(--line);border-radius:var(--radius);overflow:hidden;\n  box-shadow:0 22px 50px -38px rgba(16,16,16,.55)}\ntable{width:100%;border-collapse:collapse}\nth{padding:15px 18px;text-align:left;font-size:10.5px;font-weight:650;letter-spacing:.14em;text-transform:uppercase;color:var(--ink-faint);\n  border-bottom:1px solid var(--line);white-space:nowrap}\ntd{padding:16px 18px;border-bottom:1px solid var(--line-2);vertical-align:top}\ntbody tr:last-child td{border-bottom:0}\ntbody tr:hover{background:#fbf8f1}\n.numeric{text-align:right;font-variant-numeric:tabular-nums}\ntd.seeds{font-weight:700;color:var(--green)}\n.unknown{color:var(--ink-faint)}\n.torrent-name{font-weight:600;font-size:14.5px;line-height:1.4;letter-spacing:-.012em}\na.torrent-name:hover{text-decoration:underline;text-underline-offset:3px}\nbutton.torrent-name{display:block;padding:0;text-align:left;font:inherit;font-weight:600;font-size:14.5px;line-height:1.4;letter-spacing:-.012em}\nbutton.torrent-name:hover{text-decoration:underline;text-underline-offset:3px}\n.torrent-meta{display:flex;flex-wrap:wrap;gap:4px 10px;margin-top:6px;font-size:11.5px;color:var(--ink-faint)}\n.torrent-meta a:hover{color:var(--green);text-decoration:underline;text-underline-offset:2px}\ntd.age{font-size:13px;color:var(--ink-soft);white-space:nowrap}\n.actions{text-align:right;white-space:nowrap}\n.magnet-button{display:inline-block;padding:9px 15px;border-radius:var(--pill);background:var(--ink);color:var(--paper);\n  font-size:12.5px;font-weight:600;transition:background .18s}\n.magnet-button:hover{background:var(--green)}\n.copy-button{margin-left:6px;padding:8px 12px;border:1px solid var(--line);border-radius:var(--pill);background:var(--card);\n  font-size:12.5px;color:var(--ink-soft)}\n.copy-button:hover{border-color:#d5cbb4;color:var(--ink)}\n.table-foot{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:16px 8px 0;font-size:12.5px;color:var(--ink-faint)}\n.table-foot button{padding:10px 18px;border:1px solid var(--line);border-radius:var(--pill);background:var(--card);\n  font-size:12.5px;font-weight:600;color:var(--ink)}\n.table-foot button:hover{border-color:#d5cbb4}\n\n.empty{margin:8px 0 0;padding:56px 28px;text-align:center;background:var(--card);border:1px solid var(--line);\n  border-radius:var(--radius)}\n.empty-icon{display:grid;place-items:center;width:44px;height:44px;margin:0 auto 18px;border-radius:50%;\n  background:var(--green-soft);color:var(--green);font-size:19px}\n.empty h3{margin:0 0 10px;font-size:clamp(21px,3vw,27px);font-weight:700;letter-spacing:-.035em}\n.empty p{margin:0 auto;max-width:520px;color:var(--ink-soft);font-size:14.5px}\n.examples{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-top:22px}\n.examples button{padding:10px 18px;border:1px solid var(--line);border-radius:var(--pill);background:var(--paper);\n  font-size:13px;font-weight:500;color:var(--ink)}\n.examples button:hover{background:var(--gold);border-color:#edda9d}\n\n.skeleton{height:64px;border-bottom:1px solid var(--line-2);background:linear-gradient(90deg,#f7f3ea,#fdfbf6,#f7f3ea);\n  background-size:220% 100%;animation:sheen 1.4s linear infinite}\n.skeleton:last-child{border-bottom:0}\n@keyframes sheen{from{background-position:120% 0}to{background-position:-120% 0}}\n\n.errors{margin:22px 0 0;padding:16px 20px;border:1px solid #f0d7cf;border-radius:22px;background:var(--error-soft);color:#7d2b21}\n.errors summary{font-size:13.5px;font-weight:600;cursor:pointer}\n.errors ul{margin:12px 0 0;padding-left:18px;font-size:12.5px;line-height:1.7;color:#8a3a2e}\n\n/* ── footer ──────────────────────────────────────────────────────── */\n.footer{margin:0 0 34px;padding:38px 34px;border-radius:var(--radius);background:var(--green);color:#eef3ec;\n  display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:16px;font-size:13px}\n.footer span:first-child{max-width:460px;color:#d3e0d5}\n.footer a{color:#fff;font-weight:600;text-decoration:underline;text-underline-offset:3px}\n\n/* ── sources dialog + toast ──────────────────────────────────────── */\ndialog{margin:auto;padding:0;border:0;border-radius:30px;background:var(--card);color:var(--ink);\n  width:min(620px,92vw);box-shadow:0 40px 90px -30px rgba(16,16,16,.55)}\ndialog::backdrop{background:rgba(16,16,16,.34);backdrop-filter:blur(3px)}\ndialog>div,dialog>p{margin:0;padding:0 30px}\n.dialog-heading{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:26px 30px 6px}\n.dialog-heading h2{margin:0;font-size:23px;font-weight:700;letter-spacing:-.035em}\n.dialog-heading button{width:34px;height:34px;border-radius:50%;background:var(--paper-2);color:var(--ink-soft);font-size:14px}\n.dialog-heading button:hover{background:var(--gold);color:var(--ink)}\ndialog p{padding:12px 30px 0;font-size:13.5px;line-height:1.65;color:var(--ink-soft)}\ndialog p a{font-weight:600;color:var(--green);text-decoration:underline;text-underline-offset:3px}\n.connection-list{display:flex;flex-wrap:wrap;gap:8px;padding:16px 30px 2px}\n.dialog-note{padding-bottom:28px!important;font-size:12.5px!important;color:var(--ink-faint)!important}\n\n/* ── result details ──────────────────────────────────────────────── */\n.details-head{padding-bottom:0!important}\n.details-facts{display:grid;grid-template-columns:auto 1fr;gap:8px 18px;margin:14px 0 0;padding:0 30px;font-size:13.5px}\n.details-facts dt{color:var(--ink-faint);font-size:12px;font-weight:650;letter-spacing:.06em;text-transform:uppercase;padding-top:2px}\n.details-facts dd{margin:0;color:var(--ink);word-break:break-word}\n.details-about{display:flex;gap:14px;margin:18px 30px 0;padding:14px;border:1px solid var(--line);border-radius:20px;background:var(--paper-2)}\n.details-about img{flex:none;width:62px;height:93px;object-fit:cover;border-radius:12px;background:var(--green-soft)}\n.details-about p{margin:0;padding:0;font-size:13px;color:var(--ink-soft);line-height:1.5}\n.details-about strong{display:block;color:var(--ink);font-size:14.5px;letter-spacing:-.02em}\n.details-actions{display:flex;flex-wrap:wrap;gap:8px;padding:20px 30px 26px}\n.details-actions a,.details-actions button{padding:11px 18px;border-radius:var(--pill);font-size:13px;font-weight:600}\n.details-actions .primary{background:var(--ink);color:var(--paper)}\n.details-actions .primary:hover{background:var(--green)}\n.details-actions .secondary{border:1px solid var(--line);background:var(--card);color:var(--ink)}\n.details-actions .secondary:hover{border-color:#d5cbb4}\n.details-sources{margin:0 30px;padding:0;display:flex;flex-wrap:wrap;gap:6px 12px;font-size:12.5px;color:var(--ink-faint);list-style:none}\n.details-sources a{font-weight:600;color:var(--green);text-decoration:underline;text-underline-offset:3px}\n\n#toast{position:fixed;left:50%;bottom:28px;transform:translateX(-50%);z-index:50;padding:13px 22px;border-radius:var(--pill);\n  background:var(--ink);color:var(--paper);font-size:13.5px;font-weight:500;box-shadow:0 18px 40px -16px rgba(16,16,16,.6);\n  max-width:min(560px,90vw);text-align:center}\n\n@media(max-width:760px){\n  .wrap{padding:0 16px}\n  .topbar{top:10px;margin-top:12px;padding:8px 8px 8px 18px;gap:10px}\n  .local{display:none}\n  .brand{font-size:17px}\n  .hero{padding:44px 0 26px}\n  .hero h1{letter-spacing:-.038em}\n  .searchbox{padding:8px 8px 8px 16px;border-radius:24px}\n  .searchbox input{font-size:15.5px;padding:12px 0}\n  .searchbox button{padding:13px 20px;font-size:13.5px}\n  .searchhint{flex-direction:column;gap:6px;align-items:center}\n  .searchhint span:last-child{display:none}\n  .filter-label,.sort-label{flex:1 1 44%}\n  .sort-label{margin-left:0}\n  select{width:100%}\n  .results-heading{gap:10px}\n  .retry{margin-left:0}\n  .table-shell{border:0;background:none;box-shadow:none;border-radius:0}\n  thead{display:none}\n  tbody{display:block}\n  tbody tr{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px 10px;margin:0 0 12px;padding:16px;\n    background:var(--card);border:1px solid var(--line);border-radius:22px}\n  tbody tr:hover{background:var(--card)}\n  tbody td{display:block;border:0;padding:0}\n  tbody td[data-label]::before{content:attr(data-label);display:block;font-size:10px;font-weight:650;letter-spacing:.12em;\n    text-transform:uppercase;color:var(--ink-faint);margin-bottom:2px}\n  tbody td.name-cell{grid-column:1/-1;padding-bottom:6px}\n  tbody td.actions{grid-column:1/-1;text-align:left;padding-top:10px}\n  .empty{padding:40px 20px;border-radius:24px}\n  .footer{padding:28px 22px;border-radius:24px;flex-direction:column;align-items:flex-start}\n  dialog>div,dialog>p{padding-left:22px;padding-right:22px}\n  .dialog-heading{padding-top:22px}\n}\n@media(prefers-reduced-motion:reduce){\n  .skeleton,.source-pill.loading .dot{animation:none}\n  *{transition:none!important}\n}\n</style>\n<script src=\"/app.js\" defer></script>\n</head>\n<body>\n<div class=\"wrap\">\n<header class=\"topbar\">\n<a class=\"brand\" href=\"/\" aria-label=\"Swarm home\"><span class=\"brand-mark\" aria-hidden=\"true\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"m3 7 5 10 4-10 4 10 5-10\"/></svg></span>Swarm</a>\n<div class=\"top-actions\"><span class=\"local\"><span class=\"dot\"></span>Local &amp; public sources</span><button class=\"subtle\" id=\"sources-button\" type=\"button\">Sources ↗</button></div>\n</header>\n<main>\n<section class=\"hero\" aria-labelledby=\"hero-title\">\n<div class=\"eyebrow\">The torrent metasearch</div>\n<h1 id=\"hero-title\">One search.<br><span>Every source.</span></h1>\n<p>The swarm keeps the tabs. You keep the search — public indexes queried together, honest seed counts, one clean list.</p>\n<form class=\"searchbox\" id=\"search-form\" role=\"search\">\n<svg class=\"search-icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"10.5\" cy=\"10.5\" r=\"6.5\"/><path d=\"m16 16 5 5\"/></svg>\n<label class=\"sr-only\" for=\"query\">Search torrents</label>\n<input id=\"query\" name=\"q\" type=\"search\" placeholder=\"Search torrents across public sources…\" required minlength=\"2\" maxlength=\"200\" autocomplete=\"off\" spellcheck=\"false\" autofocus>\n<button type=\"submit\" id=\"search-button\">Search</button>\n</form>\n<div class=\"searchhint\"><span id=\"search-hint\">Checking source connections…</span><span><kbd>/</kbd> to focus &nbsp; <kbd>↵</kbd> to search</span></div>\n<div class=\"coverage\" id=\"coverage\" hidden><strong id=\"coverage-text\"></strong><a id=\"backend-link\" href=\"http://127.0.0.1:9117\" target=\"_blank\" rel=\"noopener noreferrer\">Manage indexers ↗</a></div>\n</section>\n<section class=\"results-area\" aria-labelledby=\"results-title\">\n<div class=\"results-heading\"><h2 id=\"results-title\">Your sources, together</h2><span class=\"count-tag\" id=\"result-count\">—</span><span class=\"elapsed\" id=\"elapsed\"></span><button id=\"retry-button\" class=\"retry\" type=\"button\" hidden>Retry failed sources</button></div>\n<div class=\"sources\" id=\"source-status\" aria-label=\"Source status\"></div>\n<div class=\"title-card\" id=\"title-card\" hidden><img class=\"title-art\" id=\"title-art\" alt=\"\" width=\"92\" height=\"138\"><div class=\"title-body\"><p class=\"title-kind\" id=\"title-kind\"></p><h2 class=\"title-name\" id=\"title-name\"></h2><p class=\"title-meta\" id=\"title-meta\"></p><p class=\"title-blurb\" id=\"title-blurb\" hidden></p></div><a class=\"title-link\" id=\"title-link\" href=\"#\" target=\"_blank\" rel=\"noreferrer noopener\" hidden>Where to watch ↗</a></div>\n<div class=\"toolbar\" id=\"toolbar\" hidden>\n<div class=\"filters\"><label class=\"filter-label\">Source <select id=\"source-filter\"><option value=\"all\">All sources</option></select></label><label class=\"filter-label\">Category <select id=\"category-filter\"><option value=\"all\">All categories</option></select></label><label class=\"checkbox\"><input id=\"seeded-only\" type=\"checkbox\">Has seeders</label></div>\n<label class=\"sort-label\">Sort by <select id=\"sort\"><option value=\"seeders-desc\">Most seeders</option><option value=\"leechers-desc\">Most leechers</option><option value=\"added-desc\">Newest</option><option value=\"size-desc\">Largest</option><option value=\"size-asc\">Smallest</option><option value=\"name-asc\">Name A–Z</option></select></label>\n</div>\n<div id=\"status-message\" class=\"sr-only\" role=\"status\" aria-live=\"polite\"></div>\n<div class=\"empty\" id=\"empty-state\"><span class=\"empty-icon\" aria-hidden=\"true\">⌘</span><h3 id=\"empty-title\">Less tab hopping. More finding.</h3><p id=\"empty-message\">One query searches every connected public source. Matching hashes merge into one result, with seed counts kept honest.</p><div class=\"examples\" id=\"examples\"><button type=\"button\" data-query=\"ubuntu\">Ubuntu</button><button type=\"button\" data-query=\"debian\">Debian</button><button type=\"button\" data-query=\"big buck bunny\">Big Buck Bunny</button></div></div>\n<div id=\"loading-state\" class=\"table-shell\" hidden aria-hidden=\"true\"><div class=\"skeleton\"></div><div class=\"skeleton\"></div><div class=\"skeleton\"></div></div>\n<div class=\"table-shell\" id=\"results-table\" hidden><table><caption class=\"sr-only\">Torrent search results. Seed and leech counts are reported by sources, not independently verified.</caption><thead><tr><th scope=\"col\">Torrent / sources</th><th scope=\"col\" class=\"numeric\">Size</th><th scope=\"col\" class=\"numeric\">Seeds</th><th scope=\"col\" class=\"numeric\">Leeches</th><th scope=\"col\">Added</th><th scope=\"col\" class=\"actions\">Get</th></tr></thead><tbody id=\"result-rows\"></tbody></table></div>\n<div class=\"table-foot\" id=\"table-foot\" hidden><span id=\"showing\"></span><button id=\"show-more\" type=\"button\" hidden>Show more</button></div>\n<details id=\"errors\" class=\"errors\" hidden><summary id=\"error-summary\"></summary><ul id=\"error-list\"></ul></details>\n</section>\n</main>\n<footer class=\"footer\"><span>Built for discovery, not pop-ups. Only download content you have the right to use.</span><span>Counts are source-reported · <a href=\"https://github.com/Jackett/Jackett\" target=\"_blank\" rel=\"noopener noreferrer\">Powered by Jackett</a></span></footer>\n</div>\n<dialog id=\"sources-dialog\" aria-labelledby=\"sources-heading\"><div class=\"dialog-heading\"><h2 id=\"sources-heading\">Source connections</h2><button id=\"close-dialog\" type=\"button\" aria-label=\"Close source connections\">✕</button></div><p id=\"connection-summary\"></p><div class=\"connection-list\" id=\"connection-list\"></div><p>Major public-site adapters are maintained by <a href=\"https://github.com/Jackett/Jackett\" target=\"_blank\" rel=\"noopener noreferrer\">Jackett</a>. Pirate Bay and Nyaa also have direct API/RSS connections, so they do not depend on Jackett.</p><p><a id=\"dialog-backend-link\" href=\"http://127.0.0.1:9117\" target=\"_blank\" rel=\"noopener noreferrer\">Open the Jackett dashboard ↗</a> to manage more public indexers.</p><p class=\"dialog-note\">Only configured public indexers are queried. Private trackers are excluded. Sites may block requests or go offline; failures are shown, never replaced with sample results. This app stores no search history; upstream sites and Jackett may log or cache queries.</p></dialog>\n<dialog id=\"details-dialog\" aria-labelledby=\"details-name\"><div class=\"dialog-heading details-head\"><h2 id=\"details-name\">Torrent details</h2><button id=\"details-close\" type=\"button\" aria-label=\"Close torrent details\">✕</button></div><dl class=\"details-facts\" id=\"details-facts\"></dl><div class=\"details-about\" id=\"details-about\" hidden><img id=\"details-art\" alt=\"\" width=\"62\" height=\"93\"><p><strong id=\"details-about-name\"></strong><span id=\"details-about-meta\"></span></p></div><div class=\"details-actions\"><a class=\"primary\" id=\"details-magnet\" href=\"#\" hidden>Magnet ↗</a><button class=\"secondary\" id=\"details-copy\" type=\"button\" hidden>Copy magnet</button><a class=\"secondary\" id=\"details-torrent\" href=\"#\" hidden>.torrent ↓</a><a class=\"secondary\" id=\"details-site\" href=\"#\" target=\"_blank\" rel=\"noopener noreferrer\" hidden>Open on site ↗</a></div><ul class=\"details-sources\" id=\"details-sources\"></ul></dialog>\n<div id=\"toast\" role=\"status\" aria-live=\"polite\" hidden></div>\n</body>\n</html>\n";
const APP_JS = "\"use strict\";\n\nconst SORTS = [\"seeders-desc\", \"leechers-desc\", \"added-desc\", \"size-desc\", \"size-asc\", \"name-asc\"];\nconst CATEGORY_ORDER = [\"Movies\", \"TV\", \"Audio\", \"Books\", \"Games\", \"Software\", \"Other\"];\n\nfunction sortResults(rows, sort) {\n  const [field, direction] = sort.split(\"-\");\n  const sign = direction === \"asc\" ? 1 : -1;\n  const names = new Intl.Collator(undefined, {numeric: true, sensitivity: \"base\"});\n  return [...rows].sort((a, b) => {\n    if (field === \"name\") return names.compare(a.name, b.name) * sign;\n    const left = Number.isFinite(a[field]) ? a[field] : null;\n    const right = Number.isFinite(b[field]) ? b[field] : null;\n    if (left === null && right !== null) return 1;\n    if (right === null && left !== null) return -1;\n    return (left !== null && right !== null ? (left - right) * sign : 0) || names.compare(a.name, b.name);\n  });\n}\n\nfunction formatSize(bytes) {\n  if (!Number.isFinite(bytes) || bytes < 0) return \"—\";\n  if (bytes < 1024) return `${bytes} B`;\n  const units = [\"B\", \"KiB\", \"MiB\", \"GiB\", \"TiB\", \"PiB\", \"EiB\"];\n  const power = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1);\n  return `${(bytes / 1024 ** power).toFixed(1)} ${units[power]}`;\n}\n\nfunction filterResults(rows, source, seededOnly, category = \"all\") {\n  return rows.filter(row => (source === \"all\" || row.sources.some(item => item.id === source)) &&\n    (category === \"all\" || row.category === category) &&\n    (!seededOnly || (Number.isFinite(row.seeders) && row.seeders > 0)));\n}\n\n// Same semantics as the server: one row per info hash, best known stats, union of sources.\nfunction mergeRows(existing, incoming) {\n  const merged = existing.map(row => ({...row, sources: [...row.sources]}));\n  const byHash = new Map(merged.filter(row => row.hash).map(row => [row.hash, row]));\n  for (const row of incoming) {\n    const match = row.hash ? byHash.get(row.hash) : null;\n    if (!match) {\n      merged.push({...row, sources: [...row.sources]});\n      if (row.hash) byHash.set(row.hash, merged[merged.length - 1]);\n      continue;\n    }\n    for (const field of [\"seeders\", \"leechers\"]) {\n      const values = [match[field], row[field]].filter(Number.isFinite);\n      match[field] = values.length ? Math.max(...values) : null;\n    }\n    if (!Number.isFinite(match.size)) match.size = row.size;\n    if (Number.isFinite(row.added) && (!Number.isFinite(match.added) || row.added < match.added)) match.added = row.added;\n    match.magnet = match.magnet || row.magnet;\n    const categories = [match.category, row.category].filter(value => CATEGORY_ORDER.includes(value));\n    if (categories.length) match.category = categories.sort((a, b) => CATEGORY_ORDER.indexOf(a) - CATEGORY_ORDER.indexOf(b))[0];\n    for (const source of row.sources) if (!match.sources.some(item => item.id === source.id)) match.sources.push(source);\n  }\n  return merged;\n}\n\nfunction stateFromParams(params) {\n  const sort = params.get(\"sort\");\n  const category = params.get(\"category\");\n  return {\n    query: (params.get(\"q\") || \"\").slice(0, 200),\n    sort: SORTS.includes(sort) ? sort : \"seeders-desc\",\n    source: params.get(\"source\") || \"all\",\n    category: CATEGORY_ORDER.includes(category) ? category : \"all\",\n    seeded: params.get(\"seeded\") === \"1\",\n  };\n}\n\nfunction paramsFromState(state) {\n  const params = new URLSearchParams();\n  if (state.query) params.set(\"q\", state.query);\n  if (state.sort !== \"seeders-desc\") params.set(\"sort\", state.sort);\n  if (state.source && state.source !== \"all\") params.set(\"source\", state.source);\n  if (state.category && state.category !== \"all\") params.set(\"category\", state.category);\n  if (state.seeded) params.set(\"seeded\", \"1\");\n  return params;\n}\n\nfunction initialize() {\n  const $ = id => document.getElementById(id);\n  const node = (tag, text, className) => {\n    const element = document.createElement(tag);\n    if (text !== undefined) element.textContent = text;\n    if (className) element.className = className;\n    return element;\n  };\n  const link = (text, url, className) => {\n    const element = node(\"a\", text, className);\n    element.href = url;\n    if (!url.startsWith(\"magnet:\")) {\n      element.target = \"_blank\";\n      element.rel = \"noopener noreferrer\";\n    }\n    return element;\n  };\n  let rows = [], sources = [], busy = false, searched = false, visible = 100, toastTimer, currentTitle = null;\n  let backend = {connected: false, error: null, url: \"http://127.0.0.1:9117\", setupIssues: []};\n  const announce = text => { $(\"status-message\").textContent = text; };\n  const toast = text => {\n    $(\"toast\").textContent = text;\n    $(\"toast\").hidden = false;\n    clearTimeout(toastTimer);\n    toastTimer = setTimeout(() => { $(\"toast\").hidden = true; }, 3000);\n  };\n\n  // Clipboard permission is refused in some browsers/tabs, so fall back to the old\n  // selection trick before telling the user to copy the link by hand.\n  async function copyText(text) {\n    try {\n      await navigator.clipboard.writeText(text);\n      return true;\n    } catch {\n      const area = node(\"textarea\");\n      area.value = text;\n      area.setAttribute(\"readonly\", \"\");\n      area.style.position = \"fixed\";\n      area.style.opacity = \"0\";\n      document.body.append(area);\n      area.select();\n      let copied = false;\n      try {\n        copied = document.execCommand(\"copy\");\n      } catch {\n        copied = false;\n      }\n      area.remove();\n      return copied;\n    }\n  }\n  function showConnections(backend) {\n    const extra = sources.filter(source => !source.direct).length;\n    $(\"search-hint\").textContent = `${sources.length} public sources · parallel search · no private trackers`;\n    $(\"connection-summary\").textContent = `${sources.length} sources ready to query: 2 direct connections and ${extra} configured public Jackett indexers. Readiness is not a guarantee of site availability.`;\n    $(\"coverage\").hidden = !backend.error;\n    $(\"coverage\").classList.toggle(\"warning\", Boolean(backend.error));\n    $(\"coverage-text\").textContent = backend.error || \"\";\n    for (const id of [\"backend-link\", \"dialog-backend-link\"]) $(id).href = backend.url;\n    $(\"connection-list\").replaceChildren(...sources.map(source => link(source.name, source.url, \"source-pill\")));\n  }\n\n  function showSources(statuses, loading = false) {\n    $(\"source-status\").replaceChildren(...statuses.map(source => {\n      const pill = node(\"span\", undefined, `source-pill ${loading ? \"loading\" : source.status || \"idle\"}`);\n      pill.append(node(\"span\", undefined, \"dot\"), node(\"span\", source.name));\n      if (source.status === \"ok\" && !loading) pill.append(node(\"span\", source.count.toLocaleString()));\n      pill.title = loading ? \"Searching…\" : source.error || (source.status === \"ok\" ? `${source.count} results in ${source.elapsed}s` : `Ready to search (${source.direct ? \"direct API/RSS\" : \"Jackett\"})`);\n      return pill;\n    }));\n  }\n\n  function showErrors(statuses, current) {\n    const failed = statuses.filter(source => source.status === \"error\");\n    const failures = failed.map(source => `${source.name}: ${source.error}`);\n    if (current.error) failures.push(current.error);\n    for (const issue of current.setupIssues || []) failures.push(`Setup — ${issue.name}: ${issue.error}`);\n    $(\"errors\").hidden = !failures.length;\n    $(\"retry-button\").hidden = !failed.length;\n    $(\"error-summary\").textContent = `${failures.length} source/connection issue${failures.length === 1 ? \"\" : \"s\"} — view details`;\n    $(\"error-list\").replaceChildren(...failures.map(message => node(\"li\", message)));\n  }\n\n  const readControls = () => ({\n    query: $(\"query\").value.trim(), sort: $(\"sort\").value, source: $(\"source-filter\").value,\n    category: $(\"category-filter\").value, seeded: $(\"seeded-only\").checked,\n  });\n\n  function applyControls(state) {\n    $(\"query\").value = state.query;\n    $(\"sort\").value = SORTS.includes(state.sort) ? state.sort : \"seeders-desc\";\n    $(\"seeded-only\").checked = Boolean(state.seeded);\n    for (const [id, value] of [[\"source-filter\", state.source], [\"category-filter\", state.category]]) {\n      if ([...$(id).options].some(option => option.value === value)) $(id).value = value;\n    }\n  }\n\n  function syncUrl(state) {\n    const params = paramsFromState(state);\n    history.replaceState(null, \"\", params.toString() ? `/?${params}` : \"/\");\n  }\n\n  function age(seconds) {\n    if (!Number.isFinite(seconds)) return \"—\";\n    const days = Math.floor((Date.now() / 1000 - seconds) / 86400);\n    if (days < 0) return new Date(seconds * 1000).toLocaleDateString();\n    if (!days) return \"Today\";\n    return days < 365 ? `${days}d ago` : `${Math.floor(days / 365)}y ago`;\n  }\n\n  function tableRow(row) {\n    const tr = node(\"tr\");\n    const nameCell = node(\"td\", undefined, \"name-cell\");\n    const nameLink = row.sources.find(source => source.url);\n    const nameButton = node(\"button\", row.name, \"torrent-name\");\n    nameButton.type = \"button\";\n    nameButton.title = \"Show details, magnet and .torrent file\";\n    nameButton.addEventListener(\"click\", () => showDetails(row));\n    nameCell.append(nameButton);\n    const meta = node(\"div\", undefined, \"torrent-meta\");\n    for (const source of row.sources) meta.append(source.url ? link(source.name, source.url) : node(\"span\", source.name));\n    nameCell.append(meta);\n    tr.append(nameCell);\n    tr.append(node(\"td\", formatSize(row.size), `numeric ${row.size === null ? \"unknown\" : \"\"}`));\n    tr.lastChild.dataset.label = \"Size\";\n    for (const field of [\"seeders\", \"leechers\"]) {\n      const known = Number.isFinite(row[field]);\n      const cell = node(\"td\", known ? row[field].toLocaleString() : \"—\", `numeric ${known ? field === \"seeders\" ? \"seeds\" : \"\" : \"unknown\"}`);\n      cell.title = known ? \"Source-reported; not independently verified\" : \"Not reported; not the same as zero\";\n      cell.dataset.label = field === \"seeders\" ? \"Seeds\" : \"Leeches\";\n      tr.append(cell);\n    }\n    const added = node(\"td\", age(row.added), \"age\");\n    added.dataset.label = \"Added\";\n    if (Number.isFinite(row.added)) added.title = new Date(row.added * 1000).toLocaleString();\n    tr.append(added);\n    const actions = node(\"td\", undefined, \"actions\");\n    if (row.magnet && row.magnet.startsWith(\"magnet:?\")) {\n      const magnet = link(\"Magnet ↗\", row.magnet, \"magnet-button\");\n      magnet.title = \"Open in your torrent client (does nothing if none is installed — use ⧉ to copy)\";\n      magnet.addEventListener(\"click\", () => {\n        copyText(row.magnet).then(copied => { if (copied) toast(\"Magnet copied — handing it to your torrent client\"); });\n      });\n      actions.append(magnet);\n      const copy = node(\"button\", \"⧉\", \"copy-button\");\n      copy.type = \"button\";\n      copy.title = \"Copy magnet link\";\n      copy.setAttribute(\"aria-label\", `Copy magnet link for ${row.name}`);\n      copy.addEventListener(\"click\", async () => {\n        if (await copyText(row.magnet)) toast(\"Magnet link copied\");\n        else toast(\"This browser blocks clipboard access — right-click Magnet ↗ and copy the link address.\");\n      });\n      actions.append(copy);\n    } else if (nameLink) {\n      actions.append(link(\"Source ↗\", nameLink.url, \"magnet-button\"));\n    } else {\n      actions.append(node(\"span\", \"—\", \"unknown\"));\n    }\n    tr.append(actions);\n    return tr;\n  }\n\n  function showTitle(info) {\n    const card = $(\"title-card\");\n    currentTitle = info && info.name ? info : null;\n    if (!info || !info.name) {\n      card.hidden = true;\n      return;\n    }\n    $(\"title-kind\").textContent = info.kind || \"Title\";\n    $(\"title-name\").textContent = info.name;\n    $(\"title-meta\").textContent = [info.year, info.minutes ? `${info.minutes} min` : \"\", info.rated, info.genre]\n      .filter(Boolean).join(\" · \");\n    const blurb = $(\"title-blurb\");\n    blurb.textContent = info.blurb || \"\";\n    blurb.hidden = !info.blurb;\n    const art = $(\"title-art\");\n    art.hidden = !info.art;\n    if (info.art) {\n      art.src = info.art;\n      art.alt = `${info.name} artwork`;\n    } else {\n      art.removeAttribute(\"src\");\n    }\n    const link = $(\"title-link\");\n    link.hidden = !info.link;\n    if (info.link) link.href = info.link;\n    card.hidden = false;\n  }\n\n  // Clicking a name opens this instead of leaving the page: the row already has\n  // the magnet, the metadata and (for most sources) a direct .torrent URL.\n  function showDetails(row) {\n    $(\"details-name\").textContent = row.name;\n    const facts = [\n      [\"Category\", row.category || \"—\"],\n      [\"Size\", formatSize(row.size)],\n      [\"Seeders\", Number.isFinite(row.seeders) ? row.seeders.toLocaleString() : \"—\"],\n      [\"Leechers\", Number.isFinite(row.leechers) ? row.leechers.toLocaleString() : \"—\"],\n      [\"Added\", Number.isFinite(row.added) ? new Date(row.added * 1000).toLocaleString() : \"—\"],\n      [\"Info hash\", row.hash || \"—\"],\n    ];\n    $(\"details-facts\").replaceChildren(...facts.flatMap(([label, value]) => [node(\"dt\", label), node(\"dd\", String(value))]));\n    const magnet = row.magnet && row.magnet.startsWith(\"magnet:?\") ? row.magnet : null;\n    const site = row.sources.find(source => source.url);\n    const magnetLink = $(\"details-magnet\"), copy = $(\"details-copy\");\n    const torrent = $(\"details-torrent\"), siteLink = $(\"details-site\");\n    magnetLink.hidden = !magnet;\n    copy.hidden = !magnet;\n    if (magnet) {\n      magnetLink.href = magnet;\n      copy.onclick = async () => {\n        if (await copyText(magnet)) toast(\"Magnet link copied\");\n        else toast(\"This browser blocks clipboard access — right-click Magnet ↗ and copy the link address.\");\n      };\n    }\n    torrent.hidden = !row.torrent;\n    if (row.torrent) torrent.href = row.torrent;\n    siteLink.hidden = !site;\n    if (site) {\n      siteLink.href = site.url;\n      siteLink.textContent = `Open on ${site.name} ↗`;\n    }\n    $(\"details-sources\").replaceChildren(...row.sources.map(source => {\n      const item = node(\"li\");\n      item.append(source.url ? link(source.name, source.url) : node(\"span\", source.name));\n      return item;\n    }));\n    const about = $(\"details-about\");\n    about.hidden = !currentTitle;\n    if (currentTitle) {\n      $(\"details-about-name\").textContent = currentTitle.name;\n      $(\"details-about-meta\").textContent = [currentTitle.year, currentTitle.rated, currentTitle.genre,\n        currentTitle.minutes ? `${currentTitle.minutes} min` : \"\"].filter(Boolean).join(\" · \");\n      const art = $(\"details-art\");\n      art.hidden = !currentTitle.art;\n      if (currentTitle.art) {\n        art.src = currentTitle.art;\n        art.alt = `${currentTitle.name} artwork`;\n      } else {\n        art.removeAttribute(\"src\");\n      }\n    }\n    $(\"details-dialog\").showModal();\n  }\n\n  function render() {\n    const filtered = filterResults(rows, $(\"source-filter\").value, $(\"seeded-only\").checked, $(\"category-filter\").value);\n    const ordered = sortResults(filtered, $(\"sort\").value);\n    $(\"result-rows\").replaceChildren(...ordered.slice(0, visible).map(tableRow));\n    $(\"result-count\").textContent = `${filtered.length.toLocaleString()} result${filtered.length === 1 ? \"\" : \"s\"}`;\n    $(\"results-table\").hidden = !filtered.length;\n    $(\"table-foot\").hidden = !filtered.length;\n    $(\"empty-state\").hidden = Boolean(filtered.length);\n    $(\"examples\").hidden = searched;\n    $(\"show-more\").hidden = visible >= filtered.length;\n    $(\"showing\").textContent = `Showing ${Math.min(visible, filtered.length).toLocaleString()} of ${filtered.length.toLocaleString()} · — means unreported · retrieved results only`;\n    if (!filtered.length) {\n      const allFailed = sources.length && sources.every(source => source.status === \"error\");\n      $(\"empty-title\").textContent = rows.length ? \"No results match these filters\" : allFailed ? \"The sources couldn't be reached\" : \"No matching torrents returned\";\n      $(\"empty-message\").textContent = rows.length ? \"Try another source or switch off “Has seeders”.\" : allFailed ? \"Check the source errors below. No sample or invented results are shown.\" : \"Try fewer keywords. Some sites may be unavailable or only return a limited result window.\";\n    }\n  }\n\n  function updateFilters() {\n    const available = new Map();\n    for (const row of rows) for (const source of row.sources) available.set(source.id, source.name);\n    $(\"source-filter\").replaceChildren(node(\"option\", \"All sources\"));\n    $(\"source-filter\").firstChild.value = \"all\";\n    for (const [id, name] of [...available].sort((a, b) => a[1].localeCompare(b[1]))) {\n      const option = node(\"option\", name);\n      option.value = id;\n      $(\"source-filter\").append(option);\n    }\n  }\n\n  function updateCategories() {\n    const available = new Set(rows.map(row => row.category).filter(value => CATEGORY_ORDER.includes(value)));\n    $(\"category-filter\").replaceChildren(node(\"option\", \"All categories\"));\n    $(\"category-filter\").firstChild.value = \"all\";\n    for (const name of CATEGORY_ORDER.filter(name => available.has(name))) {\n      const option = node(\"option\", name);\n      option.value = name;\n      $(\"category-filter\").append(option);\n    }\n  }\n\n  async function retryFailed() {\n    const failed = sources.filter(source => source.status === \"error\").map(source => source.id);\n    if (!failed.length || busy) return;\n    const state = readControls(); // Keep the filters across the option rebuilds below.\n    busy = true;\n    $(\"retry-button\").disabled = true;\n    $(\"retry-button\").textContent = \"Retrying…\";\n    announce(`Retrying ${failed.length} sources.`);\n    try {\n      const params = new URLSearchParams({q: $(\"query\").value.trim(), sources: failed.join(\",\")});\n      const response = await fetch(`/api/search?${params}`, {signal: AbortSignal.timeout(120000)});\n      const payload = await response.json();\n      if (!response.ok) throw new Error(payload.error || `Retry failed (HTTP ${response.status}).`);\n      const retried = new Map(payload.sources.map(source => [source.id, source]));\n      sources = sources.map(source => retried.get(source.id) || source);\n      backend = payload.backend;\n      rows = mergeRows(rows, payload.results);\n      showSources(sources);\n      showErrors(sources, backend);\n      updateFilters();\n      updateCategories();\n      visible = 100;\n      applyControls(state);\n      render();\n      syncUrl(state);\n      announce(`${rows.length} results after retrying ${failed.length} sources.`);\n    } catch (error) {\n      toast(error.message);\n    } finally {\n      busy = false;\n      $(\"retry-button\").disabled = false;\n      $(\"retry-button\").textContent = \"Retry failed sources\";\n    }\n  }\n\n  async function runSearch(query, state = null) {\n    if (busy) return;\n    query = query.trim();\n    if (query.length < 2 || query.length > 200) return;\n    if (state) applyControls({...state, query});\n    const requested = {...(state || readControls()), query}; // Filters for this search, kept through the URL.\n    busy = true;\n    searched = true;\n    visible = 100;\n    $(\"query\").value = query;\n    $(\"search-button\").disabled = true;\n    $(\"search-button\").textContent = \"Searching…\";\n    $(\"results-title\").textContent = `Results for “${query}”`;\n    $(\"result-count\").textContent = \"Searching\";\n    $(\"elapsed\").textContent = \"Sites queried in parallel\";\n    for (const id of [\"empty-state\", \"results-table\", \"toolbar\", \"table-foot\", \"errors\", \"title-card\"]) $(id).hidden = true;\n    if ($(\"details-dialog\").open) $(\"details-dialog\").close();\n    $(\"loading-state\").hidden = false;\n    document.querySelector(\".results-area\").setAttribute(\"aria-busy\", \"true\");\n    showSources(sources, true);\n    announce(`Searching ${sources.length} public sources for ${query}.`);\n    syncUrl(requested);\n    try {\n      // ponytail: one response per search; stream per-source results if waiting becomes a problem.\n      const response = await fetch(`/api/search?${new URLSearchParams({q: query})}`, {signal: AbortSignal.timeout(120000)});\n      const payload = await response.json();\n      if (!response.ok) throw new Error(payload.error || `Search failed (HTTP ${response.status}).`);\n      rows = payload.results;\n      sources = payload.sources;\n      backend = payload.backend;\n      showConnections(payload.backend);\n      showSources(sources);\n      showErrors(sources, payload.backend);\n      showTitle(payload.title);\n      updateFilters();\n      updateCategories();\n      applyControls(requested); // Now that both selectors have their options.\n      syncUrl(readControls()); // Drop a saved filter the results cannot match, so the URL never lies.\n      $(\"toolbar\").hidden = !rows.length;\n      const duplicates = payload.rawCount - rows.length;\n      $(\"elapsed\").textContent = `${payload.elapsed}s${duplicates ? ` · ${duplicates} duplicates merged` : \"\"}`;\n      render();\n      const failed = sources.filter(source => source.status === \"error\").length;\n      announce(`${rows.length} results returned. ${failed} source${failed === 1 ? \"\" : \"s\"} failed.`);\n    } catch (error) {\n      rows = [];\n      $(\"empty-state\").hidden = false;\n      $(\"examples\").hidden = true;\n      $(\"empty-title\").textContent = \"Search couldn't finish\";\n      $(\"empty-message\").textContent = error.name === \"TimeoutError\" ? \"The search timed out. Pending source requests may still be finishing; try again shortly.\" : error.message;\n      $(\"result-count\").textContent = \"Failed\";\n      $(\"elapsed\").textContent = \"\";\n      showSources(sources.map(source => ({...source, status: \"idle\"})));\n      announce($(\"empty-message\").textContent);\n    } finally {\n      busy = false;\n      $(\"loading-state\").hidden = true;\n      $(\"search-button\").disabled = false;\n      $(\"search-button\").textContent = \"Search\";\n      document.querySelector(\".results-area\").setAttribute(\"aria-busy\", \"false\");\n    }\n  }\n\n  $(\"search-form\").addEventListener(\"submit\", event => { event.preventDefault(); runSearch($(\"query\").value, readControls()); });\n  for (const button of document.querySelectorAll(\"[data-query]\")) button.addEventListener(\"click\", () => runSearch(button.dataset.query, readControls()));\n  for (const id of [\"source-filter\", \"seeded-only\", \"sort\", \"category-filter\"]) $(id).addEventListener(\"change\", () => { visible = 100; render(); syncUrl(readControls()); });\n  $(\"retry-button\").addEventListener(\"click\", retryFailed);\n  window.addEventListener(\"popstate\", () => {\n    const state = stateFromParams(new URLSearchParams(location.search));\n    applyControls(state);\n    if (state.query.length >= 2) runSearch(state.query, state); else render();\n  });\n  $(\"show-more\").addEventListener(\"click\", () => { visible += 100; render(); });\n  $(\"sources-button\").addEventListener(\"click\", () => $(\"sources-dialog\").showModal());\n  $(\"close-dialog\").addEventListener(\"click\", () => $(\"sources-dialog\").close());\n  $(\"details-close\").addEventListener(\"click\", () => $(\"details-dialog\").close());\n  document.addEventListener(\"keydown\", event => {\n    if (event.key === \"/\" && !event.ctrlKey && !event.metaKey && !event.altKey && !$(\"sources-dialog\").open &&\n        !$(\"details-dialog\").open &&\n        ![\"INPUT\", \"TEXTAREA\", \"SELECT\"].includes(document.activeElement.tagName) && !document.activeElement.isContentEditable) {\n      event.preventDefault();\n      $(\"query\").focus();\n    }\n  });\n  const initial = stateFromParams(new URLSearchParams(location.search));\n  if (initial.query.length >= 2) runSearch(initial.query, initial);\n  else if (initial.sort !== \"seeders-desc\" || initial.seeded || initial.source !== \"all\" || initial.category !== \"all\") applyControls(initial);\n  fetch(\"/api/status\", {signal: AbortSignal.timeout(10000)}).then(async response => {\n    const payload = await response.json();\n    if (!response.ok) throw new Error(payload.error || \"Could not check sources.\");\n    if (searched) return; // A late startup check must not overwrite an actual search.\n    sources = payload.sources;\n    showConnections(payload.backend);\n    showSources(sources);\n    showErrors(sources, payload.backend);\n  }).catch(error => {\n    if (searched) return;\n    $(\"search-hint\").textContent = \"Source check unavailable — you can still try a search.\";\n    $(\"coverage\").hidden = false;\n    $(\"coverage\").classList.add(\"warning\");\n    $(\"coverage-text\").textContent = error.message;\n  });\n}\n\nif (typeof document !== \"undefined\") initialize();\nelse {\n  // Runnable check: node app.js. Unknown counts sort last even in ascending order.\n  const assert = require(\"node:assert/strict\");\n  const rows = [\n    {name: \"Unknown\", seeders: null, size: null, sources: [{id: \"a\"}]},\n    {name: \"Zero\", seeders: 0, size: 0, sources: [{id: \"b\"}]},\n    {name: \"Many\", seeders: 20, size: 1024, sources: [{id: \"a\"}, {id: \"b\"}]},\n  ];\n  assert.deepEqual(sortResults(rows, \"seeders-desc\").map(row => row.name), [\"Many\", \"Zero\", \"Unknown\"]);\n  assert.deepEqual(sortResults(rows, \"size-asc\").map(row => row.name), [\"Zero\", \"Many\", \"Unknown\"]);\n  assert.deepEqual(filterResults(rows, \"a\", true).map(row => row.name), [\"Many\"]);\n  assert.deepEqual(filterResults(rows.map((row, i) => ({...row, category: [\"Movies\", \"Other\", \"TV\"][i]})), \"all\", false, \"Movies\").map(row => row.name), [\"Unknown\"]);\n  const merged = mergeRows(\n    [{hash: \"h1\", name: \"A\", size: 10, seeders: 5, leechers: 1, added: 200, magnet: null, category: \"Other\", sources: [{id: \"a\", name: \"A\"}]}],\n    [\n      {hash: \"h1\", name: \"A\", size: 12, seeders: 9, leechers: null, added: 100, magnet: \"magnet:?xt=urn:btih:h1\", category: \"Movies\", sources: [{id: \"b\", name: \"B\"}]},\n      {hash: null, name: \"Hashless\", size: null, seeders: null, leechers: null, added: null, magnet: null, category: null, sources: [{id: \"a\", name: \"A\"}]},\n    ],\n  );\n  assert.equal(merged.length, 2);\n  assert.deepEqual([merged[0].seeders, merged[0].leechers, merged[0].added, merged[0].size, merged[0].category, merged[0].sources.length], [9, 1, 100, 10, \"Movies\", 2]);\n  const params = paramsFromState({query: \"ubuntu\", sort: \"size-asc\", source: \"a\", category: \"TV\", seeded: true});\n  assert.equal(params.toString(), \"q=ubuntu&sort=size-asc&source=a&category=TV&seeded=1\");\n  assert.deepEqual(stateFromParams(params), {query: \"ubuntu\", sort: \"size-asc\", source: \"a\", category: \"TV\", seeded: true});\n  assert.deepEqual(stateFromParams(new URLSearchParams(\"sort=bogus&category=bogus\")), {query: \"\", sort: \"seeders-desc\", source: \"all\", category: \"all\", seeded: false});\n  assert.equal(formatSize(null), \"—\");\n  assert.equal(formatSize(1024 ** 3), \"1.0 GiB\");\n  assert.equal(rows[0].name, \"Unknown\");\n  console.log(\"UI sort/filter/size checks passed.\");\n}\n\n\n";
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

function safeHttp(value) {
  const text = typeof value === "string" ? value.trim() : "";
  return /^https?:\/\/[^\s"'<>]+$/i.test(text) ? text : null;
}

function result(source, name, size, seeders, leechers, added, digest, magnet, details, bucket, torrent) {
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
    torrent: safeHttp(torrent),
    sources: [{id: source.id, name: source.name, url: safeHttp(details) || source.url}],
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
    match.torrent = match.torrent || row.torrent;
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
        torrent.date_uploaded_unix, torrent.hash, null, movie.url, "Movies", torrent.url);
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
      category(`${doc.mediatype || ""} ${doc.title || ""}`),
      doc.identifier ? `https://archive.org/download/${encodeURIComponent(String(doc.identifier))}/${encodeURIComponent(String(doc.identifier))}_archive.torrent` : null);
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



