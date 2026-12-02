"""Offline regression check: python check.py (no external requests or downloads)."""
import base64
from contextlib import ExitStack
from http.server import ThreadingHTTPServer
import io
import json
import os
from pathlib import Path
import threading
import urllib.error
from urllib.parse import parse_qs, urlsplit
import urllib.request
from unittest.mock import patch

import run
import server as app


def check():
    first, second, third = app.DIRECT[:3]
    yts, archive = app.DIRECT[3], app.DIRECT[4]
    digest = "0123456789abcdef0123456789abcdef01234567"
    other = "abcdef0123456789abcdef0123456789abcdef01"
    encoded = base64.b32encode(bytes.fromhex(digest)).decode()
    assert app.info_hash(encoded.lower()) == digest
    assert app.info_hash("0" * 40) is None
    assert app.info_hash("not-a-hash") is None
    assert app.number(0) == 0 and app.number(-1) is None and app.number(True) is None
    assert app.safe_url("javascript:alert(1)") is None
    assert app.safe_url("https://example.com/?APIKEY=secret") is None
    assert app.safe_url("https://user:password@example.com") is None
    assert app.magnet_info("magnet://[broken") == (None, None)
    assert app.timestamp("2026-01-01T01:00:00+01:00") == app.timestamp("2026-01-01T00:00:00Z")
    assert app.timestamp("0001-01-01T00:00:00") is None
    one = app.result(first, "A torrent", 1024, 12, 3, 1700000000, digest)
    two = app.result(second, "Same swarm", None, 30, None, 1800000000, encoded)
    merged = app.merge_results([one, two])
    assert len(merged) == 1 and merged[0]["seeders"] == 30 and merged[0]["leechers"] == 3
    assert merged[0]["added"] == 1700000000 and len(merged[0]["sources"]) == 2
    ranked = app.merge_results([app.result(first, "Cat", digest=digest, bucket="Other"),
                                app.result(second, "Cat", digest=digest, bucket="Movies")])
    assert ranked[0]["category"] == "Movies"  # Deterministic category merge, never last-writer-wins.
    assert len(app.merge_results([app.result(first, "Same name"), app.result(second, "Same name")])) == 2
    conflict = app.result(first, "Conflict", digest=other, magnet="magnet:?xt=urn:btih:" + digest)
    assert conflict["hash"] == digest  # Download target and dedup identity agree.
    assert app.parse_apibay(b'[{"id":"0","name":"No results found","info_hash":"0000000000000000000000000000000000000000"}]', first) == []
    apibay = app.parse_apibay(('[{"id":"1","name":"X","cat":"205","info_hash":"' + digest + '"}]').encode(), first)[0]
    assert apibay["category"] == "Movies"
    assert app.category("") is None and app.category("TV/HD") == "TV"
    assert [app.category(text) for text in ("Movies/1080p", "Audio/Lossless", "Books/Ebook", "PC/Games", "PC/Windows", "odd")] == \
        ["Movies", "Audio", "Books", "Games", "Software", "Other"]
    rss = f'''<rss xmlns:nyaa="{app.NYAA}"><channel><item><title>A &amp; B</title><pubDate>Thu, 01 Jan 2026 00:00:00 +0000</pubDate><link>magnet:?xt=urn:btih:{digest}</link><guid>https://nyaa.si/view/123</guid><category>Anime</category><nyaa:size>624.0 MiB</nyaa:size><nyaa:seeders>0</nyaa:seeders><nyaa:leechers>4</nyaa:leechers><nyaa:infoHash>{digest}</nyaa:infoHash></item></channel></rss>'''.encode()
    nyaa = app.parse_nyaa(rss, second)[0]
    assert nyaa["size"] == 624 * 1024**2 and nyaa["seeders"] == 0 and nyaa["leechers"] == 4
    assert nyaa["category"] == "Movies"
    page = (
        '<div class="one_result"><div class="torrent_name"><a href="/x"><b>Ubuntu</b> &amp; Co</a></div>'
        '<span class="torrent_size">729.23 MB</span>'
        f'<a href="magnet:?xt=urn:btih:{digest}&amp;dn=x">magnet</a></div>'
        '<div class="one_result"><div class="torrent_name"><a href="/y">Second</a></div>'
        f'<a href="magnet:?xt=urn:btih:{other}">magnet</a></div>'
    )
    dig = app.parse_btdig(page, third)
    assert [row["hash"] for row in dig] == [digest, other]
    assert dig[0]["name"] == "Ubuntu & Co" and dig[0]["size"] == 729230000 and dig[0]["seeders"] is None
    assert dig[1]["size"] is None and dig[0]["magnet"].startswith("magnet:?xt=urn:btih:" + digest)
    try:
        app.parse_btdig("<html>nothing</html>", third)
        raise AssertionError("Empty BTDIG page accepted")
    except ValueError:
        pass
    yts_body = json.dumps({"data": {"movies": [{"title": "Dune", "year": 2021, "torrents": [
        {"hash": digest.upper(), "quality": "1080p", "type": "web", "seeds": 120, "peers": 7,
         "size_bytes": 2147483648, "date_uploaded_unix": 1748853015, "url": "https://yts.bz/torrent/download/X"}]}]}}).encode()
    movies = app.parse_yts(yts_body, yts)
    assert len(movies) == 1 and movies[0]["hash"] == digest and movies[0]["seeders"] == 120
    assert movies[0]["leechers"] == 7 and movies[0]["size"] == 2147483648 and movies[0]["category"] == "Movies"
    assert movies[0]["name"] == "Dune (2021) 1080p web"
    try:
        app.parse_yts(b'{"data":null}', yts)
        raise AssertionError("Broken YTS payload accepted")
    except ValueError:
        pass
    assert app.parse_yts(b'{"data":{"movie_count":0}}', yts) == []  # No matches is not an error.
    archive_body = json.dumps({"response": {"docs": [
        {"title": "Ubuntu & Co", "identifier": "ubuntu-co", "btih": digest, "item_size": 512000,
         "publicdate": "2024-03-11T16:17:28Z", "mediatype": "movies"},
        {"title": "No torrent here", "identifier": "none", "item_size": 1, "publicdate": "2024-03-11T16:17:28Z"}]}}).encode()
    items = app.parse_archive(archive_body, archive)
    assert len(items) == 1 and items[0]["hash"] == digest and items[0]["seeders"] is None
    assert items[0]["size"] == 512000 and items[0]["added"] is not None
    assert items[0]["sources"][0]["url"] == "https://archive.org/details/ubuntu-co"
    try:
        app.xml(b'<!DOCTYPE rss [<!ENTITY x "unsafe">]><rss/>')
        raise AssertionError("Unsafe XML accepted")
    except ValueError:
        pass
    jackett_source = {"id": "1337x", "name": "1337x", "url": "https://1337x.to", "direct": False}
    jackett_row = {"Title": "Ubuntu image", "Seeders": 20, "Peers": 7, "Size": 2048, "InfoHash": digest,
                   "CategoryDesc": "Movies/HD", "PublishDate": "2026-01-01T00:00:00Z", "Details": "https://1337x.to/torrent/1"}
    jackett = {"Indexers": [{"ID": "1337x", "Status": 2}], "Results": [jackett_row]}
    parsed_jackett = app.parse_jackett(json.dumps(jackett).encode(), jackett_source)[0]
    assert parsed_jackett["leechers"] == 7 and parsed_jackett["category"] == "Movies"
    archive = app.parse_jackett(json.dumps(jackett).encode(), {**jackett_source, "id": "internetarchive"})[0]
    assert archive["seeders"] is None and archive["leechers"] is None
    for statuses in (None, [], [None], [{"Status": 0}], [{"Status": 1, "Error": "blocked"}]):
        try:
            app.parse_jackett(json.dumps({"Indexers": statuses, "Results": []}).encode(), jackett_source)
            raise AssertionError("Invalid/error source status accepted")
        except ValueError:
            pass
    secret = "f" * 32
    redacted = app.error_message(ValueError("x" * 230 + secret), secret)
    assert secret[:10] not in redacted and "[redacted]" in redacted
    assert "Windows sandbox" in app.error_message(ValueError("No credentials are available in the security package"))
    backend_error = urllib.error.HTTPError("http://127.0.0.1", 500, "Failure", {}, io.BytesIO(json.dumps({"error": "Backend failure " + secret}).encode()))
    assert app.error_message(backend_error, secret) == "Backend failure [redacted]"
    for query in ("", "a", "b" * 201, "a\x00b"):
        try:
            app.validate_query(query)
            raise AssertionError("Invalid query accepted")
        except ValueError:
            pass

    release = {"title": "Debian netinst", "size": 4096, "seeders": 12, "leechers": 3,
               "publishDate": "2026-02-01T10:00:00Z", "infoHash": digest, "magnetUrl": None,
               "infoUrl": "https://example.org/release/1", "categories": [{"id": 3000, "name": "Audio"}]}
    prowlarr_source = {"id": "limetorrents", "name": "LimeTorrents", "url": "https://limetorrents.lol",
                       "direct": False, "remote": 5}
    prowlarr_row = app.parse_prowlarr(json.dumps([release, {"title": "no hash"}]).encode(), prowlarr_source)[0]
    assert (prowlarr_row["seeders"], prowlarr_row["leechers"], prowlarr_row["category"]) == (12, 3, "Audio")
    assert prowlarr_row["magnet"].startswith("magnet:?xt=urn:btih:") and prowlarr_row["added"] > 0
    try:
        app.parse_prowlarr(json.dumps({"message": "nope"}).encode(), prowlarr_source)
        raise AssertionError("Non-list Prowlarr payload accepted")
    except ValueError:
        pass

    indexers = [{"id": 5, "name": "LimeTorrents", "enable": True, "protocol": 0, "privacy": 0, "indexerUrls": ["https://limetorrents.lol"]},
                {"id": 6, "name": "The Pirate Bay", "enable": True, "protocol": 0, "privacy": 0, "indexerUrls": ["https://thepiratebay.org"]},
                {"id": 7, "name": "Usenet Thing", "enable": True, "protocol": 1, "privacy": 0, "indexerUrls": []},
                {"id": 8, "name": "Turned Off", "enable": False, "protocol": 0, "privacy": 0, "indexerUrls": []},
                {"id": 9, "name": "Private Tracker", "enable": True, "protocol": 0, "privacy": 2, "indexerUrls": []}]
    prowlarr_calls = []

    def fake_prowlarr(url, **kwargs):
        prowlarr_calls.append((urlsplit(url).path, kwargs.get("headers", {}).get("X-Api-Key")))
        return json.dumps(indexers if url.endswith("/api/v1/indexer") else [release]).encode()

    backend = {"connected": False, "error": None, "url": "", "setupIssues": []}
    with patch.dict(os.environ, {"PROWLARR_API_KEY": secret}), patch.object(app, "fetch", fake_prowlarr):
        sources = [dict(item) for item in app.DIRECT]
        assert app.prowlarr_sources(sources, backend) == "Prowlarr"
        assert [item["id"] for item in sources] == ["thepiratebay", "nyaasi", "btdig", "yts", "archive", "limetorrents"]
        prowlarr_calls.clear()
        rows, status = app.search_source(sources[-1], "debian")
        assert status["status"] == "ok" and rows[0]["name"] == "Debian netinst"
        assert prowlarr_calls == [("/api/v1/search", secret)]
        assert secret not in json.dumps(rows)  # The API key stays server-side.
    with patch.dict(os.environ, {"PROWLARR_API_KEY": ""}):
        assert app.prowlarr_sources([dict(item) for item in app.DIRECT], dict(backend)) is None

    with patch.object(app, "fetch", lambda url, **kw: json.dumps({"results": [
            {"kind": "feature-movie", "trackName": "Odd", "artworkUrl100": "https://evil.example/a/100x100bb.jpg",
             "trackViewUrl": "javascript:alert(1)"}]}).encode()):
        odd = app.title_info("odd")
        assert odd["art"] is None and odd["link"] is None  # Only artwork from Apple, only http(s) links.
    with patch.object(app, "fetch", lambda url, **kw: b"not json"):
        assert app.title_info("nothing") is None

    malformed = False
    calls = []

    def fake_fetch(url, **kwargs):
        parsed = urlsplit(url)
        calls.append(parsed.hostname)
        values = parse_qs(parsed.query)
        if values.get("t") == ["indexers"]:
            return b'<indexers><indexer id="1337x"><title>1337x</title><link>https://1337x.to</link><type>public</type></indexer><indexer id="secret-private"><title>Private</title><type>private</type></indexer></indexers>'
        if parsed.hostname == "apibay.org":
            assert values["q"] == ["ubuntu & linux"]
            return json.dumps([{"id": "1", "name": "<img src=x onerror=alert(1)>", "seeders": "15", "info_hash": digest}]).encode()
        if parsed.hostname == "nyaa.si":
            raise TimeoutError("source timed out")
        if parsed.hostname == "itunes.apple.com":
            return json.dumps({"results": [
                {"kind": "tv-episode", "trackName": "Pilot", "collectionName": "Some Series", "releaseDate": "2019-01-01T08:00:00Z"},
                {"kind": "feature-movie", "trackName": "Ubuntu & Co", "releaseDate": "2021-10-22T07:00:00Z",
                 "primaryGenreName": "Sci-Fi & Fantasy", "contentAdvisoryRating": "PG-13", "trackTimeMillis": 9337078,
                 "artworkUrl100": "https://is1-ssl.mzstatic.com/image/100x100bb.jpg",
                 "trackViewUrl": "https://itunes.apple.com/us/movie/ubuntu/id1", "longDescription": "Desert power."},
            ]}).encode()
        if parsed.hostname == "btdig.com":
            assert values["q"] == ["ubuntu & linux"]
            return ('<div class="one_result"><div class="torrent_name"><a href="/x">Ubuntu image</a></div>'
                    f'<a href="magnet:?xt=urn:btih:{digest}&dn=x">magnet</a></div>').encode()
        if parsed.hostname == "yts.bz":
            assert values["query_term"] == ["ubuntu & linux"]
            return json.dumps({"data": {"movies": [{"title": "Ubuntu", "year": 2021, "torrents": [
                {"hash": other.upper(), "quality": "1080p", "type": "web", "seeds": 9, "peers": 2,
                 "size_bytes": 1024, "date_uploaded_unix": 1748853015, "url": "https://yts.bz/x"}]}]}}).encode()
        if parsed.hostname == "archive.org":
            return json.dumps({"response": {"docs": [{"title": "No torrent", "identifier": "nope"}]}}).encode()
        assert values["query"] == ["ubuntu & linux"]
        return json.dumps({"Indexers": [None], "Results": []} if malformed else jackett).encode()

    with patch.dict(os.environ, {"JACKETT_API_KEY": secret, "JACKETT_URL": "http://127.0.0.1:9117"}), patch.object(app, "fetch", fake_fetch):
        payload = app.search("ubuntu & linux")
        # Row order follows whichever source answered first, so look rows up by hash.
        by_hash = {row["hash"]: row for row in payload["results"]}
        assert len(payload["results"]) == 2 and len(by_hash[digest]["sources"]) == 3
        assert by_hash[other]["sources"][0]["id"] == "yts" and by_hash[digest]["torrent"] is None
        assert by_hash[other]["torrent"] == "https://yts.bz/x"  # A direct .torrent URL survives the merge.
        assert len(payload["sources"]) == 6 and not any(item["id"] == "secret-private" for item in payload["sources"])
        assert next(item for item in payload["sources"] if item["id"] == "nyaasi")["status"] == "error"
        assert secret not in json.dumps(payload)
        title = payload["title"]
        assert title["name"] == "Ubuntu & Co" and title["kind"] == "Movie"  # A movie beats an episode for the same query.
        assert title["year"] == "2021" and title["minutes"] == 156 and title["rated"] == "PG-13"
        assert title["art"].endswith("600x600bb.jpg") and title["blurb"] == "Desert power."
        malformed = True
        payload = app.search("ubuntu & linux")
        assert len(payload["results"]) == 2  # Bad Jackett data must not discard good direct-source results.
        assert next(item for item in payload["sources"] if item["id"] == "1337x")["status"] == "error"
        malformed = False
        calls.clear()
        retried = app.search("ubuntu & linux", ["1337x"])
        assert [item["id"] for item in retried["sources"]] == ["1337x"]
        assert "apibay.org" not in calls and "nyaa.si" not in calls and "btdig.com" not in calls  # Retry touches failed sources only.
        assert "yts.bz" not in calls and "archive.org" not in calls
        httpd = ThreadingHTTPServer(("127.0.0.1", 0), app.Handler)
        worker = threading.Thread(target=httpd.serve_forever, daemon=True)
        worker.start()
        base = f"http://127.0.0.1:{httpd.server_port}"
        try:
            with urllib.request.urlopen(base) as response:
                assert response.status == 200 and b'role="search"' in response.read()
                assert "frame-ancestors 'none'" in response.headers["Content-Security-Policy"]
                assert response.headers["X-Content-Type-Options"] == "nosniff"
            for path, headers, expected in (("/api/search?q=a", {}, 400), ("/server.py", {}, 404),
                                            ("/api/search?q=ubuntu&sources=../etc", {}, 400),
                                            ("/api/search?q=ubuntu&sources=" + ",".join(["a"] * 33), {}, 400),
                                            ("/api/status", {"Origin": "https://evil.example"}, 403),
                                            ("/api/status", {"Host": "evil.example"}, 403),
                                            ("/api/status", {"Sec-Fetch-Site": "cross-site"}, 403)):
                try:
                    urllib.request.urlopen(urllib.request.Request(base + path, headers=headers))
                    raise AssertionError("Unsafe/invalid HTTP request accepted")
                except urllib.error.HTTPError as error:
                    assert error.code == expected
        finally:
            httpd.shutdown()
            httpd.server_close()
            worker.join(timeout=5)

        # A deployed copy accepts its public name but still refuses strangers.
        assert app.host_allowed("127.0.0.1:8787") and app.host_allowed("http://localhost:8787")
        assert not app.host_allowed("evil.example")
        app.PUBLIC_HOSTS[:] = ["swarm.example.com", "*.trycloudflare.com"]
        try:
            assert app.host_allowed("swarm.example.com")
            assert app.host_allowed("https://swarm-abc.trycloudflare.com")
            assert not app.host_allowed("evil.example")
        finally:
            app.PUBLIC_HOSTS.clear()

    # Jackett can return HTTP 200 with result:error during configuration. Do not mark it as enabled.
    class FakeClient:
        def open(self, request, **kwargs):
            path = urlsplit(request.full_url).path
            if path == "/UI/Login":
                return io.BytesIO(b"Jackett")
            if path == "/api/v2.0/indexers":
                return io.BytesIO(json.dumps([{"id": name, "name": name, "type": "public", "configured": False} for name in ("healthy", "broken")]).encode())
            if request.data is None:
                return io.BytesIO(b"[]")
            return io.BytesIO(b'{"result":"error","error":"configuration rejected"}' if "broken" in path else b"")

    with ExitStack() as stack:
        stack.enter_context(patch.object(run, "PUBLIC_SITES", ("healthy", "broken", "missing")))
        stack.enter_context(patch.object(urllib.request, "build_opener", return_value=FakeClient()))
        stack.enter_context(patch.object(Path, "exists", return_value=False))
        writer = stack.enter_context(patch.object(Path, "write_text", return_value=0))
        run.configure_public_sites()
        outcomes = json.loads(writer.call_args.args[0])
        assert next(item for item in outcomes if item["id"] == "healthy")["error"] is None
        assert next(item for item in outcomes if item["id"] == "broken")["error"] == "configuration rejected"
        assert next(item for item in outcomes if item["id"] == "missing")["error"]
    with ExitStack() as stack:
        stack.enter_context(patch("sys.argv", ["run.py"]))
        stack.enter_context(patch.object(run.socket, "create_connection", side_effect=OSError()))
        stack.enter_context(patch.object(Path, "exists", return_value=False))
        stack.enter_context(patch.object(Path, "mkdir"))
        stack.enter_context(patch.object(run, "download", return_value=Path("JackettConsole.exe")))
        stack.enter_context(patch.object(run, "request", return_value=b"Jackett"))
        stack.enter_context(patch.object(run, "configure_public_sites"))
        stack.enter_context(patch.object(app, "serve"))
        launcher = stack.enter_context(patch.object(run.subprocess, "Popen"))
        launcher.return_value.poll.return_value = None
        run.main()
        assert launcher.call_args.kwargs["env"]["ASPNETCORE_TEMP"] == str(run.DATA / "tmp")
        assert launcher.return_value.terminate.called
    print("Backend parsing, dedup, partial failures, secret handling, HTTP boundaries and portable-launch checks passed.")


if __name__ == "__main__":
    check()




