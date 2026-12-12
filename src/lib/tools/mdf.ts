/**
 * MDF sheet estimator. All sizes in centimetres.
 *
 * Method (so every number can be explained): pieces are laid on the sheet in rows ("shelves"), tallest first.
 * A piece goes into the first row of the first sheet where it fits; if none has room, a new row is opened, then a new sheet.
 * Each saw cut removes `kerf` of material, so neighbouring pieces are placed `kerf` apart. With "grain locked" a piece keeps the
 * direction you typed (width across the sheet); otherwise it may be turned. This is a good, fast layout, not the mathematical
 * optimum: a cutting shop's software may save a little more, so treat the sheet count as a safe estimate.
 */
export interface Piece {
  /** What the piece is, for the layout labels. */
  label: string;
  widthCm: number;
  heightCm: number;
  qty: number;
}

export interface Placement {
  label: string;
  x: number;
  y: number;
  w: number;
  h: number;
  turned: boolean;
}

export interface SheetPlan {
  placements: Placement[];
}

export interface MdfPlan {
  sheets: SheetPlan[];
  /** Total area of the pieces, in square metres. */
  pieceAreaM2: number;
  /** Total area of the sheets used, in square metres. */
  sheetAreaM2: number;
  /** Share of the bought sheets that is offcut, 0 to 1. */
  waste: number;
  /** Pieces larger than the sheet, which no layout can place. */
  tooBig: Piece[];
}

export const KERF_CM = 0.3;
export const MAX_PIECES = 300;

interface Shelf {
  y: number;
  height: number;
  x: number;
}
interface WorkSheet extends SheetPlan {
  shelves: Shelf[];
  nextY: number;
}

function tryPlace(sheet: WorkSheet, W: number, H: number, label: string, w: number, h: number, turned: boolean, kerf: number): boolean {
  for (const s of sheet.shelves) {
    if (h <= s.height + 1e-9 && s.x + w <= W + 1e-9) {
      sheet.placements.push({ label, x: s.x, y: s.y, w, h, turned });
      s.x += w + kerf;
      return true;
    }
  }
  if (sheet.nextY + h <= H + 1e-9 && w <= W + 1e-9) {
    const shelf: Shelf = { y: sheet.nextY, height: h, x: w + kerf };
    sheet.shelves.push(shelf);
    sheet.placements.push({ label, x: 0, y: shelf.y, w, h, turned });
    sheet.nextY += h + kerf;
    return true;
  }
  return false;
}

export function planCuts(pieces: Piece[], sheet: { widthCm: number; heightCm: number }, opts: { kerf?: number; grainLocked?: boolean } = {}): MdfPlan {
  const kerf = opts.kerf ?? KERF_CM;
  const W = sheet.widthCm;
  const H = sheet.heightCm;
  const tooBig: Piece[] = [];
  const items: { label: string; w: number; h: number; turned: boolean }[] = [];

  for (const p of pieces) {
    const qty = Math.max(0, Math.floor(p.qty));
    const fitsAsIs = p.widthCm <= W && p.heightCm <= H;
    const fitsTurned = !opts.grainLocked && p.heightCm <= W && p.widthCm <= H;
    if (!fitsAsIs && !fitsTurned) {
      if (qty > 0) tooBig.push(p);
      continue;
    }
    for (let i = 0; i < qty && items.length < MAX_PIECES; i++) {
      // Free to turn: lay the long side along the sheet's width, which keeps rows short and dense.
      const turn = !opts.grainLocked && (!fitsAsIs || p.heightCm > p.widthCm) && fitsTurned;
      items.push(turn ? { label: p.label, w: p.heightCm, h: p.widthCm, turned: true } : { label: p.label, w: p.widthCm, h: p.heightCm, turned: false });
    }
  }
  items.sort((a, b) => b.h - a.h || b.w - a.w);

  const sheets: WorkSheet[] = [];
  for (const it of items) {
    let placed = false;
    for (const s of sheets) {
      if (tryPlace(s, W, H, it.label, it.w, it.h, it.turned, kerf)) {
        placed = true;
        break;
      }
    }
    if (!placed) {
      const s: WorkSheet = { placements: [], shelves: [], nextY: 0 };
      sheets.push(s);
      tryPlace(s, W, H, it.label, it.w, it.h, it.turned, kerf);
    }
  }

  const pieceAreaM2 = items.reduce((a, i) => a + i.w * i.h, 0) / 10000;
  const sheetAreaM2 = (sheets.length * W * H) / 10000;
  return {
    sheets: sheets.map(({ placements }) => ({ placements })),
    pieceAreaM2,
    sheetAreaM2,
    waste: sheetAreaM2 > 0 ? 1 - pieceAreaM2 / sheetAreaM2 : 0,
    tooBig,
  };
}

/** One line of the parts list as typed: text, so half-typed numbers survive. */
export interface Row {
  w: string;
  h: string;
  q: string;
}
export const MAX_ROWS = 12;

/** Rows are written to the address as "45x72x6,60x72x4" and read back the same way. */
export function parseRows(text: string | undefined): Row[] | undefined {
  if (!text) return undefined;
  const rows = text
    .split(",")
    .slice(0, MAX_ROWS)
    .map((r) => r.split("x"))
    .filter((p) => p.length === 3)
    .map(([w, h, q]) => ({ w: w ?? "", h: h ?? "", q: q ?? "" }));
  return rows.length ? rows : undefined;
}

