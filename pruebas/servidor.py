"""Para las pruebas: sirve la carpeta de un index.html y da su dirección."""
import os
import functools, http.server, threading
def sirve(path):  # el juego se abre por http, como en la tablet (con file:// no se cargan las imágenes del pueblo)
    class H(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *a): pass
    class S(http.server.ThreadingHTTPServer):
        def handle_error(self, *a): pass
    p = os.path.abspath(path); s = S(('127.0.0.1', 0), functools.partial(H, directory=os.path.dirname(p))); threading.Thread(target=s.serve_forever, daemon=True).start()
    return f'http://127.0.0.1:{s.server_port}/{os.path.basename(p)}'
