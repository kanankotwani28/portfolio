"""Draws the 1-bit style desktop icons on a 24x24 grid. Run from the repository root (needs Pillow)."""

from PIL import Image, ImageDraw

INK, PAPER, SAGE, COPPER, BLUE, SHADE = "#202421", "#fbfaf7", "#748579", "#ad7954", "#7c93a6", "#c8cbc4"
OUT = "src/assets/retro/desktop"


def box(d, xy, fill=PAPER):
    d.rectangle(xy, fill=fill, outline=INK)


def about_me(d):
    box(d, (2, 4, 21, 19))
    d.rectangle((3, 5, 20, 6), fill=SAGE)
    box(d, (4, 8, 10, 17), SHADE)
    d.rectangle((6, 9, 8, 11), fill=INK)
    d.rectangle((5, 13, 9, 16), fill=INK)
    for y, x in ((9, 19), (12, 17), (15, 19)):
        d.line((13, y, x, y), fill=INK)


def projects(d):
    box(d, (2, 4, 9, 8), COPPER)
    box(d, (2, 7, 21, 20), "#c99a74")
    box(d, (6, 11, 17, 16))
    d.line((8, 13, 15, 13), fill=INK)
    d.line((8, 14, 12, 14), fill=SHADE)


def experience(d):
    box(d, (8, 3, 15, 8), PAPER)
    box(d, (2, 7, 21, 20), SAGE)
    d.line((3, 12, 20, 12), fill=INK)
    box(d, (10, 10, 13, 14), PAPER)


def resume(d):
    d.polygon([(4, 1), (15, 1), (20, 6), (20, 22), (4, 22)], fill=PAPER, outline=INK)
    d.polygon([(15, 1), (15, 6), (20, 6)], fill=SHADE, outline=INK)
    d.rectangle((7, 5, 12, 6), fill=INK)
    for y, x in ((9, 17), (11, 15), (14, 17), (16, 16), (18, 13)):
        d.line((7, y, x, y), fill=SAGE)


def contact(d):
    box(d, (2, 5, 21, 19))
    d.line((2, 5, 11, 13), fill=INK)
    d.line((21, 5, 12, 13), fill=INK)
    d.line((11, 13, 12, 13), fill=INK)
    box(d, (16, 14, 19, 17), COPPER)


def terminal(d):
    box(d, (2, 2, 21, 17), SHADE)
    box(d, (4, 4, 19, 14), INK)
    d.point([(6, 6), (7, 7), (8, 8), (7, 9), (6, 10)], fill=PAPER)
    d.line((10, 11, 13, 11), fill=PAPER)
    box(d, (7, 17, 16, 19), SHADE)
    box(d, (3, 19, 20, 22))
    for x in range(5, 19, 2):
        d.point((x, 21), fill=INK)


def weather(d):
    box(d, (11, 2, 19, 10), COPPER)
    for p in ((15, 0), (21, 2), (22, 6), (21, 10), (9, 2)):
        d.point(p, fill=INK)
    d.polygon(
        [(3, 20), (2, 17), (3, 14), (6, 13), (7, 10), (11, 9), (14, 11), (15, 13), (19, 13), (21, 16), (20, 20)],
        fill=PAPER,
        outline=INK,
    )


def music(d):
    d.rectangle((9, 3, 20, 6), fill=INK)
    d.line((9, 3, 9, 18), fill=INK, width=2)
    d.line((19, 3, 19, 16), fill=INK, width=2)
    for x, y in ((3, 16), (13, 14)):
        d.ellipse((x, y, x + 7, y + 5), fill=BLUE, outline=INK)


def analogClock(d):
    d.ellipse((2, 2, 21, 21), fill=PAPER, outline=INK)
    d.ellipse((3, 3, 20, 20), outline=SHADE)
    for p in ((11, 4), (12, 4), (19, 11), (19, 12), (11, 19), (12, 19), (4, 11), (4, 12)):
        d.point(p, fill=INK)
    d.line((11, 11, 11, 6), fill=INK)
    d.line((11, 11, 15, 14), fill=COPPER)
    d.rectangle((11, 11, 12, 12), fill=INK)


def digitalClock(d):
    box(d, (0, 5, 23, 18), SHADE)
    box(d, (2, 7, 21, 16), INK)
    glyphs = {3: "010110010010111", 7: "111001111100111", 13: "111001111001111", 17: "111101101101111"}
    for x0, bits in glyphs.items():
        for i, b in enumerate(bits):
            if b == "1":
                d.point((x0 + i % 3, 9 + i // 3), fill=PAPER)
    d.point([(11, 10), (11, 12)], fill=PAPER)


def calculator(d):
    box(d, (4, 1, 19, 22), SHADE)
    box(d, (6, 3, 17, 7), SAGE)
    d.line((12, 5, 15, 5), fill=INK)
    for row in range(4):
        for col in range(3):
            x, y = 6 + col * 4, 9 + row * 3
            d.rectangle((x, y, x + 2, y + 1), fill=COPPER if (row, col) == (3, 2) else INK)


def settings(d):
    box(d, (2, 3, 21, 20), PAPER)
    for y, knob in ((7, 6), (12, 14), (17, 9)):
        d.line((4, y, 19, y), fill=INK)
        box(d, (knob, y - 2, knob + 3, y + 2), SAGE)


for draw in (about_me, projects, experience, resume, contact, terminal, weather, music, analogClock, digitalClock, calculator, settings):
    im = Image.new("RGBA", (24, 24), (0, 0, 0, 0))
    draw(ImageDraw.Draw(im))
    paths = {}
    for y in range(24):
        x = 0
        while x < 24:
            px = im.getpixel((x, y))
            run = 1
            while x + run < 24 and im.getpixel((x + run, y)) == px:
                run += 1
            if px[3]:
                paths.setdefault("#%02x%02x%02x" % px[:3], []).append(f"M{x} {y}h{run}v1h-{run}z")
            x += run
    body = "".join(f'<path fill="{c}" d="{"".join(p)}"/>' for c, p in paths.items())
    with open(f"{OUT}/{draw.__name__}.svg", "w") as f:
        f.write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" shape-rendering="crispEdges">{body}</svg>\n')
