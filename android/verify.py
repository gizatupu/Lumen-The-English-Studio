#!/usr/bin/env python3
"""Checks that every URL the web app asks for maps to a file inside the APK.

Mirrors MainActivity.serve(): lumen.local/<path> -> assets/www/<path>, falling back to
index.html for extension-less paths, 404 otherwise.
"""
import os
import re
import sys
import zipfile

APK = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "Lumen.apk")
WWW = os.path.join(os.path.dirname(os.path.abspath(__file__)), "assets", "www")

MIME = {
    "html": "text/html", "css": "text/css", "js": "application/javascript", "json": "application/json",
    "svg": "image/svg+xml", "png": "image/png", "jpg": "image/jpeg", "jpeg": "image/jpeg",
    "webp": "image/webp", "woff2": "font/woff2", "mp3": "audio/mpeg", "txt": "text/plain",
}


def served(path):
    """Returns the asset name MainActivity would open, or None for a 404."""
    if not path or path == "/":
        path = "/index.html"
    name = "www" + path
    if os.path.exists(os.path.join(os.path.dirname(WWW), name.replace("www/", "www/", 1))):
        return name
    if "." not in path.rsplit("/", 1)[-1]:
        return "www/index.html"
    return None


def main():
    if not os.path.exists(APK):
        sys.exit("Lumen.apk not found - build it first")
    with zipfile.ZipFile(APK) as apk:
        assets = {n for n in apk.namelist() if n.startswith("assets/")}

    wanted = set()
    for root, _, files in os.walk(WWW):
        for f in files:
            if not f.endswith((".html", ".js", ".css", ".json")):
                continue
            text = open(os.path.join(root, f), encoding="utf-8", errors="ignore").read()
            for match in re.findall(r"""["'`](data/[\w./-]+\.json)["'`]""", text):
                wanted.add("/" + match)
            for match in re.findall(r"""url\(['"]?(\.\./[^)'"]+\.woff2)""", text):
                wanted.add("/assets/fonts/" + match.split("/")[-1])
            for match in re.findall(r"""["'](assets/[\w./-]+\.(?:css|js|png|svg|jpg))["']""", text):
                wanted.add("/" + match)
    wanted.update({"/index.html", "/data/index.json", "/data/images.json", "/data/similes.json",
                   "/data/curriculum.json", "/data/meta.json", "/assets/css/fonts.css"})
    for letter in "abcdefghijklmnopqrstuvwxyz":
        wanted.add(f"/data/dict/{letter}.json")
        if os.path.exists(os.path.join(WWW, "data", "enrich", f"{letter}.json")):
            wanted.add(f"/data/enrich/{letter}.json")
    for face in os.listdir(os.path.join(WWW, "assets", "fonts")):
        wanted.add("/assets/fonts/" + face)

    failures = 0
    for path in sorted(wanted):
        name = served(path)
        if name is None:
            print("404  ", path)
            failures += 1
        elif "assets/" + name not in assets:
            print("MISS ", path, "->", name)
            failures += 1
        else:
            ext = name.rsplit(".", 1)[-1].lower()
            if ext not in MIME:
                print("MIME ", path, "has no mime type for ." + ext)
                failures += 1

    total = len(assets)
    print(f"checked {len(wanted)} urls against {total} packaged assets")
    print("FAIL" if failures else "all assets resolve")
    sys.exit(1 if failures else 0)


if __name__ == "__main__":
    main()
