#!/usr/bin/env python3
"""Headless smoke test for the studio.

Catches the class of bug that a scripted click cannot: an element that covers the
page and swallows real pointer events. Checks hit-testing at each nav link, that
every tab actually renders, and that the search dropdown opens.

    python3 scripts/smoke.py
"""
import http.server
import json
import os
import re
import socketserver
import subprocess
import sys
import threading

# SMOKE_ROOT lets the same checks run against the bytes inside the APK
ROOT = os.environ.get("SMOKE_ROOT") or os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PROBE = "_smoke.html"
NAV = ["Dictionary", "Thesaurus", "Similes", "Learning", "Notebook"]

PAGE = """<!doctype html><meta charset="utf-8"><title>smoke</title>
<body><pre id="out">running</pre>
<iframe id="f" src="/index.html" style="width:1280px;height:800px;border:0"></iframe>
<script>
const out = document.getElementById("out");
const log = (m) => { out.textContent += "\\n" + m; };
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const LABELS = %s;
window.addEventListener("load", async () => {
  await wait(5000);
  const frame = document.getElementById("f");
  const d = frame.contentDocument;
  const w = frame.contentWindow;
  try {
    log("rendered " + d.querySelectorAll("#view > *").length);
    log("modal " + w.getComputedStyle(d.getElementById("modal-root")).display);
    const blocking = [...d.querySelectorAll("body *")].filter((el) => {
      const r = el.getBoundingClientRect();
      const s = w.getComputedStyle(el);
      return s.position === "fixed" && s.pointerEvents !== "none" && s.display !== "none" &&
             r.width > innerWidth * 0.9 && r.height > innerHeight * 0.9;
    });
    log("blockers " + (blocking.length ? blocking.map((el) => el.tagName + "." + (el.className || "")).join(",") : "none"));
    for (const label of LABELS) {
      const link = [...d.querySelectorAll(".sidebar a")].find((a) => a.textContent.includes(label));
      if (!link) { log("nav " + label + " missing"); continue; }
      const r = link.getBoundingClientRect();
      const hit = d.elementFromPoint(Math.round(r.left + r.width / 2), Math.round(r.top + r.height / 2));
      const reachable = !!hit && (hit === link || link.contains(hit));
      hit && hit.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true, view: w }));
      await wait(1400);
      const drew = d.querySelectorAll("#view .page-title, #view .page-head, #view h1, #view .card").length;
      log("nav " + label + " reachable=" + reachable + " hash=" + w.location.hash + " drew=" + (drew > 0));
    }
    const input = d.getElementById("global-search");
    input.focus();
    input.value = "seren";
    input.dispatchEvent(new w.Event("input", { bubbles: true }));
    await wait(2500);
    log("search " + d.querySelectorAll("#search-results .sr-item").length);
  } catch (e) { log("PROBE " + e.message); }
  out.textContent += "\\nDONE";
});
</script>""" % json.dumps(NAV)


def chromium():
    for name in ("chromium", "chromium-browser", "google-chrome"):
        if subprocess.run(["which", name], capture_output=True).returncode == 0:
            return name
    sys.exit("chromium not found")


def main():
    probe = os.path.join(ROOT, PROBE)
    with open(probe, "w") as fh:
        fh.write(PAGE)
    handler = lambda *a, **kw: http.server.SimpleHTTPRequestHandler(*a, directory=ROOT, **kw)
    socketserver.TCPServer.allow_reuse_address = True
    with socketserver.TCPServer(("127.0.0.1", 0), handler) as httpd:
        port = httpd.server_address[1]
        threading.Thread(target=httpd.serve_forever, daemon=True).start()
        try:
            html = subprocess.run(
                [chromium(), "--headless=new", "--no-sandbox", "--disable-gpu", "--hide-scrollbars",
                 "--window-size=1400,900", "--virtual-time-budget=30000", "--dump-dom",
                 f"http://127.0.0.1:{port}/{PROBE}"],
                capture_output=True, text=True, timeout=180,
            ).stdout
        finally:
            httpd.shutdown()
            os.remove(probe)

    block = re.search(r"<pre id=\"out\">(.*?)</pre>", html, re.S)
    if not block:
        sys.exit("FAIL: probe produced no output")
    lines = [l.strip() for l in block.group(1).splitlines() if l.strip() and l.strip() != "running"]

    fails = []
    for line in lines:
        print("  " + line)
        if line.startswith("rendered") and line.split()[1] == "0":
            fails.append("the app rendered nothing")
        if line.startswith("modal") and not line.endswith("none"):
            fails.append("modal-root is visible: " + line)
        if line.startswith("blockers") and not line.endswith("none"):
            fails.append("full-screen element over the page: " + line)
        if line.startswith("nav") and ("reachable=false" in line or "drew=false" in line):
            fails.append("tab not usable: " + line)
        if line.startswith("search") and line.split()[1] == "0":
            fails.append("search returned no suggestions")
        if line.startswith("PROBE"):
            fails.append(line)

    if "DONE" not in block.group(1):
        fails.append("probe did not finish")
    if fails:
        print("\nFAIL")
        for f in fails:
            print("  - " + f)
        sys.exit(1)
    print("\nPASS: every tab is reachable and renders, search answers, nothing covers the page")


if __name__ == "__main__":
    main()
