/**
 * Turns the shop's spreadsheet into typed products and says what is wrong with it, instead of importing silently.
 *
 * Errors stop a row from being imported. Warnings let it through but are worth a look (a heavy product with no weight,
 * a sink with no size, so "will it fit?" cannot work for it). Written without app-only imports so the command-line script can run it directly.
 */
import type { Category, Product } from "../catalog/types.ts";
import { toLatinDigits } from "../persian.ts";
import { parseCsv } from "./csv.ts";

export interface Issue {
  /** 1-based line in the file, counting the header as line 1. */
  line: number;
  sku: string;
  level: "error" | "warning";
  message: string;
}

export interface ImportResult {
  products: Product[];
  issues: Issue[];
}

export const COLUMNS = [
  "sku",
  "name",
  "brand",
  "category",
  "price_toman",
  "availability",
  "width_cm",
  "depth_cm",
  "height_cm",
  "weight_kg",
  "installation",
  "warranty_months",
  "summary",
  "description",
  "features",
  "specs",
  "pairs_with",
  "image_files",
] as const;
type Column = (typeof COLUMNS)[number];
const REQUIRED: Column[] = ["sku", "name", "brand", "category", "availability"];

/** Categories where a missing size or weight makes the product hard to sell. */
const NEEDS_SIZE = new Set(["sinks", "hoods", "ovens", "cooktops", "mdf"]);
const NEEDS_WEIGHT = new Set(["sinks", "hoods", "ovens", "cooktops", "mdf"]);

const AVAILABILITY: Record<string, Product["availability"]> = {
  "in-stock": "in-stock",
  "موجود": "in-stock",
  "on-order": "on-order",
  "سفارشی": "on-order",
  "سفارش": "on-order",
  "out-of-stock": "out-of-stock",
  "ناموجود": "out-of-stock",
};
const INSTALLATION: Record<string, Product["installation"]> = {
  none: "none",
  "ندارد": "none",
  "نیاز ندارد": "none",
  recommended: "recommended",
  "توصیه می‌شود": "recommended",
  required: "required",
  "لازم": "required",
  "الزامی": "required",
};

/** Where a product's web images live. The image script writes them here. */
export function imagePath(sku: string, file: string): string {
  const base = file.replace(/\.[a-z0-9]+$/i, "");
  return `/products/${sku}/${base}.webp`;
}

function number(raw: string): number | undefined {
  const v = toLatinDigits(raw).replace(/[,٬\s]/g, "").replace(/٫/g, ".");
  if (v === "") return undefined;
  return /^\d+(\.\d+)?$/.test(v) ? Number(v) : Number.NaN;
}

