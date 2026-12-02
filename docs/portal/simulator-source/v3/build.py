#!/usr/bin/env python3
"""Build the portal embed of the Settlement Simulator (v3).

template.html holds the simulator (canvas particle engine, scenario rail, story);
data.json holds the twelve scenarios; host.html is the framed window (smaller /
full screen) that wraps the simulator in an iframe via srcdoc.

    python3 docs/portal/simulator-source/v3/build.py
writes portal/frontend/public/embed/settlement-simulator.html
"""
import html
import json
import pathlib

here = pathlib.Path(__file__).resolve().parent
root = here.parents[3]
data_en = json.loads((here / "data.json").read_text())
dump = lambda d: json.dumps(d, ensure_ascii=False)
sim = (here / "template.html").read_text().replace("__DATA__", dump(data_en))
page = (here / "host.html").read_text().replace("__SRCDOC__", html.escape(sim, quote=True))
out = root / "portal/frontend/public/embed/settlement-simulator.html"
out.write_text(page)
print(f"wrote {out.relative_to(root)} ({len(page):,} bytes)")
