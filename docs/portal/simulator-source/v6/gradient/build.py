"""Build the gradient variant: the v6 simulator (same texts, steps, order and timing) with the gradient style layer.
Usage: python3 v6/gradient/build.py OUT.html [--live]
--live keeps the production title (owner approval 2026-12-05: this variant is the portal simulator)."""
import sys, os, subprocess
out = sys.argv[1]
live = '--live' in sys.argv[2:]
here = os.path.dirname(os.path.abspath(__file__))
subprocess.run([sys.executable, os.path.join(here, '..', 'build.py'), out], check=True, stdout=subprocess.DEVNULL)
s = open(out, encoding='utf-8').read()
css = open(os.path.join(here, 'gradient.css'), encoding='utf-8').read()
assert s.count('</head>') == 1
s = s.replace('</head>', '<style>\n' + css + '</style>\n</head>', 1)
if not live:
    s = s.replace('<title>Settlement Simulator</title>', '<title>Settlement Simulator · gradient variant</title>', 1)
open(out, 'w', encoding='utf-8').write(s)
print('built', out, len(s)//1024, 'KB')
