"""Render textbook examples as compact, labelled WebP diagrams."""

import json
import os
from functools import lru_cache
from itertools import groupby
from math import hypot
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[1]
PAPER = "#141d2a"
PANEL = "#192637"
LINE = "#34495e"
INK = "#ebf3fa"
MUTED = "#a9bdce"
BLUE, GOLD, PINK = "#7cdede", "#f3bd77", "#e990a8"
COLORS = (BLUE, GOLD, PINK)


@lru_cache
def font(size):
    candidates = (
        os.getenv("SECTION_DIAGRAM_FONT"),
        "C:/Windows/Fonts/msyh.ttc",
        "/usr/share/fonts/opentype/noto/NotoSansCJK-Regular.ttc",
        "/System/Library/Fonts/PingFang.ttc",
    )
    for candidate in candidates:
        if candidate and Path(candidate).is_file():
            return ImageFont.truetype(candidate, size)
    raise RuntimeError("Set SECTION_DIAGRAM_FONT to a font with Chinese glyphs.")


@lru_cache
def math_font(size):
    for path in ("C:/Windows/Fonts/cambria.ttc",
                 "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"):
        if Path(path).is_file():
            return ImageFont.truetype(path,size)
    return font(size)


@lru_cache
def missing_glyph(character):
    face=font(24)
    return bytes(face.getmask(character)) == bytes(face.getmask(chr(0x10ffff)))


def text(draw, point, value, size=24, color=INK, anchor="mm", width=400):
    runs=[(math_font if missing else font,"".join(chars))
          for missing,chars in groupby(value,missing_glyph)]
    def lengths():
        return [draw.textlength(part,font=face(size)) for face,part in runs]

    widths=lengths()
    while sum(widths) > width and size > 12:
        size -= 1
        widths=lengths()
    x,y=point
    if anchor[0]=="m":
        x-=sum(widths)/2
    elif anchor[0]=="r":
        x-=sum(widths)
    for (face,part),advance in zip(runs,widths):
        draw.text((x,y),part,font=face(size),fill=color,anchor="lm")
        x+=advance


def vector(draw, points, color, width=3):
    draw.line(points, fill=color, width=width, joint="curve")


