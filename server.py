"""Local torrent metasearch. Python 3.10+, standard library only."""
import argparse
import base64
from concurrent.futures import ThreadPoolExecutor, as_completed
from datetime import datetime, timezone
from email.utils import parsedate_to_datetime
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
import html
import json
import os
from pathlib import Path
import re
import threading
import time
import urllib.error
from urllib.parse import parse_qs, quote, urlencode, urlsplit
import urllib.request
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parent
NYAA = "https://nyaa.si/xmlns/nyaa"
DIRECT = [
    {"id": "thepiratebay", "name": "The Pirate Bay", "url": "https://thepiratebay.org", "direct": True},
    {"id": "nyaasi", "name": "Nyaa", "url": "https://nyaa.si", "direct": True},
    {"id": "btdig", "name": "BTDIG", "url": "https://btdig.com", "direct": True},
    {"id": "yts", "name": "YTS", "url": "https://yts.bz", "direct": True},
    {"id": "archive", "name": "Internet Archive", "url": "https://archive.org", "direct": True},
]
# ponytail: two simultaneous local searches; use per-user limits if this becomes a shared service.
SEARCH_SLOTS = threading.BoundedSemaphore(2)
# Extra names allowed in Host/Origin when a reverse proxy or tunnel serves the page.
# Wildcards are suffix matches, e.g. *.trycloudflare.com.
PUBLIC_HOSTS = [item.strip().lower() for item in os.environ.get("SWARM_PUBLIC_HOSTS", "").split(",") if item.strip()]


def host_allowed(value):
    """Loopback, or a host named in SWARM_PUBLIC_HOSTS, may talk to the page."""
    name = (urlsplit(("//" + str(value or "").strip()) if "//" not in str(value or "") else str(value)).hostname or "").lower()
    if name in ("127.0.0.1", "localhost", "::1"):
        return True
    return any(name == entry or (entry.startswith("*.") and name.endswith(entry[1:])) for entry in PUBLIC_HOSTS)


def number(value):
    if isinstance(value, bool) or not re.fullmatch(r"\d+", str(value)):
        return None
    value = int(value)
    return value if value <= 2**63 - 1 else None


def info_hash(value):
    value = str(value or "").strip()
    if re.fullmatch(r"[a-fA-F0-9]{40}", value):
        return value.lower() if set(value) != {"0"} else None
    if re.fullmatch(r"[A-Z2-7]{32}", value.upper()):
        decoded = base64.b32decode(value.upper()).hex()
        return decoded if set(decoded) != {"0"} else None
    return None


def safe_url(value):
    value = str(value or "")
    if len(value) > 4096 or any(ord(c) < 32 for c in value):
        return None
    try:
        parsed = urlsplit(value)
        if parsed.scheme not in ("http", "https") or not parsed.hostname or parsed.username or parsed.password:
            return None
        if any(key.lower() in ("apikey", "passkey") for key in parse_qs(parsed.query)):
            return None  # Backend credentials never go to the page.
        return value
    except ValueError:
        return None


def magnet_info(value):
    value = str(value or "")
    if len(value) > 8192 or any(ord(c) < 32 for c in value):
        return None, None
    try:
        parsed = urlsplit(value)
    except ValueError:
        return None, None
    if parsed.scheme != "magnet":
        return None, None
    for xt in parse_qs(parsed.query).get("xt", []):
        if xt.lower().startswith("urn:btih:"):
            digest = info_hash(xt[9:])
            if digest:
                return value, digest
    return None, None


def timestamp(value):
    numeric = number(value)
    if numeric is not None:
        return numeric if 0 < numeric <= 253402300799 else None
    try:
        text = str(value or "")
        date = datetime.fromisoformat(text.replace("Z", "+00:00")) if re.match(r"^\d{4}-", text) else parsedate_to_datetime(text)
        seconds = int(date.replace(tzinfo=timezone.utc).timestamp()) if date.tzinfo is None else int(date.timestamp())
        return seconds if seconds > 0 else None
    except (ValueError, TypeError, OverflowError, OSError, AttributeError):
        return None