export function importCatalog(csv: string, categories: Pick<Category, "slug" | "name">[], opts: { knownImages?: Set<string> } = {}): ImportResult {
  const rows = parseCsv(csv);
  const issues: Issue[] = [];
  const products: Product[] = [];
  const header = (rows[0] ?? []).map((h) => h.trim().toLowerCase());
  const col = (name: Column) => header.indexOf(name);

  const missing = REQUIRED.filter((c) => col(c) < 0);
  if (missing.length > 0) {
    issues.push({ line: 1, sku: "", level: "error", message: `ستون‌های ضروری در فایل نیست: ${missing.join("، ")}` });
    return { products, issues };
  }
  for (const h of header) {
    if (h && !(COLUMNS as readonly string[]).includes(h)) issues.push({ line: 1, sku: "", level: "warning", message: `ستون ناشناخته نادیده گرفته شد: ${h}` });
  }

  const seen = new Map<string, number>();
  const slugs = new Set<string>();
  const catByKey = new Map<string, string>();
  for (const c of categories) {
    catByKey.set(c.slug, c.slug);
    catByKey.set(c.name.trim(), c.slug);
  }

  rows.slice(1).forEach((cells, i) => {
    const line = i + 2;
    const get = (c: Column) => (col(c) >= 0 ? (cells[col(c)] ?? "").trim() : "");
    const sku = get("sku");
    const err = (message: string) => issues.push({ line, sku, level: "error", message });
    const warn = (message: string) => issues.push({ line, sku, level: "warning", message });
    let bad = false;
    const fail = (m: string) => {
      err(m);
      bad = true;
    };

    for (const c of REQUIRED) if (!get(c)) fail(`«${c}» خالی است`);
    if (sku) {
      if (seen.has(sku)) fail(`کد کالا «${sku}» تکراری است (ردیف ${seen.get(sku)})`);
      else seen.set(sku, line);
      if (!/^[A-Za-z0-9._-]+$/.test(sku)) fail("کد کالا فقط می‌تواند حرف لاتین، عدد و - _ . داشته باشد");
    }

    const categorySlug = catByKey.get(get("category"));
    if (get("category") && !categorySlug) fail(`دسته‌ی «${get("category")}» شناخته نیست`);

    const availability = AVAILABILITY[get("availability")];
    if (get("availability") && !availability) fail(`وضعیت موجودی «${get("availability")}» معتبر نیست (موجود، سفارشی یا ناموجود)`);

    const installation = get("installation") ? INSTALLATION[get("installation")] : "none";
    if (!installation) fail(`نوع نصب «${get("installation")}» معتبر نیست`);

    const nums: Partial<Record<Column, number | undefined>> = {};
    for (const c of ["price_toman", "width_cm", "depth_cm", "height_cm", "weight_kg", "warranty_months"] as Column[]) {
      const n = number(get(c));
      if (Number.isNaN(n) || (n !== undefined && n <= 0)) fail(`«${c}» باید عدد مثبت باشد، نه «${get(c)}»`);
      else nums[c] = n;
    }
    if (nums.price_toman !== undefined && nums.price_toman < 1000) warn(`قیمت ${nums.price_toman} تومان بسیار کم است. آیا به ریال یا هزار تومان نوشته شده؟`);

    if (categorySlug) {
      const dims = [nums.width_cm, nums.depth_cm, nums.height_cm];
      if (NEEDS_SIZE.has(categorySlug) && dims.some((d) => d === undefined)) warn("ابعاد کامل نیست؛ ابزار «جا می‌شود؟» و مقایسه برای این کالا کار نمی‌کند");
      if (NEEDS_WEIGHT.has(categorySlug) && nums.weight_kg === undefined) warn("وزن نیامده؛ برای کالای سنگین هزینه‌ی حمل را نمی‌توان توضیح داد");
    }

    const specs = get("specs")
      .split("|")
      .map((s) => s.trim())
      .filter(Boolean)
      .map((s) => {
        const at = s.indexOf(":");
        return at > 0 ? { label: s.slice(0, at).trim(), value: s.slice(at + 1).trim() } : null;
      });
    if (specs.some((s) => s === null)) fail("هر مورد «مشخصات» باید به شکل «عنوان: مقدار» باشد");

    const imageFiles = get("image_files")
      .split("|")
      .map((s) => s.trim())
      .filter(Boolean);
    if (opts.knownImages) for (const f of imageFiles) if (!opts.knownImages.has(f)) warn(`فایل عکس «${f}» در پوشه‌ی عکس‌ها نیست`);
    if (imageFiles.length === 0) warn("عکس ندارد؛ نقاشی نمونه نمایش داده می‌شود");

    if (bad || !categorySlug || !availability || !installation) return;

    const slug = `${categorySlug}-${sku.toLowerCase()}`;
    if (slugs.has(slug)) {
      err(`نشانی صفحه‌ی «${slug}» تکراری می‌شود`);
      return;
    }
    slugs.add(slug);

    const w = nums.width_cm;
    const d = nums.depth_cm;
    const h = nums.height_cm;
    products.push({
      slug,
      sku,
      name: get("name"),
      brand: get("brand"),
      categorySlug,
      summary: get("summary"),
      description: get("description")
        .split("|")
        .map((s) => s.trim())
        .filter(Boolean),
      priceToman: nums.price_toman ?? null,
      availability,
      dimensions: w && d && h ? { widthCm: w, depthCm: d, heightCm: h } : undefined,
      weightKg: nums.weight_kg,
      installation,
      warrantyMonths: nums.warranty_months,
      features: get("features")
        .split("|")
        .map((s) => s.trim())
        .filter(Boolean),
      specs: specs.filter((s): s is { label: string; value: string } => s !== null),
      images: imageFiles.map((f) => imagePath(sku, f)),
      pairsWith: get("pairs_with")
        .split("|")
        .map((s) => s.trim())
        .filter(Boolean),
      isSample: false,
    });
  });

  // "Often bought together" must point at products that exist.
  const known = new Set(products.map((p) => p.slug));
  for (const p of products) {
    const bad = (p.pairsWith ?? []).filter((s) => !known.has(s));
    if (bad.length > 0) issues.push({ line: seen.get(p.sku) ?? 0, sku: p.sku, level: "warning", message: `«pairs_with» به صفحه‌ای اشاره می‌کند که نیست: ${bad.join("، ")}` });
    p.pairsWith = (p.pairsWith ?? []).filter((s) => known.has(s));
    if (p.pairsWith.length === 0) delete p.pairsWith;
  }
  return { products, issues };
}

export function formatIssues(issues: Issue[]): string {
  return issues.map((i) => `${i.level === "error" ? "خطا" : "هشدار"} · خط ${i.line}${i.sku ? ` · ${i.sku}` : ""} · ${i.message}`).join("\n");
}
