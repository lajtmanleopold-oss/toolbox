# Sastavlja www/index.html i www/manifest.json iz src/. Pokretanje: python3 build.py
import json, pathlib
root = pathlib.Path(__file__).parent
html = (root/"src/app.html").read_text(encoding="utf-8")
js = (root/"src/tol.js").read_text(encoding="utf-8") + "\n" + (root/"src/threads.js").read_text(encoding="utf-8")
(root/"www/index.html").write_text(html.replace("/*TOL*/", js), encoding="utf-8")
manifest = {
 "name": "Toolbox", "short_name": "Toolbox",
 "description": "ISO 286, ISO 2768, ISO 13920 i navoji za proizvodnju i kontrolu.",
 "start_url": "./index.html", "scope": "./", "display": "standalone", "orientation": "portrait",
 "background_color": "#f7f9fc", "theme_color": "#f7f9fc", "lang": "hr",
 "icons": [
  {"src": "icons/icon-192.png", "sizes": "192x192", "type": "image/png", "purpose": "any"},
  {"src": "icons/icon-512.png", "sizes": "512x512", "type": "image/png", "purpose": "any"},
  {"src": "icons/icon-maskable-512.png", "sizes": "512x512", "type": "image/png", "purpose": "maskable"}
 ]
}
(root/"www/manifest.json").write_text(json.dumps(manifest, ensure_ascii=False, indent=2), encoding="utf-8")
