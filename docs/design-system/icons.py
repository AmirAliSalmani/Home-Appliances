"""Icon source of truth. 24x24 grid, 2px stroke, round caps and joins.
Each icon has `base` (always drawn, currentColor) and `live` (only when the thing is 'on', drawn in firouzeh).
Run `python3 icons.py` to write icons.svg (a sprite of both states) next to this file."""
import pathlib
ICONS = {
 "sink": ("Sink", "water runs", 'M2 10h20M4 10v4a4 4 0 0 0 4 4h8a4 4 0 0 0 4-4v-4M8.5 10V5.5a2 2 0 0 1 2-2H14a2 2 0 0 1 2 2V7', 'M16 9v4M10 15.5h4'),
 "hood": ("Hood", "light on", 'M3 15 8 9h8l5 6zM10 9V3h4v6', 'M7 18.5l-1.5 3M12 18v3.5M17 18.5l1.5 3'),
 "oven": ("Oven", "lamp on", 'M3 4h18v16H3zM3 9h18M7 6.5h.01M11 6.5h.01M6 12h12v5.5H6z', 'M8.5 15h7'),
 "cooktop": ("Cooktop", "flame lit", 'M3 4h18v16H3zM9 9.2a2.3 2.3 0 1 0 .01 0M15.5 9.2a2.3 2.3 0 1 0 .01 0M9 15.8a2.3 2.3 0 1 0 .01 0M15.5 15.8a2.3 2.3 0 1 0 .01 0', 'M9 5.6a3.6 3.6 0 1 1-.01 0'),
 "faucet": ("Faucet", "water runs", 'M5 20v-8a4 4 0 0 1 4-4h5a3 3 0 0 1 3 3v1M9 8V5M6.5 5h5', 'M16 15.5V19M14 20.5h4'),
 "hardware": ("Cabinet hardware", "door opens", 'M4 3h13v18H4zM14 10v4M4 7.5h2.5M4 16.5h2.5', 'M20 6.5a8 8 0 0 1 0 11'),
 "mdf": ("MDF sheets", "sheet catches light", 'M3 8.5 12 4l9 4.5-9 4.5zM3 12.5l9 4.5 9-4.5M3 16.5l9 4.5 9-4.5', 'M7.5 7.5 12 5.3'),
 "delivery": ("Delivery", "on the road", 'M2 6.5h11v10H2zM13 10h4l3.5 3.5v3H13zM6.5 19.4a1.9 1.9 0 1 0 .01 0M16.5 19.4a1.9 1.9 0 1 0 .01 0', 'M3 3.5h6M2 22h20'),
 "warranty": ("Warranty", "verified", 'M12 3l8 3v5.5c0 4.7-3.3 8.3-8 9.5-4.7-1.2-8-4.8-8-9.5V6z', 'M8.5 12l2.5 2.5 4.5-5'),
 "install": ("Installation", "level", 'M2 9h20v6H2zM6 9v2.5M18 9v2.5M12 9v2', 'M10.2 12.3h3.6v1.4h-3.6z'),
 "weight": ("Weight", "reads out", 'M5 3.5h14a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-13a2 2 0 0 1 2-2zM8 11a4 4 0 0 1 8 0zM9 16h6', 'M12 11l2.2-2.6'),
 "phone": ("Phone", "ringing", 'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z', 'M15 4.5a6 6 0 0 1 4.5 4.5M15 8a2.8 2.8 0 0 1 1.5 1.5'),
 "search": ("Search", "glint", 'M10.5 4a6.5 6.5 0 1 0 .01 0M15.5 15.5 21 21', 'M7.5 9.5a3.4 3.4 0 0 1 2.6-2.4'),
 "list": ("Request list", "item added", 'M6 4.5h12V21H6zM9 4.5V3h6v1.5M9 10h6M9 14h6', 'M18.5 2.2a2.3 2.3 0 1 0 .01 0'),
 "compare": ("Compare", "difference found", 'M3 5h7.5v14H3zM13.5 5H21v14h-7.5z', 'M5.5 12h2.5M16 12h2.5'),
}
def svg(key, on=False, size=24, cls=""):
    n, lv, base, live = ICONS[key]
    return (f'<svg class="ic {cls}" viewBox="0 0 24 24" width="{size}" height="{size}" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">'
            f'<path class="b" stroke="currentColor" d="{base}"/><path class="l" stroke="var(--live,#19B3A6)" style="opacity:{1 if on else 0}" d="{live}"/></svg>')
if __name__ == "__main__":
    out = ['<svg xmlns="http://www.w3.org/2000/svg" style="display:none">']
    for k, (n, lv, b, l) in ICONS.items():
        out.append(f'<symbol id="i-{k}" viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><title>{n}</title><path stroke="currentColor" d="{b}"/><path stroke="var(--live,#19B3A6)" style="opacity:var(--on,0)" d="{l}"/></symbol>')
    out.append('</svg>')
    (pathlib.Path(__file__).parent / "icons.svg").write_text("\n".join(out) + "\n")
    print(len(ICONS), "icons written")
