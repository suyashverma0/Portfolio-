"""Bundles the project into one self-contained HTML file (for hosting as a single page).
Usage: python3 build.py  ->  dist/portfolio.html"""
import base64, os, re
root = os.path.dirname(os.path.abspath(__file__))
rd = lambda p, m="r": open(os.path.join(root, p), m).read() if m == "r" else open(os.path.join(root, p), m).read()
mime = {"jpg": "image/jpeg", "svg": "image/svg+xml", "pdf": "application/pdf"}
def uri(path):
    ext = path.rsplit(".", 1)[1]
    return "data:%s;base64,%s" % (mime[ext], base64.b64encode(rd(path, "rb")).decode())
html = rd("index.html")
def css(m):
    c = rd(m.group(1))
    return "<style>\n" + re.sub(r'url\(["\']?\.\./(assets/[^)"\']+)["\']?\)', lambda u: 'url("%s")' % uri(u.group(1)), c) + "\n</style>"
html = re.sub(r'<link rel="stylesheet" href="(css/[^"]+)">', css, html)
def js(m):
    s = rd(m.group(1))
    s = re.sub(r'"(assets/images/[^"]+\.jpg)"', lambda u: '"%s"' % uri(u.group(1)), s)
    return "<script>\n" + s + "\n</script>"
html = re.sub(r'<script src="(js/[^"]+)"></script>', js, html)
html = html.replace('<script>\n/* Résumé', '<script>window.RESUME_B64="%s";</script>\n<script>\n/* Résumé' % base64.b64encode(rd("assets/Suyash_Verma_Resume.pdf", "rb")).decode(), 1)
os.makedirs(os.path.join(root, "dist"), exist_ok=True)
open(os.path.join(root, "dist/portfolio.html"), "w").write(html)
print("dist/portfolio.html", len(html) // 1024, "KB")
