"""Builds rehab/i18n/uz.json and ru.json (English text -> translation) for assets/lang.js.
Run after changing text in the rehab app:  python3 tools/build_app_i18n.py
Guide translations are reused. Text that only the app has is in tools/i18n/app_strings_*.txt,
one line each:  English | Uzbek | Russian
  #        any number, kept in the same order ({1}, {2} … when the order changes)
  {a} {b}  text that is translated by itself"""
import glob, json, os
I = "tools/i18n/"
app = {"uz": {}, "ru": {}}
for f in sorted(glob.glob(I + "app_strings_*.txt")):
    for n, line in enumerate(open(f, encoding="utf-8"), 1):
        if not line.strip(): continue
        p = [x.strip() for x in line.rstrip("\n").split(" | ")]
        if len(p) != 3: raise SystemExit(f"{f}:{n}: needs exactly 3 parts")
        for t in p[1:]:
            if "{1}" not in t and "{2}" not in t and t.count("#") != p[0].count("#"): raise SystemExit(f"{f}:{n}: numbers do not match: {t}")
        app["uz"][p[0]], app["ru"][p[0]] = p[1], p[2]
MON = "yanvar fevral mart aprel may iyun iyul avgust sentabr oktabr noyabr dekabr".split()
for m in MON:
    for k in (f"#-{m}", f"#-{m} #"): app["uz"][k] = k
for d in "yakshanba dushanba seshanba chorshanba payshanba juma shanba".split(): app["uz"][d] = d
os.makedirs("rehab/i18n", exist_ok=True)
for L in ("uz", "ru"):
    out = {}
    for f in (f"{L}.json", f"anat_{L}.json", f"lib_{L}.json"):
        out.update({" ".join(k.split()): v for k, v in json.load(open(I + f, encoding="utf-8")).items() if isinstance(v, str) and v})
    out.update(app[L])
    json.dump(out, open(f"rehab/i18n/{L}.json", "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
    print(L, len(out))
