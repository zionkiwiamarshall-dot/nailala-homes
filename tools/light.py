"""Works out how daylight spreads through a 3D house and saves it as 3d/light-<house>.webp.

Run this after any change to 3d/<house>.js, 3d/real.js or 3d/kit.js:   python3 tools/light.py mikocheni
Then run python3 tools/build3d.py. Needs: npm install, and pip install playwright embreex numpy scipy pillow
"""
import base64, functools, http.server, json, os, sys, threading
import numpy as np
from PIL import Image
from scipy.sparse import coo_matrix
from scipy.spatial import cKDTree
from playwright.sync_api import sync_playwright
import embreex.rtcore_scene as rs
from embreex.mesh_construction import TriangleMesh

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
THREE = os.path.join(ROOT, 'node_modules/three')
HOUSE = sys.argv[1]
RAYS, BOUNCES, TOP = int(os.environ.get('RAYS', 384)), 5, 4.0
rng = np.random.default_rng(1)

DUMP = """async h=>{const R=await (await import('./'+h+'.js')).default(true),all=R.all,K=await import('./kit.js');
const b64=a=>{const u=new Uint8Array(a.buffer);let s='';for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode(...u.subarray(i,i+32768));return btoa(s)};
const avg=new Map(),mean=t=>{if(!t)return[1,1,1];const k=t.source.uuid;if(!avg.has(k)){const c=document.createElement('canvas');c.width=c.height=32;const g=c.getContext('2d');g.drawImage(t.image,0,0,32,32);const d=g.getImageData(0,0,32,32).data,s=[0,0,0];for(let i=0;i<d.length;i+=4)for(let j=0;j<3;j++)s[j]+=Math.pow(d[i+j]/255,2.2)/1024;avg.set(k,s)}return avg.get(k)};
return{indoor:R.indoor,lamps:R.lamps,day:R.day,ms:all.map(o=>{const g=o.geometry.clone().applyMatrix4(o.matrixWorld),ms=[o.material].flat(),m=ms[0],a=mean(m.map);
const gr=ms.length>1?o.geometry.groups.map(q=>{const m=ms[q.materialIndex],a=mean(m.map);return[q.start/3,q.count/3,m.color.r*a[0],m.color.g*a[1],m.color.b*a[2]]}):null;
return{p:b64(new Float32Array(g.attributes.position.array)),n:b64(new Float32Array(g.attributes.normal.array)),i:b64(new Uint32Array(g.index?g.index.array:[...Array(g.attributes.position.count).keys()])),c:[m.color.r*a[0],m.color.g*a[1],m.color.b*a[2]],gr,basic:!!m.isMeshBasicMaterial,clear:!!m.transparent,two:m.side===2,glass:m===K.glass,glow:m===K.glow,mat:o.matrixWorld.elements,box:(o.geometry.computeBoundingBox(),[o.geometry.boundingBox.min.toArray(),o.geometry.boundingBox.max.toArray()])}})}}"""

