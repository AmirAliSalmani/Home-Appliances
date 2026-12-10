"""Builds board/index.html, the visual reference for the design system. Run: python3 build_board.py"""
import json, pathlib, math
from icons import ICONS, svg
here = pathlib.Path(__file__).parent
T = json.loads((here / "tokens.json").read_text())
wm = json.loads((here / "wordmark.json").read_text())

# ---- logo -----------------------------------------------------------------
def pt(a, r=17):
    return 24 + r*math.sin(math.radians(a)), 24 - r*math.cos(math.radians(a))
sx, sy = pt(-135); ex, ey = pt(45)
ARC = f"M{sx:.2f} {sy:.2f}A17 17 0 0 1 {ex:.2f} {ey:.2f}"
ticks = "".join(f'<circle cx="{pt(a)[0]:.2f}" cy="{pt(a)[1]:.2f}" r="1" fill="#78858D"/>' for a in range(-135, 136, 30))
def mark(cls="", on=True, ticks_on=True):
    return (f'<svg class="mark {cls}{" on" if on else ""}" viewBox="0 0 48 48" aria-hidden="true" focusable="false">'
            f'<circle cx="24" cy="24" r="22" fill="#14181B" stroke="#353E44" stroke-width="1.5"/>{ticks if ticks_on else ""}'
            f'<path class="arc" d="{ARC}" pathLength="1" fill="none" stroke="#19B3A6" stroke-width="3" stroke-linecap="round"/>'
            f'<line class="notch" x1="24" y1="24" x2="24" y2="10" stroke="#F1F3F2" stroke-width="3.2" stroke-linecap="round"/></svg>')
x0, y0, x1, y1 = wm["bounds"]; W = x1 - x0; H = y1 - y0
def wordmark(color, w=104):
    s = w / W
    return (f'<svg class="wm" viewBox="0 0 {w} {H*s:.1f}" width="{w}" height="{H*s:.1f}" role="img" aria-label="{wm["name"]}">'
            f'<path d="{wm["d"]}" fill="{color}" transform="translate({-x0*s:.2f} {-y0*s:.2f}) scale({s:.5f})"/></svg>')
def lockup(color, cls=""):
    return f'<span class="lockup {cls}">{mark()}{wordmark(color)}</span>'

# favicon file
(here / "logo-mark.svg").write_text(
 f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><circle cx="24" cy="24" r="22" fill="#14181B"/>{ticks}'
 f'<path d="{ARC}" fill="none" stroke="#19B3A6" stroke-width="3" stroke-linecap="round"/>'
 f'<line x1="24" y1="24" x2="24" y2="10" transform="rotate(45 24 24)" stroke="#F1F3F2" stroke-width="3.2" stroke-linecap="round"/></svg>\n')
(here / "favicon.svg").write_text(
 f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><circle cx="24" cy="24" r="23" fill="#14181B"/>'
 f'<path d="{ARC}" fill="none" stroke="#19B3A6" stroke-width="5" stroke-linecap="round"/>'
 f'<line x1="24" y1="24" x2="24" y2="9" transform="rotate(45 24 24)" stroke="#F1F3F2" stroke-width="5" stroke-linecap="round"/></svg>\n')
def standalone(color, name):
    w = 104; sc = w / W; h = H * sc
    mk = mark().replace('<svg class="mark on" viewBox="0 0 48 48" aria-hidden="true" focusable="false">', '<g>').replace('</svg>', '</g>').replace('class="notch" ', 'transform="rotate(45 24 24)" ').replace(' class="arc"', '')
    (here / name).write_text(
     f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {48+14+w} 48" role="img" aria-label="{wm["name"]}">'
     f'{mk}<path d="{wm["d"]}" fill="{color}" transform="translate({48+14-x0*sc:.2f} {24-h/2-y0*sc:.2f}) scale({sc:.5f})"/></svg>\n')
standalone("#14181B", "logo-on-light.svg"); standalone("#F1F3F2", "logo-on-dark.svg")