CATEGORY_ORDER = ("Movies", "TV", "Audio", "Books", "Games", "Software", "Other")
# Torznab-derived category text from Jackett ("Movies/HD", "PC/Windows") and Nyaa ("Anime", "Software").
CATEGORY_WORDS = (
    ("Movies", r"movie|film|anime|video|dvd|blu-?ray|uhd"),
    ("TV", r"\btv\b|television|series|episode|sport"),
    ("Audio", r"audio|music|mp3|flac|lossless"),
    ("Books", r"book|ebook|comic|magazine|literature"),
    ("Games", r"console|game"),
    ("Software", r"\bpc\b|software|application|windows|mac\b|linux|mobile|android|app\b"),
)


def category(text):
    text = str(text or "").strip().lower()
    if not text:
        return None
    for name, words in CATEGORY_WORDS:
        if re.search(words, text):
            return name
    return "Other"


def result(source, name, size=None, seeders=None, leechers=None, added=None, digest=None, magnet=None, details=None, bucket=None, torrent=None):
    if not isinstance(name, str) or not name.strip():
        return None
    magnet, magnet_hash = magnet_info(magnet)
    digest = magnet_hash or info_hash(digest)
    if digest and not magnet:
        magnet = "magnet:?xt=urn:btih:" + digest + "&dn=" + quote(name)
    return {
        "name": name.strip()[:1024], "size": number(size), "seeders": number(seeders),
        "leechers": number(leechers), "added": timestamp(added), "hash": digest, "magnet": magnet,
        "torrent": safe_url(torrent),
        "category": bucket if bucket in CATEGORY_ORDER else None,
        "sources": [{"id": source["id"], "name": source["name"], "url": safe_url(details) or safe_url(source["url"])}],
    }


def merge_results(rows):
    merged = {}
    for row in rows:
        if row is None:
            continue
        key = row["hash"] or "unhashed-" + str(len(merged))
        if key not in merged:
            merged[key] = {**row, "id": key, "sources": list(row["sources"])}
            continue
        current = merged[key]
        for field in ("seeders", "leechers"):
            values = [value for value in (current[field], row[field]) if value is not None]
            current[field] = max(values) if values else None  # Same swarm: do not add counts across sites.
        if current["size"] is None:
            current["size"] = row["size"]
        candidates = [value for value in (current["category"], row["category"]) if value in CATEGORY_ORDER]
        current["category"] = min(candidates, key=CATEGORY_ORDER.index) if candidates else None  # Deterministic: Movies before Other.
        dates = [date for date in (current["added"], row["added"]) if date is not None]
        current["added"] = min(dates) if dates else None
        current["magnet"] = current["magnet"] or row["magnet"]
        current["torrent"] = current.get("torrent") or row.get("torrent")
        for source in row["sources"]:
            if not any(existing["id"] == source["id"] for existing in current["sources"]):
                current["sources"].append(source)
    return list(merged.values())


def fetch(url, timeout=18, limit=8 * 1024 * 1024, headers=None):
    request = urllib.request.Request(url, headers={"User-Agent": "SwarmSearch/1.0", "Accept-Encoding": "identity", **(headers or {})})
    with urllib.request.urlopen(request, timeout=timeout) as response:
        body = response.read(limit + 1)
    if len(body) > limit:
        raise ValueError("Source response exceeded the 8 MB safety limit.")
    return body


def xml(body):
    if b"<!DOCTYPE" in body.upper() or b"<!ENTITY" in body.upper():
        raise ValueError("Unsafe XML response from source.")
    return ET.fromstring(body)


def configuration():
    url = os.environ.get("JACKETT_URL", "http://127.0.0.1:9117").rstrip("/")
    key = os.environ.get("JACKETT_API_KEY", "")
    if not key:
        for path in (ROOT / ".jackett-data" / "ServerConfig.json", ROOT / ".jackett-data" / "Jackett" / "ServerConfig.json"):
            try:
                data = json.loads(path.read_text(encoding="utf-8-sig"))
                key = data.get("APIKey", "") if isinstance(data, dict) else ""
                if key:
                    break
            except (OSError, ValueError, TypeError):
                continue
    if not safe_url(url):
        raise ValueError("JACKETT_URL must be an HTTP(S) URL without embedded credentials.")
    return url, str(key)


