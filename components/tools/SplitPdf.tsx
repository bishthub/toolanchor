"use client";

import { useCallback, useEffect, useState } from "react";
import { PDFDocument } from "pdf-lib";
import BatchFileList, { type BatchOutput } from "@/components/tools/BatchFileList";
import { parseRanges, isRangeSpecValid } from "@/lib/pageRanges";

/** Copy the pages named by `spec` out of one PDF into a new document. */
async function extractPages(file: File, spec: string): Promise<Blob> {
  const src = await PDFDocument.load(await file.arrayBuffer());
  const indices = parseRanges(spec, src.getPageCount());
  if (!indices.length) throw new Error(`No pages in range (file has ${src.getPageCount()})`);
  const out = await PDFDocument.create();
  const pages = await out.copyPages(src, indices);
  pages.forEach((p) => out.addPage(p));
  const bytes = await out.save();
  return new Blob([bytes.slice().buffer], { type: "application/pdf" });
}

export default function SplitPdf({ initialFiles }: { initialFiles?: File[] }) {
  const [files, setFiles] = useState<File[]>([]);
  const [pageCount, setPageCount] = useState<number | null>(null);
  const [ranges, setRanges] = useState("");
  const [busy, setBusy] = useState(false);
  const [runToken, setRunToken] = useState(0);
  const [started, setStarted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const file = files.length === 1 ? files[0] : null;
  const batch = files.length > 1;

  async function selectFiles(list: File[]) {
    const pdfs = list.filter((f) => f.type === "application/pdf" || /\.pdf$/i.test(f.name));
    if (!pdfs.length) return;
    setFiles(pdfs);
    setError(null);
    setPageCount(null);
    setStarted(false);
    // Only a single file gets a page count up front — a batch resolves ranges
    // against each file's own length as it runs.
    if (pdfs.length === 1) {
      try {
        const doc = await PDFDocument.load(await pdfs[0].arrayBuffer());
        setPageCount(doc.getPageCount());
      } catch {
        setError("Could not read this PDF. It may be encrypted or corrupted.");
      }
    }
  }

  useEffect(() => {
    if (initialFiles?.length) selectFiles(initialFiles);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialFiles]);

  async function extract() {
    if (!file || !pageCount) return;
    if (!parseRanges(ranges, pageCount).length) {
      setError(`Enter valid pages between 1 and ${pageCount}, e.g. "1-3, 5".`);
      return;
    }
    setBusy(true);
    setError(null);
    try {
      const blob = await extractPages(file, ranges);
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = `${file.name.replace(/\.pdf$/i, "")}-pages.pdf`;
      a.click();
      URL.revokeObjectURL(a.href);
    } catch (err) {
      setError("Could not split this PDF.");
      console.error(err);
    } finally {
      setBusy(false);
    }
  }

  const processBatch = useCallback(
    async (f: File): Promise<BatchOutput> => ({
      blob: await extractPages(f, ranges),
      name: `${f.name.replace(/\.pdf$/i, "")}-pages.pdf`,
    }),
    [ranges]
  );

  function startBatch() {
    if (!isRangeSpecValid(ranges)) {
      setError('Enter the pages to pull out of every file, e.g. "1-3, 5".');
      return;
    }
    setError(null);
    setStarted(true);
    setRunToken((t) => t + 1);
  }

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
        />
      </div>

      {batch && (
        <>
          <p style={{ color: "var(--muted)", fontSize: ".9rem" }}>
            {files.length} PDFs — the same pages are pulled out of each one. Files that are
            shorter than the range give you whatever pages they do have.
          </p>
          <div className="field">
            <label>Pages to extract from every file (e.g. 1-3, 5)</label>
            <input
              className="input"
              value={ranges}
              onChange={(e) => setRanges(e.target.value)}
              placeholder="1-3"
            />
          </div>
          <button className="btn" onClick={startBatch} style={{ marginBottom: 8 }}>
            {started ? "Re-run with these pages" : `⬇ Extract from ${files.length} PDFs`}
          </button>
          {started && (
            <BatchFileList
              files={files}
              process={processBatch}
              runToken={runToken}
              zipName="split-pdfs"
              showSavings={false}
              onClear={() => { setFiles([]); setStarted(false); }}
            />
          )}
        </>
      )}

      {!batch && pageCount !== null && (
        <>
          <p style={{ color: "var(--muted)", fontSize: ".9rem" }}>
            This PDF has <strong>{pageCount}</strong> page{pageCount === 1 ? "" : "s"}.
          </p>
          <div className="field">
            <label>Pages to extract (e.g. 1-3, 5, 8-{pageCount})</label>
            <input
              className="input"
              value={ranges}
              onChange={(e) => setRanges(e.target.value)}
              placeholder={`1-${Math.min(3, pageCount)}`}
            />
          </div>
          <button className="btn" onClick={extract} disabled={busy}>
            {busy ? "Extracting…" : "⬇ Extract pages"}
          </button>
        </>
      )}

      {error && <p style={{ color: "#ff6b6b", marginTop: 12 }}>{error}</p>}
      <p className="privacy-note">🔒 Your PDFs are processed in your browser — never uploaded.</p>
    </div>
  );
}
