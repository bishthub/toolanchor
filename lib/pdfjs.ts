// ─────────────────────────────────────────────────────────────────────────
// Lazy PDF.js loader shared by the read-side PDF tools (text, images, OCR).
// Keeps the worker wiring in one place so batch runs don't re-do it per file,
// and so the heavy bundle stays out of the initial page load.
// ─────────────────────────────────────────────────────────────────────────

type PdfjsModule = typeof import("pdfjs-dist");

let modPromise: Promise<PdfjsModule> | null = null;

export function getPdfjs(): Promise<PdfjsModule> {
  if (!modPromise) {
    modPromise = import("pdfjs-dist").then((pdfjs) => {
      pdfjs.GlobalWorkerOptions.workerSrc = new URL(
        "pdfjs-dist/build/pdf.worker.min.mjs",
        import.meta.url
      ).toString();
      return pdfjs;
    });
  }
  return modPromise;
}

/** Open a PDF file as a PDF.js document. */
export async function loadPdf(file: File) {
  const pdfjs = await getPdfjs();
  return pdfjs.getDocument({ data: new Uint8Array(await file.arrayBuffer()) }).promise;
}

/** Concatenate the selectable text of every page. */
export async function extractText(
  file: File,
  onPage?: (page: number, total: number) => void
): Promise<string> {
  const doc = await loadPdf(file);
  let out = "";
  for (let p = 1; p <= doc.numPages; p++) {
    onPage?.(p, doc.numPages);
    const page = await doc.getPage(p);
    const content = await page.getTextContent();
    out += content.items.map((it) => ("str" in it ? it.str : "")).join(" ") + "\n\n";
  }
  return out.trim();
}
