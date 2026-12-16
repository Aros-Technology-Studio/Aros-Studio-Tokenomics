#!/usr/bin/env python3
"""Build the portal embed of the Settlement Simulator (v4).

base-2026-11-15.html is the simulator exactly as it was on 15 November 2026
(commit 97f73de). skin.css and skin.js add the new visual layer only; the
base file's texts, scenarios and logic are untouched. sim-i18n.js (same folder
as the embed) supplies Georgian.

    python3 docs/portal/simulator-source/v4/build.py
writes portal/frontend/public/embed/settlement-simulator.html
"""
import pathlib

here = pathlib.Path(__file__).resolve().parent
root = here.parents[3]
page = (here / "base-2026-11-15.html").read_text()
css = (here / "skin.css").read_text()
js = (here / "skin.js").read_text()
assert page.count("</style>\n") >= 1 and page.count("</body>") == 1
i = page.index("</style>\n</head>") if "</style>\n</head>" in page else page.rindex("</style>")
page = page[:i] + "</style>\n<style>\n" + css + page[i:]
page = page.replace("</head>", '<script src="sim-i18n.js" defer></script>\n</head>', 1)
page = page.replace("</body>", "<script>\n" + js + "</script>\n</body>", 1)
out = root / "portal/frontend/public/embed/settlement-simulator.html"
out.write_text(page)
print(f"wrote {out.relative_to(root)} ({len(page):,} bytes)")
