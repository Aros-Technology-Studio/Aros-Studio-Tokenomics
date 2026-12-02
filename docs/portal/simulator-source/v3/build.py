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
data_ka = json.loads(json.dumps(data_en))
ka_path = here / "data.ka.json"
if ka_path.exists():
    # data.ka.json maps "<no>.<path>" to Georgian text; anything missing stays English
    ka = json.loads(ka_path.read_text())
    for s in data_ka["scenarios"]:
        no = s["no"]
        for k in ("name", "verdict", "mandate", "outcome", "assumption"):
            s[k] = ka.get(f"{no}.{k}", s.get(k))
        for k in ("today", "next", "note"):
            if k in s.get("windows", {}):
                s["windows"][k] = ka.get(f"{no}.windows.{k}", s["windows"][k])
        for k in ("inst", "recv", "before"):
            if s["flow"].get(k):
                s["flow"][k] = ka.get(f"{no}.flow.{k}", s["flow"][k])
        for track in ("today", "next"):
            for j, st in enumerate(s[track]):
                st[0] = ka.get(f"{no}.{track}.{j}.t", st[0])
                st[1] = ka.get(f"{no}.{track}.{j}.d", st[1])
                if len(st) > 2:
                    for f in ("time", "note"):
                        if st[2].get(f):
                            st[2][f] = ka.get(f"{no}.{track}.{j}.{f}", st[2][f])
dump = lambda d: json.dumps(d, ensure_ascii=False)
sim = (here / "template.html").read_text().replace("__DATA_KA__", dump(data_ka)).replace("__DATA__", dump(data_en))
page = (here / "host.html").read_text().replace("__SRCDOC__", html.escape(sim, quote=True))
out = root / "portal/frontend/public/embed/settlement-simulator.html"
out.write_text(page)
print(f"wrote {out.relative_to(root)} ({len(page):,} bytes)")
