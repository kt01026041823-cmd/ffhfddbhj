"""Build shaded-relief images for the geo app from Terrarium elevation tiles.
Outputs JPEG pieces + a JS manifest with bounds in raw projection units.
  Korea (Mercator): raw = (lon rad, ln tan(pi/4+lat/2))
  World (Natural Earth 1): raw = d3.geoNaturalEarth1 raw
"""
import os, io, math, json, sys, concurrent.futures as cf, urllib.request
import numpy as np
from PIL import Image

CACHE = os.path.join(os.path.dirname(__file__), 'tiles')
OUT = sys.argv[1]  # output dir (geo/relief)
os.makedirs(CACHE, exist_ok=True); os.makedirs(OUT, exist_ok=True)
URL = 'https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png'

def fetch(z, x, y):
    p = os.path.join(CACHE, f'{z}_{x}_{y}.png')
    if not os.path.exists(p):
        for i in range(4):
            try:
                d = urllib.request.urlopen(URL.format(z=z, x=x, y=y), timeout=60).read(); open(p, 'wb').write(d); break
            except Exception as e:
                if i == 3: raise
    a = np.asarray(Image.open(p).convert('RGB')).astype(np.float32)
    return a[..., 0] * 256 + a[..., 1] + a[..., 2] / 256 - 32768

def lon2x(lon, z): return (lon + 180) / 360 * 2 ** z
def lat2y(lat, z):
    r = math.radians(lat); return (1 - math.log(math.tan(r) + 1 / math.cos(r)) / math.pi) / 2 * 2 ** z

def mosaic(z, x0, x1, y0, y1):
    with cf.ThreadPoolExecutor(24) as ex:
        res = {k: ex.submit(fetch, z, k[0], k[1]) for k in [(x, y) for x in range(x0, x1) for y in range(y0, y1)]}
    H, W = (y1 - y0) * 256, (x1 - x0) * 256
    m = np.zeros((H, W), np.float32)
    for (x, y), f in res.items():
        m[(y - y0) * 256:(y - y0 + 1) * 256, (x - x0) * 256:(x - x0 + 1) * 256] = f.result()
    return m

# colour ramps (elevation m → rgb)
LAND = [(-20, (150, 186, 120)), (0, (150, 186, 120)), (100, (172, 202, 134)), (300, (205, 214, 150)), (600, (226, 212, 156)),
        (1000, (210, 180, 130)), (1500, (186, 150, 112)), (2500, (160, 130, 110)), (4000, (200, 192, 188)), (6000, (250, 250, 250))]
SEA = [(-8000, (64, 112, 170)), (-4000, (98, 146, 196)), (-1000, (140, 182, 220)), (-200, (170, 206, 234)), (0, (196, 224, 242))]

def ramp(e, R):
    xs = np.array([r[0] for r in R], np.float32); out = np.zeros(e.shape + (3,), np.float32)
    for c in range(3): out[..., c] = np.interp(e, xs, np.array([r[1][c] for r in R], np.float32))
    return out

def shade(e, px_m, exag):
    gy, gx = np.gradient(e * exag)
    gx = gx / px_m; gy = gy / px_m
    slope = np.arctan(np.hypot(gx, gy)); aspect = np.arctan2(-gx, gy)
    az, alt = math.radians(315), math.radians(45)
    hs = np.sin(alt) * np.cos(slope) + np.cos(alt) * np.sin(slope) * np.cos(az - aspect - math.pi / 2)
    return np.clip(hs, 0, 1)

def colorize(e, lat_rows, z, exag, land_mask=None):
    px = 156543.03 * np.cos(np.radians(lat_rows))[:, None] / 2 ** z
    hs = shade(e, px, exag)
    land = e > 0 if land_mask is None else land_mask
    col = np.where(land[..., None], ramp(e, LAND), ramp(e, SEA))
    k = np.where(land, 0.45 + 0.75 * hs, 0.85 + 0.2 * hs)[..., None]
    return np.clip(col * k, 0, 255).astype(np.uint8)

def rows_lat(z, y0, H):
    yy = y0 + (np.arange(H) + 0.5) / 256
    return np.degrees(np.arctan(np.sinh(np.pi * (1 - 2 * yy / 2 ** z))))

def merc_level(name, z, lon0, lat0, lon1, lat1, exag, piece=1024, q=80):
    x0, x1 = int(lon2x(lon0, z)), int(math.ceil(lon2x(lon1, z)))
    y0, y1 = int(lat2y(lat1, z)), int(math.ceil(lat2y(lat0, z)))
    e = mosaic(z, x0, x1, y0, y1)
    img = colorize(e, rows_lat(z, y0, e.shape[0]), z, exag)
    H, W = e.shape; n = 2 ** z * 256
    rx = lambda px: (px / n) * 2 * math.pi - math.pi
    ry = lambda py: math.pi * (1 - 2 * py / n)
    out = []
    for py in range(0, H, piece):
        for px in range(0, W, piece):
            sub = img[py:py + piece, px:px + piece]
            fn = f'{name}-{py // piece}-{px // piece}.jpg'
            Image.fromarray(sub).save(os.path.join(OUT, fn), quality=q, optimize=True, progressive=True)
            gx, gy = x0 * 256 + px, y0 * 256 + py
            out.append({'f': fn, 'b': [rx(gx), ry(gy), rx(gx + sub.shape[1]), ry(gy + sub.shape[0])]})
    print(name, W, H, len(out)); return out