def prowlarr():
    """Prowlarr is the indexer backend used when the Windows Jackett launcher is not around."""
    url = os.environ.get("PROWLARR_URL", "http://127.0.0.1:9696").rstrip("/")
    key = os.environ.get("PROWLARR_API_KEY", "")
    if not safe_url(url):
        raise ValueError("PROWLARR_URL must be an HTTP(S) URL without embedded credentials.")
    return url, key


def slug(text):
    return re.sub(r"[^a-z0-9]+", "-", str(text or "").lower()).strip("-")[:64]


def error_message(error, key=""):
    if isinstance(error, urllib.error.HTTPError):
        if key and error.code == 500:
            try:
                payload = json.loads(error.read(64 * 1024))
                detail = payload.get("error") or payload.get("message") if isinstance(payload, dict) else None
                if isinstance(detail, str):
                    return error_message(ValueError(detail), key)
            except (OSError, ValueError):
                pass
        return {401: "Invalid Jackett API key.", 403: "Source blocked this request (HTTP 403).", 429: "Source rate-limited this request (HTTP 429)."}.get(error.code, f"Source returned HTTP {error.code}.")
    if isinstance(error, (TimeoutError,)) or "timed out" in str(error).lower():
        return "Source timed out; other sites were still searched."
    text = str(getattr(error, "reason", error))
    if "no credentials are available in the security package" in text.lower():
        return "Windows sandbox blocked Jackett's HTTPS credentials. Restart the local launcher outside the restricted sandbox; do not disable TLS checks."
    text = (text.splitlines() or ["Source request failed."])[0]
    return (text.replace(key, "[redacted]") if key else text)[:240]


def discover():
    sources = [dict(source) for source in DIRECT]
    backend = {"connected": False, "error": None, "url": "http://127.0.0.1:9117", "setupIssues": []}
    try:
        backend["setupIssues"] = [item for item in json.loads((ROOT / ".source-setup.json").read_text(encoding="utf-8")) if item.get("error")]
    except (OSError, ValueError, TypeError, AttributeError):
        pass
    name = None
    try:
        name = jackett_sources(sources, backend)
        if name is None:
            backend["error"] = "Two direct sites are ready. Start the portable launcher to add the other major public sites."
    except (OSError, ValueError, ET.ParseError) as error:
        backend["error"] = "Jackett unavailable: " + error_message(error, os.environ.get("JACKETT_API_KEY", ""))
    if name is None and os.environ.get("PROWLARR_API_KEY"):
        try:
            name = prowlarr_sources(sources, backend)
        except (OSError, ValueError, TypeError) as error:
            backend["error"] = "Prowlarr unavailable: " + error_message(error, os.environ.get("PROWLARR_API_KEY", ""))
    backend["connected"] = bool(name)
    if name:
        backend["error"] = None
        backend["setupIssues"] = [item for item in backend["setupIssues"] if item.get("id") not in {source["id"] for source in sources}]
        if len(sources) == len(DIRECT):
            backend["error"] = name + " is connected, but no additional public indexers are configured. Add them in its dashboard."
    return sources, backend


def jackett_sources(sources, backend):
    """Add Jackett's configured public indexers; returns its name, or None when no key is available."""
    url, key = configuration()
    backend["url"] = url
    if not key:
        return None
    endpoint = url + "/api/v2.0/indexers/all/results/torznab/api?" + urlencode({"apikey": key, "t": "indexers", "configured": "true"})
    tree = xml(fetch(endpoint, timeout=5))
    if tree.tag == "error":
        raise ValueError(tree.get("description", "Jackett rejected the indexer request."))
    if tree.tag != "indexers":
        raise ValueError("Jackett returned an unexpected indexer response.")
    for item in tree.findall("indexer"):
        identity = item.get("id", "")
        if (item.findtext("type", "").lower() != "public" or not re.fullmatch(r"[a-z0-9_-]+", identity)
                or identity in {source["id"] for source in sources}):
            continue
        sources.append({"id": identity, "name": item.findtext("title") or identity,
                        "url": safe_url(item.findtext("link")) or url, "direct": False})
    return "Jackett"


