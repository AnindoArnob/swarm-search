"""Portable launcher: official Jackett + the dependency-free search UI."""
import argparse
import hashlib
import http.cookiejar
import json
import os
from pathlib import Path
import subprocess
import socket
from concurrent.futures import ThreadPoolExecutor, as_completed
import time
import urllib.error
import urllib.request
import zipfile

ROOT = Path(__file__).resolve().parent
VERSION = "v0.25.34"
API = "http://127.0.0.1:9117"
DATA = ROOT / ".jackett-data"
PUBLIC_SITES = (
    "thepiratebay", "nyaasi", "1337x", "limetorrents", "torrentdownloads",
    "eztv", "yts", "therarbg", "knaben", "rutor", "torrentscsv",
    "torrentgalaxyclone", "internetarchive", "linuxtracker",
)


def request(url, data=None, headers=None):
    headers = {"User-Agent": "SwarmSearch/1.0", **(headers or {})}
    client = urllib.request.build_opener(urllib.request.HTTPCookieProcessor(http.cookiejar.CookieJar()))
    with client.open(urllib.request.Request(url, data=data, headers=headers), timeout=30) as response:
        return response.read()


def download():
    folder = ROOT / ".jackett"
    executables = list(folder.glob("**/JackettConsole.exe"))
    if executables:
        return executables[0]
    print(f"Downloading official Jackett {VERSION} (~60 MB)…", flush=True)
    metadata = json.loads(request(f"https://api.github.com/repos/Jackett/Jackett/releases/tags/{VERSION}"))
    asset = next(a for a in metadata["assets"] if a["name"] == "Jackett.Binaries.Windows.zip")
    expected = asset.get("digest", "")
    if not expected.startswith("sha256:"):
        raise RuntimeError("GitHub did not provide a SHA-256 digest; refusing an unverified executable download.")
    archive = ROOT / ".jackett-release.zip"
    digest = hashlib.sha256()
    with urllib.request.urlopen(urllib.request.Request(asset["browser_download_url"], headers={"User-Agent": "SwarmSearch/1.0"}), timeout=60) as response, archive.open("wb") as output:
        while chunk := response.read(1024 * 1024):
            digest.update(chunk)
            output.write(chunk)
    if digest.hexdigest() != expected.removeprefix("sha256:"):
        raise RuntimeError("Jackett download checksum mismatch; archive was not extracted.")
    folder.mkdir(exist_ok=True)
    with zipfile.ZipFile(archive) as bundle:
        for item in bundle.infolist():
            target = (folder / item.filename).resolve()
            if not target.is_relative_to(folder.resolve()) or (item.external_attr >> 16) & 0o170000 == 0o120000:
                raise RuntimeError("Unsafe path in Jackett release archive.")
        bundle.extractall(folder)
    executables = list(folder.glob("**/JackettConsole.exe"))
    if len(executables) != 1:
        raise RuntimeError("The official archive did not contain exactly one JackettConsole.exe.")
    print("Jackett checksum verified and portable files extracted.", flush=True)
    return executables[0]


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--prepare-only", action="store_true", help="Download/verify the portable backend, without starting it")
    parser.add_argument("--port", type=int, default=8787)
    args = parser.parse_args()
    if not 1 <= args.port <= 65535:
        parser.error("Port must be between 1 and 65535.")
    if args.prepare_only:
        print(download(), flush=True)
        return
    from server import serve
    child = None
    try:
        try:
            with socket.create_connection(("127.0.0.1", 9117), timeout=1):
                existing = True
        except OSError:
            existing = False
        if existing:
            if b"Jackett" not in request(API + "/UI/Dashboard"):
                raise RuntimeError("Port 9117 belongs to another service; refusing to replace it.")
            print("Using the Jackett already listening on port 9117; existing configuration is unchanged.", flush=True)
        else:
            legacy = Path(os.environ.get("APPDATA", str(ROOT))) / "Jackett"
            if legacy.exists():
                raise RuntimeError("Existing AppData Jackett configuration detected. Refusing a portable start that might migrate it. Start your existing Jackett and use server.py with JACKETT_API_KEY instead.")
            executable = download()
            DATA.mkdir(exist_ok=True)
            temporary = DATA / "tmp"
            temporary.mkdir(exist_ok=True)
            child = subprocess.Popen([str(executable), "--Port", "9117", "--DataFolder", str(DATA), "--ListenPrivate", "--NoRestart", "--NoUpdates"], cwd=executable.parent, env={**os.environ, "ASPNETCORE_TEMP": str(temporary)})
            deadline = time.monotonic() + 45
            while time.monotonic() < deadline:
                if child.poll() is not None:
                    raise RuntimeError("Portable Jackett exited before it became ready.")
                try:
                    request(API + "/UI/Dashboard")
                    break
                except urllib.error.URLError:
                    time.sleep(0.3)
            else:
                raise RuntimeError("Jackett did not become ready within 45 seconds.")
            try:
                configure_public_sites()
            except (OSError, ValueError) as error:
                print("Public-site setup could not finish: " + str(error).splitlines()[0][:240], flush=True)
                print("Direct Pirate Bay/Nyaa search remains available. Manage other sources at " + API, flush=True)
        serve(args.port)
    finally:
        if child is not None and child.poll() is None:
            child.terminate()
            try:
                child.wait(timeout=10)
            except subprocess.TimeoutExpired:
                child.kill()
                child.wait()


