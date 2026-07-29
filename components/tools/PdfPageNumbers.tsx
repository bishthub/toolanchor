"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import BatchFileList, { type BatchOutput } from "@/components/tools/BatchFileList";

type Pos = "left" | "center" | "right";

interface NumberOpts {
  pos: Pos;
  startAt: number;
  withTotal: boolean;
}

interface NumberResult {
  blob: Blob;
  pageCount: number;
}

/**
 * Draw page numbers along the bottom of every page of one PDF. `lastNumber`
 * overrides the "n / total" denominator — batch mode passes the whole set's
 * final number when numbering runs continuously across files.
 */
async function numberPdf(
  file: File,
  { pos, startAt, withTotal }: NumberOpts,
  lastNumber?: number
): Promise<NumberResult> {
  const doc = await PDFDocument.load(await file.arrayBuffer());
  const font = await doc.embedFont(StandardFonts.Helvetica);
  const pages = doc.getPages();
  const size = 11;
  const margin = 28;
  const last = lastNumber ?? startAt + pages.length - 1;
  pages.forEach((page, i) => {
    const { width } = page.getSize();
    const n = startAt + i;
    const text = withTotal ? `${n} / ${last}` : `${n}`;
    const tw = font.widthOfTextAtSize(text, size);
    let x = width / 2 - tw / 2;
    if (pos === "left") x = margin;
    if (pos === "right") x = width - margin - tw;
    page.drawText(text, { x, y: margin, size, font, color: rgb(0.15, 0.15, 0.15) });
  });
  const bytes = await doc.save();
  return { blob: new Blob([bytes.slice().buffer], { type: "application/pdf" }), pageCount: pages.length };
}

/** Page count of a PDF, for the continuous-numbering pre-pass. */
async function pageCountOf(file: File): Promise<number> {
  const doc = await PDFDocument.load(await file.arrayBuffer());
  return doc.getPageCount();
}

export default function PdfPageNumbers({ initialFiles }: { initialFiles?: File[] }) {
  const [files, setFiles] = useState<File[]>([]);
  const [pos, setPos] = useState<Pos>("center");
  const [start, setStart] = useState("1");
  const [withTotal, setWithTotal] = useState(false);
  const [continuous, setContinuous] = useState(false);
  const [busy, setBusy] = useState(false);
  const [runToken, setRunToken] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const file = files.length === 1 ? files[0] : null;
  const batch = files.length > 1;
  const startAt = parseInt(start, 10) || 1;

  function selectFiles(list: File[]) {
    const pdfs = list.filter((f) => f.type === "application/pdf" || /\.pdf$/i.test(f.name));
    if (!pdfs.length) return;
    setFiles(pdfs);
    setError(null);
  }

  useEffect(() => {
    if (initialFiles?.length) selectFiles(initialFiles);
  }, [initialFiles]);

  async function run() {
    if (!file) return;
    setBusy(true);
    setError(null);
    try {
      const { blob } = await numberPdf(file, { pos, startAt, withTotal });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = `${file.name.replace(/\.pdf$/i, "")}-numbered.pdf`;
      a.click();
      URL.revokeObjectURL(a.href);
    } catch (err) {
      setError("Could not add page numbers. The PDF may be encrypted or corrupted.");
      console.error(err);
    } finally {
      setBusy(false);
    }
  }

  // Batch: either restart the count in every file, or carry it across the whole
  // set (useful when the PDFs are consecutive chapters of one document).
  // Continuous mode counts every file's pages once up front, so each file's
  // first number is a pure function of its position — no dependence on the
  // order the queue happens to finish in.
  const counts = useRef<{ key: File[]; values: number[] } | null>(null);
  async function pageCounts(list: File[]): Promise<number[]> {
    if (counts.current?.key === list) return counts.current.values;
    const values = await Promise.all(list.map(pageCountOf));
    counts.current = { key: list, values };
    return values;
  }

  const processBatch = useCallback(
    async (f: File): Promise<BatchOutput> => {
      const name = `${f.name.replace(/\.pdf$/i, "")}-numbered.pdf`;
      if (!continuous) {
        const { blob } = await numberPdf(f, { pos, startAt, withTotal });
        return { blob, name };
      }
      const values = await pageCounts(files);
      const i = files.indexOf(f);
      const before = values.slice(0, i).reduce((a, b) => a + b, 0);
      const grandLast = startAt + values.reduce((a, b) => a + b, 0) - 1;
      const { blob } = await numberPdf(f, { pos, startAt: startAt + before, withTotal }, grandLast);
      return { blob, name };
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [pos, startAt, withTotal, continuous, files]
  );

  return (
    <div>
      <div className="field">
        <label>Choose PDF file(s)</label>
        <input
          type="file"
          accept="application/pdf"
          multiple
          onChange={(e) => selectFiles(Array.from(e.target.files ?? []))}
          className="input"
          disabled={busy}
        />
      </div>

      <div className="field">
        <label>Position</label>
        <div className="row">
          {(["left", "center", "right"] as const).map((p) => (
            <button key={p} type="button" className={`btn ${pos === p ? "" : "secondary"}`} onClick={() => setPos(p)}>
              {p[0].toUpperCase() + p.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="row">
        <div className="field">
          <label>Start at</label>
          <input type="number" className="input" value={start} onChange={(e) => setStart(e.target.value)} min={1} />
        </div>
        <div className="field">
          <label>Format</label>
          <label style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 6 }}>
            <input type="checkbox" checked={withTotal} onChange={(e) => setWithTotal(e.target.checked)} />
            <span style={{ color: "var(--muted)" }}>Show “n / total”</span>
          </label>
        </div>
      </div>

      {batch ? (
        <>
          <div className="field">
            <label style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <input type="checkbox" checked={continuous} onChange={(e) => setContinuous(e.target.checked)} />
              <span style={{ color: "var(--muted)" }}>
                Number continuously across all {files.length} files (chapter 2 picks up where chapter 1 ended)
              </span>
            </label>
          </div>
          <button type="button" className="btn secondary" style={{ marginBottom: 4 }} onClick={() => setRunToken((t) => t + 1)}>
            Re-run with these settings
          </button>
          <BatchFileList
            files={files}
            process={processBatch}
            runToken={runToken}
            zipName="numbered-pdfs"
            showSavings={false}
            onClear={() => setFiles([])}
          />
        </>
      ) : (
        <button className="btn" onClick={run} disabled={!file || busy}>
          {busy ? "Adding…" : "⬇ Add page numbers & download"}
        </button>
      )}

      {error && <p style={{ color: "#ff6b6b", marginTop: 12 }}>{error}</p>}
      <p className="privacy-note">🔒 Your PDFs are processed in your browser — never uploaded.</p>
    </div>
  );
}
