# Swarm — unified torrent search

One search bar, parallel public-site searches, seed/leech/size/date/name sorting, source and category filters, hash deduplication and magnet links. No framework, package install or database for the app: Python 3.10+ and browser-native HTML/CSS/JavaScript. On narrow screens each result becomes a labelled card instead of a table row.

Search state travels in the URL (`/?q=ubuntu&sort=size-asc&category=Movies`), so refresh, back/forward and sharing a tab keep the query and filters. When sources fail, **Retry failed sources** re-queries only those sources and merges new hits without re-running the whole search. Each source request has an 18-second deadline; a slow or blocked site cannot stall a search indefinitely.

A title card sits above the results when the query names a film or series: poster, year, runtime, age rating, genre, a short synopsis and a **Where to watch** link. It comes from Apple's keyless iTunes Search API (no account, no key, nothing stored) and is best-effort — if it finds nothing, or is slow, the torrent results still render exactly as before.

Clicking a result **name** opens a detail card in place instead of leaving the page: size, seeds, leeches, date, info hash, the title metadata above, a **Magnet** button, **Copy magnet**, a **.torrent** download when the source publishes one (YTS and Internet Archive do), and one link per source so the site is one deliberate click away rather than a surprise jump.

## Start on Windows

From this folder in a normal terminal:

```powershell
python run.py
```

Open **http://127.0.0.1:8787**. **Ctrl+C** stops the app and the Jackett instance it started. To change the UI port, use `python run.py --port 8788`.

The first launch downloads official **Jackett v0.25.34** (~60 MB), verifies GitHub's SHA-256 digest and configures the selected public adapters. Subsequent launches reuse it. No installer, Windows service or administrator registration is used. Both processes listen only on loopback; Jackett's response-buffer temporary files stay in its app-local data folder.

Restricted Windows execution sandboxes can block Jackett's HTTPS credential access (`No credentials are available in the security package`). Use a normal terminal or approve the launcher's wider process access in DSH. **Do not disable TLS verification.**

## Sources

Default selection: The Pirate Bay, Nyaa, 1337x, LimeTorrents, Torrent Downloads, EZTV, YTS, TheRARBG, Knaben, RuTor, Torrents.csv, TorrentGalaxyClone, Internet Archive and LinuxTracker.

