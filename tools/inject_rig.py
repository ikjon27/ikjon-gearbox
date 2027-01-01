"""Puts tools/rehab_rig.js (the coach figure) and tools/rehab_rig_play.js (the player) into rehab/index.html.
Run after editing either file:  python3 tools/inject_rig.py"""
import os, re
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
f = os.path.join(R, "rehab", "index.html"); s = open(f, encoding="utf-8").read()
def put(s, name, src, a, b):
    code = open(os.path.join(R, "tools", src), encoding="utf-8").read().strip() + "\n"
    m0, m1 = f"/* ===== {name} START", f"/* ===== {name} END ===== */\n"
    if m0 in s:
        i = s.index(m0); j = s.index(m1) + len(m1)
    else:
        i = s.index(a); j = s.index(b, i)
    return s[:i] + code + s[j:]
s = put(s, "RIG v2", "rehab_rig.js", "function figSVG(p,pr){", "\n/* poses & templates */")
# the player needs every template, so it replaces the old one-liner block and runs after the last Object.assign(TPL, ...)
m0, m1 = "/* ===== RIG PLAYER START", "/* ===== RIG PLAYER END ===== */\n"
code = open(os.path.join(R, "tools", "rehab_rig_play.js"), encoding="utf-8").read().strip() + "\n"
if m0 in s:
    i = s.index(m0); j = s.index(m1) + len(m1); s = s[:i] + code + s[j:]
else:
    i = s.index("const reduceMotion=matchMedia"); j = s.index("/* Free Exercise DB photos"); s = s[:i] + s[j:]
    k = s.index("});\n", s.index(" thoracic_ext:T(")) + 4; s = s[:k] + code + s[k:]
open(f, "w", encoding="utf-8").write(s); print("rig injected", len(s))