def matrix(draw, x, y, rows):
    columns = len(rows[0])
    cell = min(68, 360//columns, 170//len(rows))
    left = x-columns*cell/2
    top = y-len(rows)*cell/2
    for i, row in enumerate(rows):
        for j, raw in enumerate(row):
            color = MUTED if raw == "0" else INK
            value = raw.strip("!+")
            if raw.startswith("!"):
                color = PINK
            elif raw.startswith("+"):
                color = BLUE
            x1,y1 = left+j*cell,top+i*cell
            draw.rounded_rectangle((x1+2,y1+2,x1+cell-2,y1+cell-2),5,
                                   fill="#22374a",outline=LINE)
            text(draw,(x1+cell/2,y1+cell/2),value,25,color,width=cell-8)
    for sign in (-1,1):
        edge=x+sign*(columns*cell/2+8)
        vector(draw,[(edge-sign*7,top),(edge,top),(edge,top+len(rows)*cell),
                     (edge-sign*7,top+len(rows)*cell)],MUTED,2)


def chart(draw, x, y, bounds, series, equal):
    xmin,xmax,ymin,ymax = bounds
    w,h = 342,154
    if equal:
        scale = min(w/(xmax-xmin), h/(ymax-ymin))
        w,h = (xmax-xmin)*scale, (ymax-ymin)*scale
    left,top = x-w/2,y-h/2

    def point(a,b):
        return left+(a-xmin)*w/(xmax-xmin),top+(ymax-b)*h/(ymax-ymin)

    for i in range(5):
        dx,dy = w*i/4,h*i/4
        vector(draw,[(left+dx,top),(left+dx,top+h)],LINE,1)
        vector(draw,[(left,top+dy),(left+w,top+dy)],LINE,1)
    for horizontal,value in ((True,0),(False,0)):
        if horizontal and ymin <= value <= ymax:
            vector(draw,[point(xmin,value),point(xmax,value)],MUTED,1)
        if not horizontal and xmin <= value <= xmax:
            vector(draw,[point(value,ymin),point(value,ymax)],MUTED,1)
    ticks = [(xmin,ymin),(xmax,ymin)]
    for a,b in ticks:
        cx,cy=point(a,b)
        text(draw,(cx,cy+11),f"{a:g}",13,MUTED)
    if ymin != 0:
        text(draw,(left-7,top+h),f"{ymin:g}",13,MUTED,"rm",35)
    text(draw,(left-7,top),f"{ymax:g}",13,MUTED,"rm",35)
    keys=[(color,label) for color,label,_,_ in series if label]
    for color,label,style,values in series:
        coords = [point(a,b) for a,b in values]
        if style == "area":
            draw.polygon(coords,fill="#254857" if color == BLUE else "#574839")
        if style == "bars":
            zero = min(max(0,ymin),ymax)
            for (a,_),(cx,cy) in zip(values,coords):
                vector(draw,[point(a,zero),(cx,cy)],color,4)
        elif style != "dots" and len(coords)>1:
            vector(draw,coords,color,3)
        if style in ("bars","dots"):
            for cx,cy in coords:
                draw.ellipse((cx-4,cy-4,cx+4,cy+4),fill=color)
        if style == "arrow":
            (x0,y0),(cx,cy)=coords[-2:]
            length=hypot(cx-x0,cy-y0)
            ux,uy=(cx-x0)/length,(cy-y0)/length
            draw.polygon([(cx,cy),(cx-12*ux+5*uy,cy-12*uy-5*ux),
                          (cx-12*ux-5*uy,cy-12*uy+5*ux)],fill=color)
    for index,(color,label) in enumerate(keys):
        text(draw,(x+(index-(len(keys)-1)/2)*112,y+105),label,16,color,width=108)


def flow(draw,x,y,rows):
    count=len(rows)
    space=175/count
    for i,row in enumerate(rows):
        cy=y+(i-(count-1)/2)*space
        color=COLORS[i%len(COLORS)]
        draw.rounded_rectangle((x-179,cy-space*.34,x+179,cy+space*.34),
                               7,fill="#22374a",outline=LINE)
        text(draw,(x,cy),row,24,color,width=345)
        if i<count-1:
            text(draw,(x,cy+space/2),"↓",14,MUTED)


def panel(draw,x,data):
    title,description,kind,payload=data
    draw.rounded_rectangle((x-222,72,x+222,375),14,fill=PANEL,outline=LINE)
    text(draw,(x,103),title,27,INK)
    if kind == "matrix":
        matrix(draw,x,221,payload)
    elif kind == "chart":
        chart(draw,x,218,*payload)
    else:
        flow(draw,x,221,payload)
    text(draw,(x,350),description,18,MUTED)


def mat(title,note,*rows):
    return title,note,"matrix",[row.split() for row in rows]


def seq(title,note,*steps):
    return title,note,"flow",steps


def plot(title,note,bounds,*series,equal=False):
    return title,note,"chart",(bounds,series,equal)


def curve(function,start,end,steps=100):
    xs=[start+(end-start)*i/steps for i in range(steps+1)]
    return [(x,function(x)) for x in xs]


def series(color,label,points,style="line"):
    return color,label,style,list(points)


def render(book,id,title,left,right):
    im=Image.new("RGB",(960,400),PAPER)
    draw=ImageDraw.Draw(im)
    text(draw,(26,36),id,24,BLUE,"lm",70)
    text(draw,(88,36),title,32,INK,"lm",842)
    panel(draw,244,left)
    panel(draw,716,right)
    im.save(ROOT/"site/assets/section-figures"/f"{book}-{id}.webp",
            quality=82,method=6)


def main():
    from gaodai_section_diagrams import GAODAI
    from shibian_section_diagrams import SHIBIAN

    for book,diagrams in (("shibian",SHIBIAN),("gaodai",GAODAI)):
        content=json.loads((ROOT/f"site/data/{book}.json").read_text(encoding="utf-8"))
        sections=[s["id"] for c in content["chapters"] for s in c["sections"]]
        if set(sections)!=set(diagrams) or len(sections)!=len(diagrams):
            raise ValueError(f"{book}: section mismatch {set(sections)^set(diagrams)}")
        catalogue={}
        for id in sections:
            title,caption,left,right=diagrams[id]
            render(book,id,title,left,right)
            catalogue[id]=[{"file":f"{book}-{id}.webp","alt":title,"caption":caption}]
        data=json.dumps(catalogue,ensure_ascii=False,indent=2)+"\n"
        (ROOT/f"site/data/{book}-figures.json").write_text(data,encoding="utf-8",newline="\n")


if __name__ == "__main__":
    main()
