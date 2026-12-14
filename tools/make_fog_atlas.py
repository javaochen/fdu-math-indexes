"""Generate the fog highlight mask atlas. Pillow is needed only to regenerate it."""

from math import cos, pi, radians, sin, tan, tau
from pathlib import Path

from PIL import Image, ImageChops, ImageDraw, ImageFilter

from fog_book_motifs import BOOK_MOTIFS


SIZE = 64
SCALE = 4
TILE_SIZE = 48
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


def main():
    motifs = (branches, triangles, cantor_dust, snowflake,
              trefoil, mobius_strip, poincare_disk, saddle_surface)
    count = len(motifs) + len(BOOK_MOTIFS)
    rows = (count + COLUMNS - 1) // COLUMNS
    atlas = Image.new("RGBA", (TILE_SIZE*COLUMNS, TILE_SIZE*rows))
    for index in range(count):
        mask = Image.new("L", (SIZE * SCALE, SIZE * SCALE))
        draw = ImageDraw.Draw(mask)
        if index < len(motifs):
            motifs[index](draw)
        else:
            _, motif = BOOK_MOTIFS[index-len(motifs)]
            for points, width, alpha in motif():
                draw_line(draw, points, width, alpha)
        glow = mask.filter(ImageFilter.GaussianBlur(2.5 * SCALE)).point(lambda value: value * 0.55)
        tile = Image.new("RGBA", (TILE_SIZE, TILE_SIZE), "white")
        tile.putalpha(ImageChops.lighter(mask, glow).resize(tile.size, Image.Resampling.LANCZOS))
        atlas.paste(tile, (index%COLUMNS*TILE_SIZE, index//COLUMNS*TILE_SIZE))
    atlas.save(Path(__file__).resolve().parents[1] / "site/assets/fog-fractals.webp", lossless=True)


if __name__ == "__main__":
    main()