# ---- colour -----------------------------------------------------------------
def ramp(name, steps):
    out = []
    for k, v in steps.items():
        light = sum(int(v[i:i+2], 16) for i in (1, 3, 5)) > 380
        out.append(f'<div class="chipc" style="background:{v};color:{"#14181B" if light else "#fff"}"><b>{name}.{k}</b><code>{v}</code></div>')
    return "".join(out)
C = T["color"]
ramps = "".join(f'<div class="ramp"><h4>{n}</h4><div class="rr">{ramp(n, C[n])}</div></div>' for n in ["graphite", "steel", "firouzeh", "ember"])
ramps += f'<div class="ramp"><h4>signal</h4><div class="rr">{ramp("signal", C["signal"])}</div></div>'

# ---- type -----------------------------------------------------------------
sample = {
 "hero": "آشپزخانه‌ای که هر روز کار می‌کند", "display": "سینک، هود، فر و اجاق", "title-l": "هود شومینه‌ای ۹۰ سانتی‌متر",
 "title-m": "ابعاد و وزن دقیق هر کالا", "title-s": "ارسال به سراسر کشور",
 "lead": "قبل از خرید، اندازه‌ی کابینت خود را بنویسید تا ببینید جا می‌شود یا نه.",
 "body": "این سینک از فولاد ضدزنگ ضخیم ساخته شده و روی کابینت ۶۰ سانتی‌متری نصب می‌شود. ورودی آب و کاسه‌ی دوم در قیمت لحاظ شده است.",
 "body-strong": "ارسال با خودروی فروشگاه انجام می‌شود.", "caption": "کد کالا: ۱۲۰-۴۵۸۷ · موجودی هر روز به‌روز می‌شود",
 "price": "۱۴٬۵۰۰٬۰۰۰ تومان"}
rows = ""
for k, v in T["type"]["scale"].items():
    fam = "var(--display)" if v["family"] == "display" else "var(--text)"
    extra = "font-variant-numeric:tabular-nums;" if v.get("numeric") else ""
    rows += (f'<div class="trow"><div class="tmeta"><code>{k}</code><span>{v["family"]} · {v["weight"]} · {v["line"]}</span></div>'
             f'<div class="tsamp" style="font:{v["weight"]} {v["size"]}/{v["line"]} {fam};{extra}{"max-width:62ch" if k in ("body","lead") else ""}">{sample[k]}</div></div>')

# ---- icons -----------------------------------------------------------------
icgrid = ""
for k, (n, lv, b, l) in ICONS.items():
    icgrid += (f'<button type="button" class="icard" aria-pressed="false" aria-label="{n}: switch on"><span class="ibig">{svg(k, False, 40)}</span>'
               f'<span class="iname">{n}</span><span class="ilive">{lv}</span>'
               f'<span class="isizes">{svg(k, False, 16)}{svg(k, False, 24)}{svg(k, False, 32)}</span></button>')

html = (here / "board.template.html").read_text()
for a, b in {"{{LOCKUP_LIGHT}}": lockup("#14181B"), "{{LOCKUP_DARK}}": lockup("#F1F3F2"), "{{MARK_BIG}}": mark("big"),
             "{{MARK_OFF}}": mark("m64", on=False), "{{MARK_ON}}": mark("m64"), "{{MARK_16}}": mark("m16", ticks_on=False), "{{MARK_32}}": mark("m32", ticks_on=False),
             "{{RAMPS}}": ramps, "{{TYPE}}": rows, "{{ICONS}}": icgrid, "{{SPACE}}": "".join(f'<div class="sp"><code>{k}</code><i style="width:{v}"></i><span>{v}</span></div>' for k, v in T["space"].items()),
             "{{ICON_ON_SINK}}": svg("sink", True, 28), "{{ICON_OFF_SINK}}": svg("sink", False, 28)}.items():
    html = html.replace(a, b)
out = here
(out / "board.html").write_text(html)
print("board", len(html))