def prowlarr_sources(sources, backend):
    """Add Prowlarr's enabled torrent indexers; returns its name, or None when no key is configured."""
    url, key = prowlarr()
    if not key:
        return None
    backend["url"] = url
    rows = json.loads(fetch(url + "/api/v1/indexer", timeout=8, headers={"X-Api-Key": key}))
    if not isinstance(rows, list):
        raise ValueError("Prowlarr returned an unexpected indexer response.")
    direct = {re.sub(r"[^a-z0-9]", "", source["name"].lower()) for source in DIRECT}
    taken = {source["id"] for source in sources}
    for row in rows:
        # Public torrent indexers only: privacy is Public=0, SemiPrivate=1, Private=2; protocol Torrent=0.
        if (not isinstance(row, dict) or not row.get("enable") or row.get("protocol") not in (0, "0")
                or row.get("privacy") not in (0, "0")):
            continue
        name = str(row.get("name") or "").strip()
        identity, remote, links = slug(name), row.get("id"), row.get("indexerUrls") or []
        # A site already searched directly would only show up as a second identical source.
        if not isinstance(remote, int) or not identity or re.sub(r"[^a-z0-9]", "", name.lower()) in direct:
            continue
        if identity in taken:
            identity = f"{identity}-{remote}"
        taken.add(identity)
        sources.append({"id": identity, "name": name, "url": safe_url(links[0] if links else None) or url,
                        "direct": False, "remote": remote})
    return "Prowlarr"


def parse_apibay(body, source):
    rows = json.loads(body)
    if not isinstance(rows, list):
        raise ValueError("Pirate Bay returned an unexpected response.")
    # Pirate Bay category codes: 1xx Audio, 2xx Video, 3xx Applications, 4xx Games, 5xx Porn, 6xx Other.
    buckets = {"1": "Audio", "2": "Movies", "3": "Software", "4": "Games"}
    return [result(source, row.get("name"), row.get("size"), row.get("seeders"), row.get("leechers"),
                   row.get("added"), row.get("info_hash"),
                   details="https://thepiratebay.org/description.php?id=" + quote(str(row.get("id", ""))),
                   bucket=category(buckets.get(str(row.get("cat", ""))[:1], "Other")))
            for row in rows if isinstance(row, dict) and info_hash(row.get("info_hash"))]


def human_size(text):
    """'729.23MB' or '1.5 GiB' to bytes; None when the text is not a size."""
    match = re.fullmatch(r"(\d+(?:\.\d+)?)\s*(Bytes|[KMGT]i?B)", str(text or "").strip(), re.I)
    if not match:
        return None
    unit = match[2].upper()
    exponent = 0 if unit == "BYTES" else "KMGT".index(unit[0]) + 1
    return int(float(match[1]) * (1024 if "I" in unit else 1000) ** exponent)


def title_info(query):
    """Best-effort title card (poster, year, rating, blurb, watch link) from the keyless iTunes Search API."""
    url = "https://itunes.apple.com/search?" + urlencode({"term": query, "limit": 25})
    try:
        payload = json.loads(fetch(url, timeout=8))
    except Exception:
        return None
    items = payload.get("results") if isinstance(payload, dict) else None
    if not isinstance(items, list):
        return None
    movies = [item for item in items if isinstance(item, dict) and item.get("kind") == "feature-movie"]
    series = [item for item in items if isinstance(item, dict) and item.get("kind") == "tv-episode"]
    item, kind = (movies[0], "Movie") if movies else (series[0], "Series") if series else (None, None)
    if not item:
        return None
    name = item.get("trackName") if kind == "Movie" else (item.get("collectionName") or item.get("trackName"))
    if not name:
        return None
    art = str(item.get("artworkUrl100") or "")
    if not (urlsplit(art).hostname or "").endswith(".mzstatic.com"):
        art = ""
    millis = item.get("trackTimeMillis")
    released = str(item.get("releaseDate") or "")
    return {
        "name": name,
        "year": released[:4] if re.match(r"^\d{4}", released) else None,
        "kind": kind,
        "genre": item.get("primaryGenreName"),
        "rated": item.get("contentAdvisoryRating"),
        "minutes": round(millis / 60000) if isinstance(millis, int) and millis > 0 else None,
        "blurb": item.get("longDescription") or item.get("shortDescription"),
        "art": art.replace("100x100", "600x600") if art else None,
        "link": safe_url(item.get("trackViewUrl")),
    }


