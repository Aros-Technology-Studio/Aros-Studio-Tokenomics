"""Build the v6 simulator: the 15 November simulator (base-2026-11-15.html, verbatim) with a new look only.
Usage: python3 v6/build.py OUT.html
Scenarios, steps, captions, inputs, counters and the result window stay as they are in the base file.
Added: the owner's 2026-12-03 retime (retime.js, verbatim from the owner's file), the dark skin (skin.css),
the particle stage (stage.js) and the scroll/swipe fan of topic cards (fan.js)."""
import sys, os
out = sys.argv[1]
here = os.path.dirname(os.path.abspath(__file__))
rd = lambda n: open(os.path.join(here, n), encoding='utf-8').read()
s = rd('base-2026-11-15.html')

def swap(old, new, count=1):
    global s
    assert s.count(old) == count, (old[:60], s.count(old))
    s = s.replace(old, new)

# 1 · CSS: the base layout rules are replaced by the dark skin (fonts stay)
a = s.index('/* Layout v2: one fixed-size frame; one screen at a time.'); b = s.index('</style>', a)
s = s[:a] + rd('skin.css') + s[b:]

# 2 · markup: star field behind the page; the topic cards stand in a fan stage (no arrows)
swap('<body>\n', '<body>\n<canvas class="sky" id="sky" aria-hidden="true"></canvas>\n')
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
swap(app, rd('retime.js') + '\n' + rd('prelude.js') + '\n' + rd('stage.js') + '\n' + app)
tail = '  window.addEventListener(\'load\', post); post();\n}\n'
a = s.index(tail) + len(tail); b = s.index('})();', a)
assert s[a:b].strip() == '', repr(s[a:b][:80])
s = s[:a] + rd('fan.js') + s[a:]

open(out, 'w', encoding='utf-8').write(s)
print('built', out, len(s)//1024, 'KB')
