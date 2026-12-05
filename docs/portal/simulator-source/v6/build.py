"""Build the v6 simulator: the owner's v5 file (15 November simulator + v5 visual layer), with only the topic-card
screen changed to a scroll/swipe fan.
Usage: python3 v6/build.py OUT.html
From the owner's v5 file, unchanged: scenarios, steps, captions, timing (retime.js), the v5 look (v5skin.css), the v5
playback engine with the With AFC particle view (v5engine.js) and the full-screen button (fsbtn.js).
New in v6: the fan of topic cards (fan.css, fan.js). No arrow buttons; wheel, trackpad, finger swipe and keyboard."""
import sys, os
out = sys.argv[1]
here = os.path.dirname(os.path.abspath(__file__))
rd = lambda n: open(os.path.join(here, n), encoding='utf-8').read()
s = rd('base-2026-11-15.html')

def swap(old, new, count=1):
    global s
    assert s.count(old) == count, (old[:60], s.count(old))
    s = s.replace(old, new)

# 1 · CSS: the base rules stay; the owner's v5 look follows them, then the v6 fan rules
a = s.index('/* Layout v2: one fixed-size frame; one screen at a time.'); b = s.index('</style>', a)
s = s[:b] + '</style>\n<style>\n' + rd('v5skin.css') + rd('fan.css') + s[b:]
swap('<title>Settlement Simulator</title>\n', '<title>Settlement Simulator</title>\n')
s = s.replace('</head>', '<script src="sim-i18n.js" defer></script>\n</head>', 1)

# 2 · markup: the topic cards stand in a fan stage (no arrow buttons)
swap('<div class="cards" id="cards"></div>',
     '<div class="arc" id="arc" aria-roledescription="carousel" aria-label="Topics">'
     '<div class="arc__stage cards" id="cards"></div>'
     '<span class="arc__count" id="arcCount" aria-live="polite"></span>'
     '<p class="arc__hint">Scroll or swipe to turn the cards. Tap the front card to open it.</p></div>')

# 3 · clock label of the With AFC run (owner's retime)
swap("${this.def.band ? 'target · PoT ≤ 15 min' : 'illustrative'}",
     "${this.def.afc ? 'AFC time · from the institution’s request' : (this.def.band ? 'target · PoT ≤ 15 min' : 'illustrative')}")

# 4 · scripts inside the simulator's own scope
app = '/* ---------- app: one frame, one screen at a time'
swap(app, rd('retime.js') + '\n' + app)
# owner's v5 engine edits: dark palette and dot drawings, particle view for With AFC
reduce_ = "const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;\n"
swap(reduce_, reduce_ + rd('v5engine.js'))
swap("  svgEl('circle',{r, fill:`url(#${T.id}-glass)`, stroke:C.ink, 'stroke-width':1.6}, body);",
     "  svgEl('circle',{r, fill:'none', stroke:C.ink, 'stroke-width':1, opacity:.18}, body); v5Dots(body, o, r);")
swap("const ncCircle = svgEl('circle',{r:26, fill:'#FFFFFF', stroke:C.ink, 'stroke-width':1.5}, nc);",
     "const ncCircle = svgEl('circle',{r:26, fill:'none', stroke:C.ink, 'stroke-width':1, opacity:.3}, nc); v5Dots(nc, {label:'AST'}, 30, 'ast');")
swap("    def.build(this, kit(this));\n    this.render();\n  }", "    def.build(this, kit(this));\n    if (def.afc) { this.render(); v5AfcHook(this); }\n    this.render();\n  }")
tail = '  window.addEventListener(\'load\', post); post();\n}\n'
a = s.index(tail) + len(tail); b = s.index('})();', a)
assert s[a:b].strip() == '', repr(s[a:b][:80])
s = s[:a] + rd('fan.js') + s[a:]

s = s.replace('</body>', rd('fsbtn.js') + '</body>', 1)
open(out, 'w', encoding='utf-8').write(s)
print('built', out, len(s)//1024, 'KB')