- Pirate Bay's API and Nyaa's RSS work directly; other sources use [Jackett's maintained adapters](https://github.com/Jackett/Jackett).
- **BTDIG** (`btdig.com`) is also queried directly. It crawls the DHT, so it finds old and rare torrents, but it publishes no seeder/leecher counts — those rows show `—` and sort last.
- **YTS** (`yts.bz`) and **Internet Archive** are queried directly too, so they work with no backend at all. YTS is movies only and lists one torrent per quality with its real seeder count; Internet Archive publishes an infohash per item but no swarm counts, so those rows also show `—`.
- **BT4G cannot be added**: it answers HTTP 403 to every non-browser client (Python, Node, Jackett and the Cloudflare edge all included) and only serves a real Chrome, so it cannot be an indexer.
- Use **Sources → Open the Jackett dashboard**, or **http://127.0.0.1:9117**, to add/remove public indexers or retry failed setup. Existing selections are not overwritten on restart.
- Only **configured public** indexers are queried. Private and semi-private trackers are excluded. “Configured” does not mean reachable: blocked/offline sites and failed setup are reported individually, without discarding other sites' results.
- Original RARBG and TorrentGalaxy are not represented as live original sites; replacement/clone adapters are labelled separately.

## Honest results

Identical info hashes merge; names alone never do. Seed/leech counts take the highest report for that swarm, **not the sum**. Unknown stats appear as `—` and sort last; zero remains zero. Known synthetic adapter counts/dates are suppressed. Dates and counts are source-reported, not independently verified; Nyaa's displayed sizes are rounded upstream. Sorting covers retrieved results, not every item in each site's entire index. Categories are inferred from each source's category text (Jackett `CategoryDesc`, Pirate Bay codes, Nyaa categories), so a few items land in **Other** or a neighbouring bucket.

The app renders untrusted titles as text, keeps Jackett's API key on the server, rejects cross-origin access and serves only its own static files. It stores no search history, but **Jackett/upstream sites can log or cache queries**. Local backend configuration contains secrets: do not share `.jackett-data` or sync it publicly. Only download content you have the right to use.

## Use an existing Jackett

The launcher does not reconfigure an existing service on port 9117, and refuses a portable launch if legacy AppData Jackett configuration could be migrated. Supply your existing backend's API key server-side:

```powershell
$env:JACKETT_URL = 'http://127.0.0.1:9117'
$env:JACKETT_API_KEY = '<your key>'
python server.py
```

## Host it anywhere

`server.py` is plain Python 3.10+ with no dependencies, so it also runs on Linux, in a container or on an Android phone running [HomeDroid](https://homedroid.seltiv.com/).

```sh
PORT=8787 SWARM_BIND=127.0.0.1 SWARM_PUBLIC_HOSTS='*.trycloudflare.com' \
PROWLARR_URL=http://127.0.0.1:9696 PROWLARR_API_KEY='<key>' python3 server.py
```

- `PORT` / `SWARM_BIND` — port and bind address (default loopback:8787). A tunnel on the same machine only needs loopback; another container or host needs `0.0.0.0`.
- `SWARM_PUBLIC_HOSTS` — comma-separated public hostnames, `*.example.com` wildcards allowed. Requests with any other Host/Origin are rejected, so list the hostname your tunnel serves.
- `PROWLARR_URL` / `PROWLARR_API_KEY` — use [Prowlarr](https://prowlarr.com/) as the indexer backend instead of Jackett; the key is on its Settings → General page. Enabled torrent indexers become sources automatically; disabled ones, and sites already searched directly (The Pirate Bay, Nyaa), are skipped. Jackett still wins when both are configured.

On a phone: install HomeDroid, add the Prowlarr app there and enable public indexers in its dashboard, deploy this repo as a **Python** deployment with start command `python3 server.py`, then publish that port with HomeDroid's Cloudflare Tunnel module and put the tunnel hostname in `SWARM_PUBLIC_HOSTS`.

Without either backend, a copy still searches The Pirate Bay, Nyaa, BTDIG, YTS and Internet Archive directly and the UI says exactly that.

## Public copy on Cloudflare Workers

**https://swarm-search.arnobanindobiswas.workers.dev** — the same UI running on Cloudflare's free Workers tier with no server of ours involved. It queries [Knaben](https://knaben.org/), The Pirate Bay, Nyaa, Torrents.csv, [YTS](https://yts.bz/) and Internet Archive straight from the edge, so there is no Jackett and no Prowlarr to configure. Knaben is an aggregator that indexes roughly a dozen trackers (The Pirate Bay, 1337x, RARBG mirrors, TorrentGalaxy, LimeTorrents and more) behind one JSON API, which is how a Worker reaches sites it could not scrape itself. Shared Cloudflare egress is rate-limited by some of these APIs, so a source can fail on a given query (TPB and Nyaa are the usual ones); the UI reports that failure honestly instead of hiding it, and a retry usually recovers.

`cloudflare-worker.js` is the deployed Worker in one file: the whole UI inlined plus the six adapters, so a single upload is all it needs. It is generated from `index.html` + `app.js` + the adapter module (Knaben, Pirate Bay, Nyaa, Torrents.csv, YTS, Internet Archive) — regenerate by re-inlining those files after a UI change, then:

```powershell
npx wrangler deploy cloudflare-worker.js --name swarm-search --no-bundle
```

or paste it into the dashboard (Workers & Pages → Create → Upload your static files drops the UI in as assets; the script form is what `/api/*` needs). No secret is stored in the Worker: it holds no keys and talks only to those four public APIs.

## Checks

Offline checks do not query external sites or show their fixtures in the app:

```powershell
python check.py
node app.js
```


