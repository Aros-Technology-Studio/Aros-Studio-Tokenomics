#!/usr/bin/env python3
"""Build the portal embed of the Settlement Simulator (v5).

The simulator itself is v4/base-2026-11-15.html, the 15 November simulator,
unchanged in texts, scenarios, inputs and order. v5 adds a visual layer only:
  theme.css   dark window, fan of topic cards, black stage
  fan.js      topic cards as a fan that scrolls left and right
  dots.js     dark palette; institutions in the Today drawing are drawn from dots
  afcview.js  With AFC drawn as the particle system view (bank, AFC core, anchors,
              NodeChain written as AST, recipient's house)
  hook.js     connects a With AFC run to that view
  retime.js   step durations: automated checks in minutes; AFC 11 s from the request
v4/skin.js supplies the full-screen button; sim-i18n.js supplies Georgian.

    python3 docs/portal/simulator-source/v5/build.py [out.html]
writes portal/frontend/public/embed/settlement-simulator.html by default
"""
import pathlib, sys

here = pathlib.Path(__file__).resolve().parent
root = here.parents[3]
page = (here.parent / "v4" / "base-2026-11-15.html").read_text()
rd = lambda n: (here / n).read_text()

def rep(a, b):
    global page
    assert page.count(a) == 1, a[:70]
    page = page.replace(a, b)

# the visual layer's helpers live inside the simulator's own scope
rep("const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;\n",
    "const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;\n" + rd("dots.js") + rd("afcview.js") + rd("hook.js"))
# institution nodes: dots instead of the glass circle
rep("  svgEl('circle',{r, fill:`url(#${T.id}-glass)`, stroke:C.ink, 'stroke-width':1.6}, body);\n",
    "  svgEl('circle',{r, fill:'none', stroke:C.ink, 'stroke-width':1, opacity:.18}, body); v5Dots(body, o, r);\n")
rep("  const ncCircle = svgEl('circle',{r:26, fill:'#FFFFFF', stroke:C.ink, 'stroke-width':1.5}, nc);\n",
    "  const ncCircle = svgEl('circle',{r:26, fill:'none', stroke:C.ink, 'stroke-width':1, opacity:.3}, nc); v5Dots(nc, {label:'AST'}, 30, 'ast');\n")
# the With AFC run draws the system view
rep("    def.build(this, kit(this));\n", "    def.build(this, kit(this));\n    if (def.afc) { this.render(); v5AfcHook(this); }\n")
rep("${this.def.band ? 'target · PoT ≤ 15 min' : 'illustrative'}", "${this.def.afc ? 'AFC time · from the institution’s request' : 'illustrative'}")
# timings
rep("  ...GOV\n];\n", "  ...GOV\n];\n" + rd("retime.js"))
rep("Alerts wait in a manual queue, typically hours.", "Automated screening takes 2–3 minutes; only an alert goes to a manual queue.")
rep("The five AFC steps took minutes;", "The five AFC steps took 11 seconds;")

css = rd("theme.css")
i = page.index("</style>\n</head>")
page = page[:i] + "</style>\n<style>\n" + css + page[i:]
page = page.replace("</head>", '<script src="sim-i18n.js" defer></script>\n</head>', 1)
page = page.replace("</body>", "<script>\n" + (here.parent / "v4" / "skin.js").read_text() + rd("fan.js") + "</script>\n</body>", 1)
out = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else root / "portal/frontend/public/embed/settlement-simulator.html"
out.write_text(page)
print(f"wrote {out} ({len(page):,} bytes)")
