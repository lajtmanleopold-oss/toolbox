# Izrađuje ikone (web i Android). Pokreće se u GitHub Actions nakon "npx cap add android".
import pathlib, sys
from PIL import Image, ImageDraw
BLUE, LIGHT = "#0b57d0", "#f7f9fc"
root = pathlib.Path(__file__).resolve().parent.parent

def draw(size, scale=1.0, bg=BLUE, transparent=False):
    im = Image.new("RGBA", (size, size), (0, 0, 0, 0) if transparent else bg)
    d = ImageDraw.Draw(im); c = size / 2; r = size * 0.30 * scale
    d.ellipse([c - r, c - r, c + r, c + r], outline="white", width=max(2, int(size * 0.05 * scale)))
    r2 = r * 0.38
    d.ellipse([c - r2, c - r2, c + r2, c + r2], fill="white")
    return im

def round_mask(im):
    m = Image.new("L", im.size, 0); ImageDraw.Draw(m).ellipse([0, 0, im.size[0] - 1, im.size[1] - 1], fill=255)
    out = Image.new("RGBA", im.size, (0, 0, 0, 0)); out.paste(im, (0, 0), m); return out

# web
icons = root / "www/icons"; icons.mkdir(parents=True, exist_ok=True)
draw(192).save(icons / "icon-192.png"); draw(512).save(icons / "icon-512.png"); draw(512, 0.8).save(icons / "icon-maskable-512.png"); draw(180).convert("RGB").save(icons / "apple-touch-icon.png")

res = root / "android/app/src/main/res"
if "--android" in sys.argv and res.exists():
    dens = {"mdpi": 1, "hdpi": 1.5, "xhdpi": 2, "xxhdpi": 3, "xxxhdpi": 4}
    for k, f in dens.items():
        dd = res / ("mipmap-" + k); dd.mkdir(exist_ok=True)
        s = int(48 * f); draw(s).save(dd / "ic_launcher.png"); round_mask(draw(s)).save(dd / "ic_launcher_round.png")
        draw(int(108 * f), 0.62, transparent=True).save(dd / "ic_launcher_foreground.png")
    for p in res.rglob("ic_launcher_background.xml"):
        p.write_text('<?xml version="1.0" encoding="utf-8"?>\n<resources>\n    <color name="ic_launcher_background">#0B57D0</color>\n</resources>\n')
    # početni zaslon: svijetla pozadina s ikonom
    for p in res.rglob("splash.png"):
        w, h = Image.open(p).size
        im = Image.new("RGB", (w, h), LIGHT); s = int(min(w, h) * 0.28)
        ic = round_mask(draw(s)); im.paste(ic, ((w - s) // 2, (h - s) // 2), ic); im.save(p)
    for p in res.rglob("colors.xml"):
        t = p.read_text()
        import re
        t = re.sub(r'(name="colorPrimary(Dark)?">)[^<]*', r'\g<1>#0B57D0', t); p.write_text(t)
    print("Android ikone i splash izrađeni.")
