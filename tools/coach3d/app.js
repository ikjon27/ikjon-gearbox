/* IKJON 3D coach for the football app. Build:
   npx esbuild tools/coach3d/app.js --bundle --minify --format=iife --outfile=football/coach3d/coach3d.js   (three 0.170)
   The same file runs as a worker, which only builds the player's body. */
import * as THREE from "three";
import { buildParts, setParts } from "./coach3d.js";
import { Stage } from "./stage.js";
import META from "./moves.meta.json";
const ATT = ["position", "normal", "color", "skinIndex", "skinWeight", "uv"];
if (typeof document === "undefined") {
  onmessage = e => {
    const g = buildParts(e.data), all = [...g, g.number], move = [];
    const out = all.map(x => { const o = { index: new Uint32Array(x.index.array) }; move.push(o.index.buffer); for (const a of ATT) if (x.attributes[a]) { const t = x.attributes[a]; o[a] = [t.array, t.itemSize]; move.push(t.array.buffer); } return o; });
    postMessage(out, move);
  };
} else {
  const me = document.currentScript.src, dir = me.replace(/[^/]*$/, "");
  const body = () => new Promise((ok, no) => {
    const w = new Worker(me); const t = setTimeout(() => no(new Error("slow")), 60000);
    w.onerror = no;
    w.onmessage = e => { clearTimeout(t); w.terminate(); const gs = e.data.map(o => { const g = new THREE.BufferGeometry(); for (const a of ATT) if (o[a]) g.setAttribute(a, new THREE.BufferAttribute(o[a][0], o[a][1])); g.setIndex(new THREE.BufferAttribute(o.index, 1)); return g; }); setParts("ikjon", gs.slice(0, -1), gs.at(-1)); ok(); };
    w.postMessage("ikjon");
  });
  const load = async k => {
    const r = await fetch(dir + "m/" + k + ".bin"); if (!r.ok) throw new Error(k);
    const a = new Int16Array(await r.arrayBuffer()), m = META[k], f = [], b = m.w > 79 ? [] : undefined;
    for (let i = 0; i < a.length; i += m.w) { const v = new Array(79); for (let j = 0; j < 79; j++) v[j] = a[i + j] / (j < 3 ? 1000 : 32767); f.push(v); if (b) b.push([a[i + 79] / 1000, a[i + 80] / 1000, a[i + 81] / 1000]); }
    return { ...m, f, b };
  };
  let one;
  window.IK3D = {
    /* one player for the whole app; its element moves to where it is needed */
    start: (onCaption, onLost, look) => one ||= (async () => { await body(); const el = document.createElement("div"); el.className = "s3c"; el.style.cssText = "width:320px;height:240px"; const st = new Stage(el, { onCaption, load, dpr: 1.75 }); if (look) st.look(look); st.r.domElement.addEventListener("webglcontextlost", () => onLost && onLost()); return st; })()
  };
}
