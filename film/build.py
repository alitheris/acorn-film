#!/usr/bin/env python3
"""build.py - puts all engine files and the example story into ONE file, studio_all.html, that opens with a double click."""
import pathlib, re
H = pathlib.Path(__file__).resolve().parent
page = (H / "studio.html").read_text(encoding="utf8")
def one(m):
    code = (H / m.group(1)).read_text(encoding="utf8")
    return "<script>\n" + code.replace("</script", "<\\/script") + "\n</script>"
story = (H / "stories" / "first.js").read_text(encoding="utf8").replace("</script", "<\\/script")
page = page.replace("<script src=", '<script type="text/plain" id="story0">\n' + story + "\n</script>\n<script src=", 1)
page = re.sub(r'<script src="([^"]+)"></script>', one, page)
(H / "studio_all.html").write_text(page, encoding="utf8"); print("studio_all.html", len(page) // 1024, "KB")
