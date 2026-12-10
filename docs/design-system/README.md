# Design system v1 ("Switched on")

Status: approved direction (R0), system on paper (R1), awaiting review. Not yet wired into the app: phase R2 turns these files into CSS variables, components and tests.

| File | What it is |
| --- | --- |
| `tokens.json` | Single source of truth: colour ramps, semantic roles, type scale, space, radius, elevation, layout, motion |
| `contrast.py` → `contrast.md` | Measured contrast for every pair we use, plus forbidden pairs. Exits non-zero on failure. R2 ports it to a test |
| `board.html` (built by `build_board.py`) | Visual reference: logo, colour, type, space, icons (click to switch on), motion demos |
| `icons.py` → `icons.svg` | 15 appliance icons with off and live states; the sprite is generated |
| `make-wordmark.py`, `wordmark.json` | Outlines a name in Estedad so the logo needs no font. Re-run for the real name |
| `logo-on-light.svg`, `logo-on-dark.svg`, `logo-mark.svg`, `favicon.svg` | Logo files (name is a placeholder) |
| `fonts/` | Subset Estedad (25 KB) and Vazirmatn (58 KB), both SIL OFL |
| `../brand.md`, `../motion.md`, `../voice.md`, `../imagery.md`, `../sitemap.md` | The written rules |

Rebuild everything: `python3 icons.py && python3 build_board.py && python3 contrast.py`
(needs `pip install fonttools brotli uharfbuzz` for `make-wordmark.py` only).
