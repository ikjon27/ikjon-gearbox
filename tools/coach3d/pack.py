"""Packs recorded moves (JSON from moves.py / rohr.py) into small binary files for the app.
Each frame: pelvis x y z (mm), 19 rotations x 4, ball x y z (mm). The facts about each move go to moves.meta.json."""
import json, glob, os, sys
import numpy as np
SRC, OUT = sys.argv[1], sys.argv[2]
os.makedirs(OUT, exist_ok=True); meta = {}
for p in sorted(glob.glob(SRC + "/*.json")):
    k = os.path.basename(p)[:-5]; d = json.load(open(p)); f = np.array(d.pop("f")); b = d.pop("b", None); d.pop("name", None)
    a = np.concatenate([f[:, :3] * 1000, f[:, 3:] * 32767] + ([np.clip(np.array(b) * 1000, -32000, 32000)] if b else []), axis=1)
    np.round(np.clip(a, -32767, 32767)).astype("<i2").tofile(f"{OUT}/{k}.bin"); d["w"] = a.shape[1]; meta[k] = d
json.dump(meta, open("tools/coach3d/moves.meta.json", "w"), separators=(",", ":"))
print(len(meta), sum(os.path.getsize(x) for x in glob.glob(OUT + "/*.bin")) // 1024, "KB")
