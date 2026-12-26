"""Generate the fog highlight mask atlas. Pillow is needed only to regenerate it."""

import json
from math import cos, pi, radians, sin, tan, tau
from pathlib import Path

from PIL import Image, ImageChops, ImageDraw, ImageFilter

from book_deep_figures import DEEP_FIGURES
from book_geometry_figures import GEOMETRY_FIGURES
from book_home_figures import HOME_FIGURES
from fog_book_motifs import BOOK_MOTIFS
from fog_fanhan_motifs import FANHAN_MOTIFS


SIZE = 64
SCALE = 4
TILE_SIZE = 36
COLUMNS = 8


def midpoint(a, b):
    return tuple((x + y) / 2 for x, y in zip(a, b))


def draw_line(draw, points, width, alpha=236):
    draw.line(
        [(round(x * SCALE), round(y * SCALE)) for x, y in points],
        fill=alpha, width=max(1, round(width * SCALE)), joint="curve",
    )


def branches(draw, start=(32, 55), length=19, angle=-90, depth=3):
    end = (start[0] + length * cos(radians(angle)),
           start[1] + length * sin(radians(angle)))
    draw_line(draw, (start, end), 1.0 + 0.75 * depth)
    if depth:
        for direction in (-29, 29):
            branches(draw, end, length * 0.66, angle + direction, depth - 1)


def triangles(draw, a=(32, 9), b=(57, 53), c=(7, 53), depth=2):
    if not depth:
        draw_line(draw, (a, b, c, a), 1.65)
        return
    ab, bc, ca = midpoint(a, b), midpoint(b, c), midpoint(c, a)
    for corners in ((a, ab, ca), (ab, b, bc), (ca, bc, c)):
        triangles(draw, *corners, depth - 1)


def cantor_dust(draw, x=9, y=9, size=46, depth=2):
    if not depth:
        draw.ellipse(tuple(round(v * SCALE) for v in (x, y, x + size, y + size)), fill=236)
        return
    third = size / 3
    for dx, dy in ((0, 0), (2, 0), (0, 2), (2, 2)):
        cantor_dust(draw, x + dx * third, y + dy * third, third, depth - 1)


def koch_segment(a, b, depth):
    if not depth:
        return [a]
    x, y = (b[0] - a[0]) / 3, (b[1] - a[1]) / 3
    p, q = (a[0] + x, a[1] + y), (a[0] + 2 * x, a[1] + 2 * y)
    peak = (p[0] + x * cos(radians(-60)) - y * sin(radians(-60)),
            p[1] + x * sin(radians(-60)) + y * cos(radians(-60)))
    stops = (a, p, peak, q, b)
    return [point for start, end in zip(stops, stops[1:])
            for point in koch_segment(start, end, depth - 1)]


def snowflake(draw):
    corners = ((32, 8), (52, 43), (12, 43), (32, 8))
    points = [point for a, b in zip(corners, corners[1:]) for point in koch_segment(a, b, 2)]
    draw_line(draw, points + [points[0]], 1.8)


def trefoil(draw):
    # In this projection the lower strands cross where sin(3t) reaches -1.
    stroke = []
    for step in range(241):
        t = tau * step / 240
        if sin(3 * t) < -0.96:
            if stroke:
                draw_line(draw, stroke, 2.4)
                stroke = []
            continue
        radius = 8.4 * (2 + cos(3 * t))
        angle = 2 * t - pi / 2
        stroke.append((32 + radius * cos(angle), 32 + radius * sin(angle)))
    draw_line(draw, stroke, 2.4)


def mobius_strip(draw):
    def point(t, offset):
        radial = 19 + offset * cos(t / 2)
        x, y, z = radial * cos(t + 0.65), radial * sin(t + 0.65), offset * sin(t / 2)
        return 32 + x, 32 + 0.63 * y - 1.15 * z

    for step in range(9):
        t = tau * step / 9
        draw_line(draw, (point(t, -6.5), point(t, 6.5)), 1.25, 145)
    # Following the same edge through two turns traces the single boundary.
    draw_line(draw, [point(2 * tau * step / 240, 6.5) for step in range(241)], 1.95)


def poincare_disk(draw):
    radius = 24
    draw_line(draw, [(32 + radius * cos(tau * i / 96), 32 + radius * sin(tau * i / 96))
                     for i in range(97)], 1.5, 180)
    half_gap = pi / 3
    offset, arc_radius = radius / cos(half_gap), radius * tan(half_gap)
    arc_half = pi / 2 - half_gap
    for step in range(6):
        rotation = step * pi / 3 + pi / 6
        points = []
        for i in range(33):
            angle = pi - arc_half + 2 * arc_half * i / 32
            x, y = offset + arc_radius * cos(angle), arc_radius * sin(angle)
            points.append((32 + x * cos(rotation) - y * sin(rotation),
                           32 + x * sin(rotation) + y * cos(rotation)))
        draw_line(draw, points, 1.6)


def saddle_surface(draw):
    def point(u, v):
        return 32 + 13 * u - 9 * v, 33 + 9 * u + 4 * v - 13 * u * v

    for t in (-1, -0.5, 0, 0.5, 1):
        edge = abs(t) == 1
        width, alpha = (1.9, 236) if edge else (1.2, 167)
        draw_line(draw, (point(t, -1), point(t, 1)), width, alpha)
        draw_line(draw, (point(-1, t), point(1, t)), width, alpha)


