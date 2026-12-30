"""Packs the 3D viewer into a few small files in 3d/app/, so it opens fast.

Run after any change in 3d/ (after tools/light.py, if a house changed):   npm install   (once)   then   python3 tools/build3d.py
"""
import glob, hashlib, json, os, re, shutil, subprocess
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); D = ROOT + "/3d/"
cols = {}
for f in sorted(glob.glob(D + "photos/*.webp")):
    cols[os.path.basename(f)[:-5]] = "#%02x%02x%02x" % Image.open(f).convert("RGB").resize((1, 1), Image.BOX).getpixel((0, 0))
open(D + "colours.js", "w").write("// Average colour of each photo surface, shown until the photo arrives. Written by tools/build3d.py.\nexport default " + json.dumps(cols, separators=(",", ":")) + ";\n")
shutil.rmtree(D + "app", ignore_errors=True)
subprocess.run([ROOT + "/node_modules/.bin/esbuild", D + "viewer.js", "--bundle", "--splitting", "--format=esm", "--minify", "--target=safari15.4", "--legal-comments=none",
                "--outdir=" + D + "app", "--entry-names=[name]-[hash]", "--chunk-names=[name]-[hash]", "--metafile=" + D + "app/meta.json", "--log-level=warning"], check=True)
meta = json.load(open(D + "app/meta.json"))["outputs"]; os.remove(D + "app/meta.json")
name = {os.path.basename(o.get("entryPoint", "")): "app/" + os.path.basename(k) for k, o in meta.items()}
shared = ["app/" + os.path.basename(k) for k, o in meta.items() if not o.get("entryPoint")]
houses = {h: name[h + ".js"] for h in ("mbezi-beach", "mikocheni", "mbezi", "tegeta")}
start = f"""<!--app-->{"".join(f'<link rel="modulepreload" href="{s}">' for s in shared)}
<script>{{const H={json.dumps(houses, separators=(",", ":"))},h=H[location.hash.slice(1)]?location.hash.slice(1):"mikocheni",a=(r,u,x)=>document.head.append(Object.assign(document.createElement("link"),{{rel:r,href:u}},x));a("modulepreload",H[h]);a("preload","light-"+h+".webp",{{as:"fetch",crossOrigin:"anonymous"}});document.querySelector("#wait").style.backgroundImage="url(../photos/"+h+"-1-480.webp)"}}</script>
<script type="module" src="{name["viewer.js"]}"></script><!--/app-->"""
page = open(D + "index.html").read()
page = re.sub(r"<!--app-->(.*?<!--/app-->)?", lambda m: start, page, count=1, flags=re.S)
open(D + "index.html", "w").write(page)
print({k: str(os.path.getsize(D + v) // 1024) + " KB" for k, v in name.items() if k}, "shared", [os.path.getsize(D + s) // 1024 for s in shared])
