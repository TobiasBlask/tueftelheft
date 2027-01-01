# Kleiner Testserver: python3 tests/server.py  →  http://localhost:4173
# Die gebaute Web-App ansehen: python3 tests/server.py webapp 4174
import http.server, os, functools, sys
class H(http.server.SimpleHTTPRequestHandler):
    def end_headers(self): self.send_header('Cache-Control', 'no-store'); super().end_headers()
    def log_message(self, *a): pass
class S(http.server.ThreadingHTTPServer): request_queue_size = 128; daemon_threads = True
wurzel = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ordner = os.path.join(wurzel, sys.argv[1]) if len(sys.argv) > 1 else wurzel
S(('127.0.0.1', int(sys.argv[2]) if len(sys.argv) > 2 else 4173), functools.partial(H, directory=ordner)).serve_forever()