def curve_mask(strokes):
    def paint(draw):
        for points, width, alpha in strokes:
            draw_line(draw, points, width, alpha)
    return paint


def home_background():
    paper = Image.new("RGB", (720, 480))
    ink = ImageDraw.Draw(paper)
    for y in range(480):
        warm = 1 - abs(y / 479 - .35)
        ink.line((0, y, 720, y), fill=(17+round(12*warm), 22+round(8*warm), 40+round(15*warm)))
    for x in range(40, 720, 32):
        ink.line((x, 24, x, 456), fill=(38, 43, 64))
    for y in range(48, 480, 32):
        ink.line((28, y, 692, y), fill=(38, 43, 64))
    return paper


def home_illustration(strokes, background, palette):
    linework = Image.new("RGBA", background.size)
    draw = ImageDraw.Draw(linework)
    scale = 6.2
    for i, (points, width, alpha) in enumerate(strokes):
        coords = [(round(360+(x-32)*scale), round(240+(y-32)*scale)) for x,y in points]
        if len(coords) >= 2:
            draw.line(coords, fill=(*palette[i%len(palette)], alpha),
                      width=max(1,round(width*scale*.48)), joint="curve")
    framed = background.convert("RGBA")
    framed.alpha_composite(linework.filter(ImageFilter.GaussianBlur(3.5)))
    framed.alpha_composite(linework)
    return framed.convert("RGB")


def main():
    root = Path(__file__).resolve().parents[1]
    folder = root/"site/assets/book-figures"
    folder.mkdir(parents=True, exist_ok=True)
    background = home_background()
    palettes = (((179,224,250), (225,169,236), (248,215,153)),
                ((217,204,252), (132,229,215), (245,182,180)),
                ((251,210,157), (180,193,254), (141,216,206)))
    catalogue = {}
    home_glyphs = []
    deep_glyphs = []
    illustrated_books = dict.fromkeys((*HOME_FIGURES, *DEEP_FIGURES))
    for book_index, book in enumerate(illustrated_books):
        figures = HOME_FIGURES.get(book, ())
        catalogue[book] = []
        for number, (title, description, motif) in enumerate((*figures, *DEEP_FIGURES.get(book, ())), 1):
            strokes = [(tuple(points), width, alpha) for points, width, alpha in motif()]
            (home_glyphs if number <= len(figures) else deep_glyphs).append(strokes)
            output = folder/f"{book}-{number}.webp"
            # The Functional Analysis gallery has a separate labelled renderer.
            if book != "fanhan" or not output.exists():
                home_illustration(strokes, background, palettes[(book_index+number)%len(palettes)]).save(
                    output, quality=83, method=5)
            catalogue[book].append({"title":title,"description":description})
    # These two hand-curated WebPs are already in the repository.
    catalogue["jifen"] = [
        {"title": "逐次迫近解收敛到 Fredholm 方程的解",
         "description": "核 e^{xs}、f=1、λ=1/2 时，φ_0 到 φ_5 的迭代曲线迅速靠拢不动点。"},
        {"title": "min(x,s) 核的前三个特征函数",
         "description": "对称核 min(x,s) 的特征函数为 sin((k−1/2)πx)，频率逐次升高。"},
    ]
    geometry_glyphs = []
    for book_index, (book, (title, description, motif)) in enumerate(GEOMETRY_FIGURES.items()):
        figures = catalogue.setdefault(book, [])
        number = len(figures) + 1
        strokes = [(tuple(points), width, alpha) for points, width, alpha in motif()]
        geometry_glyphs.append(strokes)
        output = folder/f"{book}-{number}.webp"
        if book != "fanhan" or not output.exists():
            home_illustration(strokes, background, palettes[(book_index+number)%len(palettes)]).save(
                output, quality=83, method=5)
        figures.append({"title":title,"description":description})
    (root/"site/data/book-figures.json").write_text(
        json.dumps(catalogue, ensure_ascii=False, indent=2)+"\n", encoding="utf-8", newline="\n")

    motifs = [branches, triangles, cantor_dust, snowflake,
              trefoil, mobius_strip, poincare_disk, saddle_surface]
    motifs.extend(curve_mask(motif()) for _, motif in BOOK_MOTIFS)
    motifs.extend(curve_mask(strokes) for strokes in home_glyphs + deep_glyphs + geometry_glyphs)
    motifs.extend(curve_mask(motif()) for _, motif in FANHAN_MOTIFS)
    count = len(motifs)
    rows = (count + COLUMNS - 1) // COLUMNS
    atlas = Image.new("RGBA", (TILE_SIZE*COLUMNS, TILE_SIZE*rows))
    for index in range(count):
        mask = Image.new("L", (SIZE * SCALE, SIZE * SCALE))
        motifs[index](ImageDraw.Draw(mask))
        glow = mask.filter(ImageFilter.GaussianBlur(2.5 * SCALE)).point(lambda value: value * 0.55)
        tile = Image.new("RGBA", (TILE_SIZE, TILE_SIZE), "white")
        alpha = ImageChops.lighter(mask, glow).resize(tile.size, Image.Resampling.LANCZOS)
        # A 36-pixel glow still blends smoothly with 32 opacity levels.
        tile.putalpha(alpha.point(lambda value: ((value * 31 + 127) // 255) * 255 // 31))
        atlas.paste(tile, (index%COLUMNS*TILE_SIZE, index//COLUMNS*TILE_SIZE))
    atlas.save(root/"site/assets/fog-fractals.webp", lossless=True)


if __name__ == "__main__":
    main()
