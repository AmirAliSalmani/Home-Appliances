/**
 * Persian text helpers. Kept dependency-free and unit tested because search, URLs and
 * price display all depend on them.
 */

const ARABIC_TO_PERSIAN: Record<string, string> = {
  "ي": "ی", // Arabic yeh -> Persian yeh
  "ى": "ی", // alef maksura -> Persian yeh
  "ك": "ک", // Arabic kaf -> Persian kaf
};

const DIGIT_MAP: Record<string, string> = {};
"۰۱۲۳۴۵۶۷۸۹".split("").forEach((d, i) => (DIGIT_MAP[d] = String(i)));
"٠١٢٣٤٥٦٧٨٩".split("").forEach((d, i) => (DIGIT_MAP[d] = String(i)));

const ZWNJ = "‌";

/** Normalise letters and digits so "كابينت", "کابینت" and "کابینت۱" compare equal to their ASCII-digit forms. */
export function normalizePersian(input: string): string {
  return input
    .replace(/[يىك]/g, (c) => ARABIC_TO_PERSIAN[c] ?? c)
    .replace(/[۰-۹٠-٩]/g, (d) => DIGIT_MAP[d] ?? d)
    .replace(/[ً-ٰٟـ]/g, "") // harakat and tatweel
    .normalize("NFC");
}

/**
 * Key used for search comparison. Removes spaces and ZWNJ (half-space) so
 * "چای‌ساز" and "چای ساز" and "چایساز" all match, and lowercases Latin letters.
 */
export function searchKey(input: string): string {
  return normalizePersian(input).replace(new RegExp(`[\\s${ZWNJ}]+`, "g"), "").toLowerCase();
}

const faNumber = new Intl.NumberFormat("fa-IR");

/** 1234567 -> "۱٬۲۳۴٬۵۶۷" */
export function formatNumber(n: number): string {
  return faNumber.format(n);
}

/** Prices are stored and shown in Toman. */
export function formatToman(amount: number): string {
  return `${formatNumber(amount)} تومان`;
}

/** Latin-digit string with grouping, for schema.org and other machine output. */
export function toLatinDigits(input: string): string {
  return normalizePersian(input);
}