def dump():
    class Q(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *a): pass
    srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Q, directory=ROOT))
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    page = '<!doctype html><script type="importmap">{"imports":{"three":"../node_modules/three/build/three.module.js","three/addons/":"../node_modules/three/examples/jsm/"}}</script>'
    with sync_playwright() as p:
        b = p.chromium.launch(args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        g = b.new_page()
        g.route('**/3d/bake.html', lambda r: r.fulfill(body=page, content_type='text/html'))
        g.goto(f'http://127.0.0.1:{srv.server_port}/3d/bake.html')
        out = g.evaluate(DUMP, HOUSE); b.close()
    return out

def main():
    home = dump(); ms = home['ms']; dec = lambda s, t: np.frombuffer(base64.b64decode(s), t)
    P, N, A, T, TA, own, two = [], [], [], [], [], [], []; at = 0; panes = []
    solid = []
    for k, m in enumerate(ms):
        p, n, i = dec(m['p'], '<f4').reshape(-1, 3), dec(m['n'], '<f4').reshape(-1, 3), dec(m['i'], '<u4').reshape(-1, 3)
        if m['glass'] or m['glow']:
            E = np.array(m['mat']).reshape(4, 4).T; lo, hi = np.array(m['box'][0]), np.array(m['box'][1]); ext = hi - lo
            if min(sorted(ext)[1], 9) > .2: panes.append(((E @ np.append((lo + hi) / 2, 1))[:3], E[:3, :3], ext))
        if not m['basic']:
            P.append(p); N.append(n); own.append(np.full(len(p), k)); two.append(np.full(len(p), m['two']))
            c = np.tile(np.float32(m['c']), (len(i), 1))
            for q in m['gr'] or []: c[q[0]:q[0] + q[1]] = q[2:]
            if not m['clear'] or m['glass']:
                T.append(i + at); TA.append(c if not m['glass'] else c * 0 - 1)
            at += len(p)
    P, N, own, two = map(np.concatenate, (P, N, own, two)); T = np.concatenate(T).astype(np.int32); TA = np.concatenate(TA).astype(np.float32)
    N /= np.maximum(np.linalg.norm(N, axis=1, keepdims=True), 1e-6)
    glass = TA[:, 0] < 0; TA = np.clip(TA, 0, .85)
    scene = rs.EmbreeScene(); TriangleMesh(scene, P[T].astype(np.float32))
    Ng = np.cross(P[T[:, 1]] - P[T[:, 0]], P[T[:, 2]] - P[T[:, 0]]); Ng /= np.maximum(np.linalg.norm(Ng, axis=1, keepdims=True), 1e-9)
    print(len(P), 'corners', len(T), 'triangles', len(panes), 'windows', flush=True)
    # inside the house? (rooms' footprint, below the ceiling)
    rooms = home['indoor']
    def within(x, z): return np.any([(x > r[0]) & (x < r[2]) & (z > r[1]) & (z < r[3]) if len(r) == 4 else np.hypot(x - r[0], z - r[1]) < r[2] for r in rooms], 0)
    X = P + N * .02; indoors = within(X[:, 0], X[:, 2]) & (X[:, 1] < 2.76)
    sky = np.float32([1.0, 1.04, 1.1]) * .95; day = np.float32([1.02, 1.0, .965]) * float(os.environ.get('DAY', home['day'])); lamp = np.float32([1, .93, .84])
    O = X.astype(np.float32); U = np.where(np.abs(N[:, 1:2]) > .9, np.float32([[1, 0, 0]]), np.float32([[0, 1, 0]])); tx = np.cross(U, N); tx /= np.maximum(np.linalg.norm(tx, axis=1, keepdims=True), 1e-6); ty = np.cross(N, tx)
    def blocked(o, d, far):
        return scene.run(o.astype(np.float32), d.astype(np.float32), np.asarray(far, np.float32)) != -1
    direct = np.zeros_like(P, dtype=np.float32)
    for mid, E, ext in panes:                                  # daylight through each window, softened by the net curtains
        thin = int(np.argmin(ext)); u1, u2 = [E[:, k] * ext[k] for k in range(3) if k != thin]; nrm = E[:, thin] / np.linalg.norm(E[:, thin])
        side = [s for s in (1, -1) if within(*(mid + nrm * s * .3)[[0, 2]])]
        if len(side) != 1: continue
        nrm = nrm * side[0]; area = np.linalg.norm(np.cross(u1, u2)); near = np.where(indoors)[0]; n = 48
        near = near[((P[near] - mid) @ nrm > -.1) & (np.linalg.norm(P[near] - mid, axis=1) < 14)]
        for j in range(n):
            u = (j + rng.random(len(near))) / n; v = (j * .618034 % 1 + rng.random(len(near))) % 1
            q = mid + nrm * .16 + (u[:, None] - .5) * u1 + (v[:, None] - .5) * u2
            d = q - O[near]; r = np.linalg.norm(d, axis=1); d /= np.maximum(r, 1e-4)[:, None]
            c1 = np.einsum('ij,ij->i', d, N[near]); c1 = np.where(two[near], np.abs(c1), np.maximum(c1, 0)); c2 = np.maximum(-d @ nrm, 0); w = c1 * c2 * area / np.maximum(r, .12) ** 2 / np.pi
            ok = w > 1e-5; idx = near[ok]
            hit = blocked(O[idx] , d[ok], r[ok] * .985)
            direct[idx] += (w[ok] * ~hit)[:, None] * day / n
    for x, y, z, power in home['lamps']:                       # ceiling lamps, for rooms with no window
        near = np.where(indoors & (np.hypot(P[:, 0] - x, P[:, 2] - z) < 6))[0]
        for j in range(12):
            q = np.array([x, y, z]) + (rng.random(3) - .5) * [.25, .05, .25]; d = q - O[near]; r = np.linalg.norm(d, axis=1); d /= np.maximum(r, 1e-4)[:, None]
            c1 = np.einsum('ij,ij->i', d, N[near]); c1 = np.where(two[near], np.abs(c1), np.maximum(c1, 0)); w = c1 * np.maximum(d[:, 1], .12) * power / np.maximum(r, .4) ** 2
            hit = blocked(O[near], d, r * .97); np.add.at(direct, near, (w * ~hit)[:, None] * lamp / 12)
    light = direct.copy(); bad = np.zeros(len(P), np.float32)
    for bounce in range(BOUNCES):
        got = np.zeros_like(P, dtype=np.float32); bad[:] = 0; n = RAYS if bounce == BOUNCES - 1 else RAYS // 4
        for j in range(n):
            u = (j + rng.random(len(P))) / n; f = 2 * np.pi * ((j * .618034 + rng.random(len(P)) * .15 + (np.arange(len(P)) * .754877 % 1)) % 1)
            r = np.sqrt(u); d = tx * (r * np.cos(f))[:, None] + ty * (r * np.sin(f))[:, None] + N * np.sqrt(1 - u)[:, None]
            o = O
            if j % 2:                                          # thin cloth is lit from both sides
                d = np.where(two[:, None], -d, d); o = np.where(two[:, None], P - N * .02, O).astype(np.float32)
            res = scene.run(o, d.astype(np.float32), output=1); h = res['primID']; hit = h >= 0; hh = h[hit]
            got[~hit] += sky * np.where(d[~hit, 1:2] > -.05, 1, .35)
            b = np.stack([1 - res['u'][hit] - res['v'][hit], res['u'][hit], res['v'][hit]], 1)
            back = np.einsum('ij,ij->i', Ng[hh], d[hit]) > 0
            l = (light[T[hh]] * b[:, :, None]).sum(1) * TA[hh]; l[glass[hh]] = np.where(indoors[hit][glass[hh]][:, None], 0, sky * .3)
            l[back & ~two[T[hh, 0]]] = 0
            got[hit] += l; bad[np.where(hit)[0][back & ~two[T[hh, 0]] & (res['tfar'][hit] < .35)]] += 1
        got /= n; light = direct + got + indoors[:, None] * lamp * .085
        # corners buried inside another piece: borrow the nearest one that is not
        dead = bad / n > .3
        if dead.any():
            key = np.hstack([P, N * .25, (own[:, None] % 9973) * 50.]); tree = cKDTree(key[~dead]); _, near = tree.query(key[dead], distance_upper_bound=40); src = np.where(~dead)[0]; ok = near < len(src)
            light[np.where(dead)[0][ok]] = light[src[near[ok]]]
        print('bounce', bounce, 'indoor average', light[indoors].mean().round(3), 'buried', int(dead.sum()), flush=True)
    # even out specks: average each corner with its neighbours on the same flat surface
    e = np.concatenate([T[:, [0, 1]], T[:, [1, 2]], T[:, [2, 0]]]); e = e[(N[e[:, 0]] * N[e[:, 1]]).sum(1) > .95]
    e = np.concatenate([e, e[:, ::-1]]); W = coo_matrix((np.ones(len(e)), (e[:, 0], e[:, 1])), shape=(len(P),) * 2).tocsr(); deg = np.maximum(np.asarray(W.sum(1)), 1); has = np.asarray(W.sum(1)) > 0
    for _ in range(2): light = np.where(has, light * .5 + (W @ light) / deg * .5, light)
    # light through cloth: net curtains glow
    k = 0
    for i, m in enumerate(ms):
        if m['basic']: continue
        s = slice(k, k + len(dec(m['p'], '<f4')) // 3); k = s.stop
        if m['clear'] and not m['glass']: light[s] = np.maximum(light[s], 1.5 if m['two'] else 0)
    out = np.clip(np.round(np.sqrt(np.clip(light, 0, TOP) / TOP) * 127) * 2, 0, 254).astype(np.uint8)
    rows = -(-len(out) // 1024); pic = np.zeros((rows * 1024, 3), np.uint8); pic[:len(out)] = out
    f = ROOT + f'/3d/light-{HOUSE}.webp'; a = pic.reshape(rows, 1024, 3).astype(int); co = a[..., 0] - a[..., 2]; t = a[..., 2] + co / 2; cg = a[..., 1] - t   # brightness, then coarser tint
    tint = lambda c: np.clip(np.round(c / 6) * 3 + 128, 0, 255)
    Image.fromarray(np.dstack([np.round((t + cg / 2) / 2) * 2, tint(co), tint(cg)]).clip(0, 255).astype(np.uint8)).save(f, lossless=True, quality=100, method=6); print(os.path.basename(f), os.path.getsize(f) // 1024, 'KB')

main()
