// ─────────────────────────────────────────────────────────────────────────
// Page-range parsing shared by the PDF page tools.
//
// Batch mode needs a spec that applies to a whole queue of PDFs, so ranges are
// resolved against each file's own page count: "1-3, 5" on a 4-page file yields
// pages 1-3, and "last" style over-runs are simply clamped away rather than
// failing the file.
// ─────────────────────────────────────────────────────────────────────────

/** Parse "1-3, 5, 8-10" → zero-based, de-duplicated, in-order page indices. */
export function parseRanges(input: string, pageCount: number): number[] {
  const out: number[] = [];
  const seen = new Set<number>();

  function addPage(p: number) {
    if (p >= 1 && p <= pageCount && !seen.has(p)) {
      seen.add(p);
      out.push(p - 1);
    }
  }

  for (const part of input.split(",")) {
    const chunk = part.trim();
    if (!chunk) continue;
    const m = chunk.match(/^(\d+)\s*-\s*(\d+)$/);
    if (m) {
      let [a, b] = [parseInt(m[1], 10), parseInt(m[2], 10)];
      if (a > b) [a, b] = [b, a];
      for (let p = a; p <= b; p++) addPage(p);
    } else if (/^\d+$/.test(chunk)) {
      addPage(parseInt(chunk, 10));
    }
  }
  return out;
}

/** True when a spec names at least one page number, ignoring page-count limits. */
export function isRangeSpecValid(input: string): boolean {
  return parseRanges(input, Number.MAX_SAFE_INTEGER).length > 0;
}
