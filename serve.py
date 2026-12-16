#!/usr/bin/env python3
"""Static server with gzip compression for the Lumen app."""
import gzip, http.server, io, os, socketserver, sys

PORT = int(os.environ.get("PORT", "12000"))
ROOT = os.path.dirname(os.path.abspath(__file__))
COMPRESSIBLE = (".json", ".js", ".css", ".html", ".svg", ".txt")


class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *a, **kw):
        super().__init__(*a, directory=ROOT, **kw)

    def end_headers(self):
        self.send_header("Cache-Control", "no-cache")
        self.send_header("Access-Control-Allow-Origin", "*")
        super().end_headers()

    def do_GET(self):
        path = self.translate_path(self.path)
        if os.path.isdir(path):
            path = os.path.join(path, "index.html")
        if not os.path.isfile(path):
            return super().do_GET()
        ext = os.path.splitext(path)[1].lower()
        accepts = self.headers.get("Accept-Encoding", "")
        if ext in COMPRESSIBLE and "gzip" in accepts:
            with open(path, "rb") as f:
                data = f.read()
            body = gzip.compress(data, 5)
            self.send_response(200)
            self.send_header("Content-Type", self.guess_type(path))
            self.send_header("Content-Encoding", "gzip")
            self.send_header("Content-Length", str(len(body)))
            self.end_headers()
            self.wfile.write(body)
            return
        return super().do_GET()

    def log_message(self, fmt, *args):
        pass


class Server(socketserver.ThreadingTCPServer):
    allow_reuse_address = True
    daemon_threads = True


if __name__ == "__main__":
    with Server(("0.0.0.0", PORT), Handler) as httpd:
        print(f"Lumen running at http://localhost:{PORT}")
        httpd.serve_forever()