def parse_nyaa(body, source):
    tree = xml(body)
    if tree.tag != "rss":
        raise ValueError("Nyaa returned an unexpected RSS response.")
    rows = []
    for item in tree.findall("./channel/item"):
        rows.append(result(source, item.findtext("title"), human_size(item.findtext(f"{{{NYAA}}}size")),
                           item.findtext(f"{{{NYAA}}}seeders"),
                           item.findtext(f"{{{NYAA}}}leechers"), item.findtext("pubDate"),
                           item.findtext(f"{{{NYAA}}}infoHash"), item.findtext("link"), item.findtext("guid"),
                           bucket=category(item.findtext("category"))))
    return rows


def parse_btdig(body, source):
    """BTDIG crawls the DHT, so it has hashes and sizes but publishes no seeder counts."""
    page = body.decode("utf-8", "replace") if isinstance(body, bytes) else str(body)
    if "one_result" not in page:
        raise ValueError("BTDIG returned an unexpected page.")
    rows = []
    for block in page.split('class="one_result"')[1:]:
        magnet = re.search(r'href="(magnet:\?xt=urn:btih:[^"]+)"', block)
        title = re.search(r'class="torrent_name"[^>]*>\s*<a[^>]*>(.*?)</a>', block, re.S)
        if not magnet or not title:
            continue
        name = html.unescape(re.sub(r"<[^>]*>", " ", title.group(1)))
        name = " ".join(name.split())
        size = re.search(r'class="torrent_size"[^>]*>([^<]+)<', block)
        link = html.unescape(magnet.group(1))
        digest = re.search(r"btih:([0-9a-zA-Z]{32,40})", link)
        rows.append(result(source, name, human_size(size.group(1) if size else None), None, None, None,
                           digest.group(1) if digest else None, link, None, bucket=category(name)))
    return rows


def parse_yts(body, source):
    """YTS publishes one torrent per quality, each with its own real seeder count."""
    payload = json.loads(body)
    data = payload.get("data") if isinstance(payload, dict) else None
    if not isinstance(data, dict):
        raise ValueError("YTS returned an unexpected search response.")
    # YTS omits "movies" entirely when nothing matched, which is an empty result, not an error.
    movies = data.get("movies", [])
    if not isinstance(movies, list):
        raise ValueError("YTS returned an unexpected search response.")
    rows = []
    for movie in movies:
        if not isinstance(movie, dict) or not isinstance(movie.get("torrents"), list):
            continue
        title, year = str(movie.get("title") or "").strip(), movie.get("year")
        for torrent in movie["torrents"]:
            if not isinstance(torrent, dict):
                continue
            label = " ".join(str(part) for part in (title, f"({year})" if year else "", torrent.get("quality"), torrent.get("type")) if part)
            rows.append(result(source, label, torrent.get("size_bytes"), torrent.get("seeds"), torrent.get("peers"),
                               torrent.get("date_uploaded_unix"), torrent.get("hash"), None, movie.get("url"),
                               bucket="Movies", torrent=torrent.get("url")))
    return rows


def parse_archive(body, source):
    """Internet Archive items that carry a btih have a torrent; it publishes no swarm counts."""
    payload = json.loads(body)
    response = payload.get("response") if isinstance(payload, dict) else None
    docs = response.get("docs") if isinstance(response, dict) else None
    if not isinstance(docs, list):
        raise ValueError("Internet Archive returned an unexpected search response.")
    rows = []
    for doc in docs:
        if not isinstance(doc, dict) or not info_hash(doc.get("btih")):
            continue
        identifier = str(doc.get("identifier") or "")
        rows.append(result(source, doc.get("title"), doc.get("item_size"), None, None, doc.get("publicdate"),
                           doc.get("btih"), None,
                           "https://archive.org/details/" + quote(identifier) if identifier else None,
                           bucket=category(f"{doc.get('mediatype')} {doc.get('title')}"),
                           torrent=f"https://archive.org/download/{quote(identifier)}/{quote(identifier)}_archive.torrent" if identifier else None))
    return rows