def configure_public_sites():
    manifest = ROOT / ".source-setup.json"
    if manifest.exists():
        print("Keeping your existing public indexer selection. Manage it at " + API, flush=True)
        return
    jar = http.cookiejar.CookieJar()
    client = urllib.request.build_opener(urllib.request.HTTPCookieProcessor(jar))

    def dashboard(path, data=None):
        headers = {"User-Agent": "SwarmSearch/1.0"}
        if data is not None:
            headers["Content-Type"] = "application/json"
        with client.open(urllib.request.Request(API + path, data=data, headers=headers), timeout=30) as response:
            return response.read()

    # Normal first-run login for our own new, loopback-only instance; never modify an existing service.
    dashboard("/UI/Login")
    catalog = json.loads(dashboard("/api/v2.0/indexers"))
    public = {item["id"]: item for item in catalog if item.get("type", "").lower() == "public"}

    def enable(identity):
        item = public.get(identity)
        if item is None:
            return {"id": identity, "name": identity, "error": "Not included in this Jackett release."}
        try:
            if not item.get("configured"):
                path = "/api/v2.0/indexers/" + identity + "/Config"
                defaults = json.loads(dashboard(path))
                if not isinstance(defaults, list):
                    raise ValueError(str(defaults.get("error", "Unexpected indexer configuration response.")) if isinstance(defaults, dict) else "Unexpected indexer configuration response.")
                response = dashboard(path, json.dumps(defaults).encode("utf-8"))
                if response:
                    payload = json.loads(response)
                    if not isinstance(payload, dict) or payload.get("result") != "success":
                        raise ValueError(str(payload.get("error", "Indexer configuration was not accepted.")) if isinstance(payload, dict) else "Indexer configuration was not accepted.")
            print("Configured (not yet health-tested): " + item["name"], flush=True)
            return {"id": identity, "name": item["name"], "error": None}
        except (OSError, ValueError) as error:
            message = str(error).splitlines()[0][:240]
            print("Could not configure " + item["name"] + ": " + message, flush=True)
            return {"id": identity, "name": item["name"], "error": message}

    with ThreadPoolExecutor(max_workers=4) as pool:
        jobs = [pool.submit(enable, identity) for identity in PUBLIC_SITES]
        outcomes = [job.result() for job in as_completed(jobs)]
    manifest.write_text(json.dumps(outcomes, indent=2), encoding="utf-8")
    print("Searches report actual site availability; configuration alone is not a health check.", flush=True)


if __name__ == "__main__":
    main()
