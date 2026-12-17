#!/usr/bin/env python3
"""Render the Lumen launcher icon at every density with signed-distance fields."""
import math
import os
import struct
import zlib

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "res")
SIZES = {
    "mipmap-mdpi": 48,
    "mipmap-hdpi": 72,
    "mipmap-xhdpi": 96,
    "mipmap-xxhdpi": 144,
    "mipmap-xxxhdpi": 192,
}

CHARCOAL_TOP = (0x24, 0x21, 0x1B)
CHARCOAL_BOTTOM = (0x14, 0x13, 0x0F)
AMBER = (0xF0, 0xB3, 0x57)
CREAM = (0xF7, 0xF2, 0xE7)


def clamp(v, lo=0.0, hi=1.0):
    return lo if v < lo else hi if v > hi else v


def sdf_round_box(px, py, cx, cy, hw, hh, r):
    qx = abs(px - cx) - hw + r
    qy = abs(py - cy) - hh + r
    ox, oy = max(qx, 0.0), max(qy, 0.0)
    return math.hypot(ox, oy) + min(max(qx, qy), 0.0) - r


def coverage(d, aa=1.0):
    return clamp(0.5 - d / aa)


def over(dst, src, a):
    if a <= 0:
        return
    for i in range(3):
        dst[i] = dst[i] + (src[i] - dst[i]) * a


def render(size):
    px = bytearray(size * size * 4)
    s = size / 512.0
    for y in range(size):
        for x in range(size):
            cx, cy = x + 0.5, y + 0.5
            col = [0.0, 0.0, 0.0]
            alpha = 0.0

            bg = sdf_round_box(cx, cy, size / 2, size / 2, size / 2, size / 2, 108 * s)
            a = coverage(bg, 1.2)
            if a > 0:
                t = cy / size
                base = [CHARCOAL_TOP[i] + (CHARCOAL_BOTTOM[i] - CHARCOAL_TOP[i]) * t for i in range(3)]
                # warm glow behind the letter
                gx, gy = cx - 232 * s, cy - 268 * s
                glow = clamp(1.0 - math.hypot(gx, gy) / (300 * s))
                for i in range(3):
                    base[i] = base[i] + (AMBER[i] - base[i]) * 0.16 * glow * glow
                col = base
                alpha = a

            stem = sdf_round_box(cx, cy, 195 * s, 256 * s, 37 * s, 128 * s, 18 * s)
            foot = sdf_round_box(cx, cy, 250 * s, 347 * s, 100 * s, 37 * s, 18 * s)
            d = min(stem, foot)
            la = coverage(d, 1.2)
            if la > 0:
                over(col, AMBER, la)
                alpha = max(alpha, la)

            # the full stop that closes the mark
            dot = math.hypot(cx - 393 * s, cy - 347 * s) - 25 * s
            da = coverage(dot, 1.2)
            if da > 0:
                over(col, CREAM, da)
                alpha = max(alpha, da)

            edge = abs(bg + 1.5)
            if edge < 2.0:
                rim = (1.0 - edge / 2.0) * 0.10
                over(col, CREAM, rim)

            i = (y * size + x) * 4
            px[i] = int(clamp(col[0], 0, 255))
            px[i + 1] = int(clamp(col[1], 0, 255))
            px[i + 2] = int(clamp(col[2], 0, 255))
            px[i + 3] = int(clamp(alpha) * 255)
    return px


def write_png(path, size, px):
    raw = bytearray()
    stride = size * 4
    for y in range(size):
        raw.append(0)
        raw += px[y * stride:(y + 1) * stride]

    def chunk(tag, data):
        return struct.pack(">I", len(data)) + tag + data + struct.pack(">I", zlib.crc32(tag + data) & 0xFFFFFFFF)

    png = b"\x89PNG\r\n\x1a\n"
    png += chunk(b"IHDR", struct.pack(">IIBBBBB", size, size, 8, 6, 0, 0, 0))
    png += chunk(b"IDAT", zlib.compress(bytes(raw), 9))
    png += chunk(b"IEND", b"")
    with open(path, "wb") as fh:
        fh.write(png)


for folder, size in SIZES.items():
    path = os.path.join(OUT, folder)
    os.makedirs(path, exist_ok=True)
    write_png(os.path.join(path, "ic_launcher.png"), size, render(size))
    print("wrote", folder, size)

write_png(os.path.join(OUT, "ic_launcher-512.png"), 512, render(512))
print("wrote store icon 512")
