"""Generate the fog highlight mask atlas. Pillow is needed only to regenerate it."""

from math import cos, radians, sin
from pathlib import Path

from PIL import Image, ImageChops, ImageDraw, ImageFilter


SIZE = 64
SCALE = 4


def midpoint(a, b):
    return tuple((x + y) / 2 for x, y in zip(a, b))


def draw_line(draw, points, width):
    draw.line(
        [(round(x * SCALE), round(y * SCALE)) for x, y in points],
        fill=236, width=max(1, round(width * SCALE)), joint="curve",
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


def main():
    motifs = (branches, triangles, cantor_dust, snowflake)
    atlas = Image.new("RGBA", (SIZE * len(motifs), SIZE))
    for index, motif in enumerate(motifs):
        mask = Image.new("L", (SIZE * SCALE, SIZE * SCALE))
        motif(ImageDraw.Draw(mask))
        glow = mask.filter(ImageFilter.GaussianBlur(2.5 * SCALE)).point(lambda value: value * 0.55)
        tile = Image.new("RGBA", (SIZE, SIZE), "white")
        tile.putalpha(ImageChops.lighter(mask, glow).resize((SIZE, SIZE), Image.Resampling.LANCZOS))
        atlas.paste(tile, (index * SIZE, 0))
    atlas.save(Path(__file__).resolve().parents[1] / "site/assets/fog-fractals.webp", lossless=True)


if __name__ == "__main__":
    main()