def parse_jackett(body, source):
    payload = json.loads(body)
    if not isinstance(payload, dict) or not isinstance(payload.get("Results"), list):
        raise ValueError("Jackett returned an unexpected search response.")
    statuses = payload.get("Indexers")
    if not isinstance(statuses, list) or not statuses or not all(isinstance(item, dict) for item in statuses):
        raise ValueError("Jackett returned invalid or missing per-source search status.")
    for status in statuses:
        if str(status.get("Status", "")).lower() not in ("2", "ok"):  # Jackett: Unknown=0, Error=1, OK=2.
            raise ValueError(str(status.get("Error") or "Indexer search failed; check Jackett's dashboard."))
    # Jackett JSON Peers already means leechers; Torznab's peers field has different semantics.
    rows = []
    for row in payload["Results"]:
        if not isinstance(row, dict):
            continue
        size, seeders, leechers, added = row.get("Size"), row.get("Seeders"), row.get("Peers"), row.get("PublishDate")
        # These adapter defaults are invented metadata, not measured swarm statistics.
        if source["id"] == "internetarchive":
            seeders = leechers = None
        if source["id"] == "eztv":
            leechers = None
            if size == 512 * 1024**2:
                size = None
        if source["id"] == "torrentdownloads":
            added = None
        rows.append(result(source, row.get("Title"), size, seeders, leechers, added,
                           row.get("InfoHash"), row.get("MagnetUri"), row.get("Details"),
                           bucket=category(row.get("CategoryDesc"))))
    return rows


def parse_prowlarr(body, source):
    payload = json.loads(body)
    if not isinstance(payload, list):
        raise ValueError("Prowlarr returned an unexpected search response.")
    rows = []
    for row in payload:
        if not isinstance(row, dict) or not info_hash(row.get("infoHash")):
            continue
        # Leechers arrive already net of seeders, and Size 0 means "unknown", not zero bytes.
        labels = [item.get("name") if isinstance(item, dict) else item for item in row.get("categories") or [] if item]
        rows.append(result(source, row.get("title"), row.get("size") or None, row.get("seeders"), row.get("leechers"),
                           row.get("publishDate"), row.get("infoHash"), row.get("magnetUrl"), row.get("infoUrl"),
                           bucket=category(" ".join(str(label) for label in labels))))
    return rows


def search_source(source, query):
    start = time.monotonic()
    key = ""
    try:
        if source["direct"] and source["id"] == "thepiratebay":
            rows = parse_apibay(fetch("https://apibay.org/q.php?" + urlencode({"q": query, "cat": 0})), source)
        elif source["direct"] and source["id"] == "btdig":
            rows = parse_btdig(fetch("https://btdig.com/search?" + urlencode({"q": query})), source)
        elif source["direct"] and source["id"] == "nyaasi":
            rows = parse_nyaa(fetch("https://nyaa.si/?" + urlencode({"page": "rss", "q": query, "c": "0_0", "f": 0, "m": 1})), source)
        elif source["direct"] and source["id"] == "yts":
            rows = parse_yts(fetch("https://yts.bz/api/v2/list_movies.json?" + urlencode({"query_term": query, "limit": 50})), source)
        elif source["direct"] and source["id"] == "archive":
            fields = [("q", f'title:({query})'), ("rows", 100), ("page", 1), ("output", "json")]
            fields += [("fl[]", name) for name in ("title", "item_size", "publicdate", "mediatype", "identifier", "btih")]
            rows = parse_archive(fetch("https://archive.org/advancedsearch.php?" + urlencode(fields)), source)
        elif source.get("remote") is not None:
            url, key = prowlarr()
            endpoint = url + "/api/v1/search?" + urlencode({"query": query, "type": "search", "indexerIds": source["remote"]})
            rows = parse_prowlarr(fetch(endpoint, headers={"X-Api-Key": key}), source)
        else:
            url, key = configuration()
            endpoint = url + "/api/v2.0/indexers/" + quote(source["id"], safe="") + "/results?" + urlencode({"apikey": key, "query": query})
            rows = parse_jackett(fetch(endpoint), source)
        rows = [row for row in rows if row is not None]
        status = {**source, "status": "ok", "count": len(rows), "error": None}
    except (OSError, ValueError, ET.ParseError) as error:
        rows = []
        status = {**source, "status": "error", "count": 0, "error": error_message(error, key)}
    status["elapsed"] = round(time.monotonic() - start, 2)
    return rows, status