# ---------- Natural Earth 1 ----------
def ne_y(phi):
    p2 = phi * phi; p4 = p2 * p2
    return phi * (1.007226 + p2 * (0.015085 + p4 * (-0.044475 + 0.028874 * p2 - 0.005916 * p4)))
def ne_xf(phi):
    p2 = phi * phi; p4 = p2 * p2
    return 0.8707 - 0.131979 * p2 + p4 * (-0.013791 + p4 * (0.003971 * p2 - 0.001529 * p4))
YMAX = ne_y(math.pi / 2); XMAX = math.pi * ne_xf(0)

def inv_phi(y):
    phi = y.copy()
    for _ in range(25):
        p2 = phi * phi; p4 = p2 * p2
        f = ne_y(phi) - y
        d = 1.007226 + p2 * (0.015085 * 3 + p4 * (-0.044475 * 7 + 0.028874 * 9 * p2 - 0.005916 * 11 * p4))
        phi = phi - f / d
    return np.clip(phi, -math.pi / 2, math.pi / 2)

def world_level(name, z, W, pieces_x, pieces_y, exag, q=78):
    N = 2 ** z
    e = mosaic(z, 0, N, 0, N)
    lr = rows_lat(z, 0, e.shape[0])
    img = colorize(e, lr, z, exag).astype(np.float32)
    S = e.shape[0]
    lonc = (np.arange(S) + 0.5) / S * 360 - 180
    LA, LO = lr[:, None], lonc[None, :]
    ice = (e > 0) & ((LA < -62) | ((LA > 60) & (LO > -73) & (LO < -12) & (e > 400)) | (LA > 79))
    px = 156543.03 * np.cos(np.radians(lr))[:, None] / 2 ** z
    hs = shade(e, px, exag)
    icecol = np.stack([236 + 0 * e, 242 + 0 * e, 248 + 0 * e], -1) * (0.78 + 0.25 * hs)[..., None]
    img[ice] = np.clip(icecol[ice], 0, 255)
    H = int(round(W * YMAX / XMAX))
    ys = YMAX - (np.arange(H) + 0.5) / H * 2 * YMAX
    xs = -XMAX + (np.arange(W) + 0.5) / W * 2 * XMAX
    phi = inv_phi(ys)
    lam = xs[None, :] / ne_xf(phi)[:, None]
    inside = np.abs(lam) <= math.pi
    lat = np.degrees(phi); lon = np.degrees(lam)
    latc = np.clip(lat, -85.05, 85.05)
    mx = ((lon + 180) / 360 * S).clip(0, S - 1)
    r = np.radians(latc)
    my = ((1 - np.log(np.tan(r) + 1 / np.cos(r)) / np.pi) / 2 * S)[:, None].repeat(W, 1).clip(0, S - 1)
    out = img[my.astype(np.int32), mx.astype(np.int32)]
    polar = (lat < -85)[:, None] & inside
    out[polar] = (240, 244, 248)
    out[~inside] = (255, 255, 255)
    out = out.astype(np.uint8)
    res = []
    pw, ph = W // pieces_x, H // pieces_y
    for j in range(pieces_y):
        for i in range(pieces_x):
            x0, y0 = i * pw, j * ph
            x1 = W if i == pieces_x - 1 else x0 + pw; y1 = H if j == pieces_y - 1 else y0 + ph
            fn = f'{name}-{j}-{i}.jpg'
            Image.fromarray(out[y0:y1, x0:x1]).save(os.path.join(OUT, fn), quality=q, optimize=True, progressive=True)
            res.append({'f': fn, 'b': [-XMAX + x0 / W * 2 * XMAX, YMAX - y0 / H * 2 * YMAX, -XMAX + x1 / W * 2 * XMAX, YMAX - y1 / H * 2 * YMAX]})
    print(name, W, H, len(res)); return res

if __name__ == '__main__':
    which = sys.argv[2] if len(sys.argv) > 2 else 'all'
    man = {}
    mp = os.path.join(OUT, 'manifest.json')
    if os.path.exists(mp): man = json.load(open(mp))
    if which in ('all', 'korea'):
        man['korea'] = [
            {'min': 0, 'p': merc_level('k5', 5, 98, 18, 152, 56, 6)},
            {'min': 0.55, 'p': merc_level('k8', 8, 120, 30, 136.5, 45.5, 3)},
            {'min': 2.4, 'p': merc_level('k10', 10, 124.4, 33.0, 131.0, 38.9, 2)},
        ]
    if which in ('all', 'world'):
        man['world'] = [
            {'min': 0, 'p': world_level('w4', 4, 4096, 2, 1, 14)},
            {'min': 2, 'p': world_level('w5', 5, 8192, 4, 2, 9)},
        ]
    json.dump(man, open(mp, 'w'))