def search(query, only=None):
    start = time.monotonic()
    sources, backend = discover()
    if only:
        sources = [source for source in sources if source["id"] in set(only)]  # Retry only the failed sources.
    rows, statuses = [], []
    with ThreadPoolExecutor(max_workers=8) as executor:
        titled = executor.submit(title_info, query)
        pending = {executor.submit(search_source, source, query): source for source in sources}
        for future in as_completed(pending):
            results, status = future.result()
            rows.extend(results)
            statuses.append(status)
        title = titled.result()
    statuses.sort(key=lambda item: item["name"].casefold())
    merged = merge_results(rows)
    return {"query": query, "results": merged, "sources": statuses, "backend": backend, "title": title,
            "rawCount": len(rows), "elapsed": round(time.monotonic() - start, 2)}


def validate_query(query):
    query = query.strip()
    if not 2 <= len(query) <= 200 or re.search(r"[\x00-\x1f\x7f]", query):
        raise ValueError("Enter a search of 2–200 characters, without control characters.")
    return query


class Handler(BaseHTTPRequestHandler):
    def send(self, code, body, content_type="application/json; charset=utf-8"):
        if not isinstance(body, bytes):
            body = json.dumps(body, ensure_ascii=False).encode("utf-8")
        self.send_response(code)
        self.send_header("Content-Type", content_type)
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("Referrer-Policy", "no-referrer")
        self.send_header("Content-Security-Policy", "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; connect-src 'self'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'; form-action 'self'")
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        try:
            self.handle_get()
        except (BrokenPipeError, ConnectionResetError):
            pass
        except Exception as error:
            self.log_error("Request failed: %s", type(error).__name__)
            try:
                self.send(500, {"error": "The search failed unexpectedly. Check the server console."})
            except (BrokenPipeError, ConnectionResetError):
                pass

    def handle_get(self):
        host = self.headers.get("Host", "")
        origin = self.headers.get("Origin")
        if (not host_allowed(host) or (origin and not host_allowed(origin))
                or self.headers.get("Sec-Fetch-Site") not in (None, "none", "same-origin")):
            return self.send(403, {"error": "Only same-origin requests from this site are allowed."})
        parsed = urlsplit(self.path)
        if parsed.path in ("/", "/app.js"):
            filename, mime = ("index.html", "text/html; charset=utf-8") if parsed.path == "/" else ("app.js", "text/javascript; charset=utf-8")
            return self.send(200, (ROOT / filename).read_bytes(), mime)
        if parsed.path == "/api/status":
            sources, backend = discover()
            return self.send(200, {"sources": sources, "backend": backend})
        if parsed.path != "/api/search":
            return self.send(404, {"error": "Not found."})
        try:
            query = validate_query(parse_qs(parsed.query).get("q", [""])[0])
            wanted = parse_qs(parsed.query).get("sources", [""])[0]
            only = [item for item in wanted.split(",") if item]
            if len(only) > 32 or not all(re.fullmatch(r"[a-z0-9_-]{1,64}", item) for item in only):
                raise ValueError("Invalid source list.")
        except ValueError as error:
            return self.send(400, {"error": str(error)})
        if not SEARCH_SLOTS.acquire(blocking=False):
            return self.send(429, {"error": "Two searches are already running. Try again shortly."})
        try:
            self.send(200, search(query, only))
        finally:
            SEARCH_SLOTS.release()

    def log_message(self, format, *args):
        # Search text stays out of access logs; neither search history nor API keys are persisted here.
        print(f"[{self.log_date_time_string()}] {self.command} {urlsplit(self.path).path}", flush=True)


def serve(port=8787, bind=None):
    if not 1 <= port <= 65535:
        raise ValueError("Port must be between 1 and 65535.")
    host = bind or os.environ.get("SWARM_BIND", "127.0.0.1")
    with ThreadingHTTPServer((host, port), Handler) as server:
        print(f"Swarm Search: http://{host}:{port}", flush=True)
        print("Loopback only unless SWARM_BIND serves a wider address. Ctrl+C stops the server.", flush=True)
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            pass


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--port", type=int, default=int(os.environ.get("PORT", "8787")))
    parser.add_argument("--bind", help="Address to bind, e.g. 0.0.0.0 behind a phone or container deployment.")
    arguments = parser.parse_args()
    serve(arguments.port, arguments.bind)

