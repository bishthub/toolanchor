"use client";

import { useCallback, useEffect, useState } from "react";
import { PDFDocument } from "pdf-lib";
import BatchFileList, { type BatchOutput } from "@/components/tools/BatchFileList";
import { parseRanges, isRangeSpecValid } from "@/lib/pageRanges";

/** Rebuild one PDF without the pages at `drop` (zero-based). */
async function removePages(file: File, drop: Set<number>): Promise<Blob> {
  const src = await PDFDocument.load(await file.arrayBuffer());
  const keep = src.getPageIndices().filter((i) => !drop.has(i));
  if (!keep.length) throw new Error("That would delete every page");
  const out = await PDFDocument.create();
  const copied = await out.copyPages(src, keep);
  copied.forEach((p) => out.addPage(p));
  const bytes = await out.save();
  return new Blob([bytes.slice().buffer], { type: "application/pdf" });
}

export default function DeletePdfPages({ initialFiles }: { initialFiles?: File[] }) {
  const [files, setFiles] = useState<File[]>([]);
  const [pageCount, setPageCount] = useState(0);
  const [toDelete, setToDelete] = useState<Set<number>>(new Set());
  const [spec, setSpec] = useState("");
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
    setToDelete(new Set());
    setPageCount(0);
    setStarted(false);
    // The page grid only makes sense for one file; a batch uses a range spec.
    if (pdfs.length === 1) {
      try {
        const doc = await PDFDocument.load(await pdfs[0].arrayBuffer());
        setPageCount(doc.getPageCount());
      } catch (err) {
        setError("Could not read this PDF. It may be encrypted or corrupted.");
        console.error(err);
      }
    }
  }

  useEffect(() => {
    if (initialFiles?.length) selectFiles(initialFiles);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialFiles]);

  function toggle(i: number) {
    setToDelete((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i); else next.add(i);
      return next;
    });
  }

  const keptCount = pageCount - toDelete.size;

  async function run() {
    if (!file || keptCount <= 0) return;
    setBusy(true);
    setError(null);
    try {
      const blob = await removePages(file, toDelete);
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = `${file.name.replace(/\.pdf$/i, "")}-pages-removed.pdf`;
      a.click();
      URL.revokeObjectURL(a.href);
    } catch (err) {
      setError("Could not rebuild this PDF.");
      console.error(err);
    } finally {
      setBusy(false);
    }
  }

  const processBatch = useCallback(
    async (f: File): Promise<BatchOutput> => {
      const src = await PDFDocument.load(await f.arrayBuffer());
      const drop = new Set(parseRanges(spec, src.getPageCount()));
      return {
        blob: await removePages(f, drop),
        name: `${f.name.replace(/\.pdf$/i, "")}-pages-removed.pdf`,
      };
    },
    [spec]
  );

  function startBatch() {
    if (!isRangeSpecValid(spec)) {
      setError('Enter the pages to delete from every file, e.g. "1, 4-6".');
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
            {files.length} PDFs — the same page numbers are removed from each one. Handy for
            stripping a cover sheet or fax header off a whole folder of scans.
          </p>
          <div className="field">
            <label>Pages to delete from every file (e.g. 1, 4-6)</label>
            <input className="input" value={spec} onChange={(e) => setSpec(e.target.value)} placeholder="1" />
          </div>
          <button className="btn" onClick={startBatch} style={{ marginBottom: 8 }}>
            {started ? "Re-run with these pages" : `⬇ Delete from ${files.length} PDFs`}
          </button>
          {started && (
            <BatchFileList
              files={files}
              process={processBatch}
              runToken={runToken}
              zipName="pages-removed-pdfs"
              showSavings={false}
              onClear={() => { setFiles([]); setStarted(false); }}
            />
          )}
        </>
      )}

      {!batch && pageCount > 0 && (
        <>
          <div className="field">
            <label>Tap the pages you want to delete ({toDelete.size} selected, {keptCount} will remain)</label>
            <div className="page-grid">
              {Array.from({ length: pageCount }, (_, i) => (
                <button
                  key={i}
                  type="button"
                  className={`page-cell ${toDelete.has(i) ? "is-deleting" : ""}`}
                  onClick={() => toggle(i)}
                  aria-pressed={toDelete.has(i)}
                >
                  <span className="page-num">{i + 1}</span>
                  {toDelete.has(i) && <span className="page-x" aria-hidden="true">✕</span>}
                </button>
              ))}
            </div>
          </div>
          <button className="btn" onClick={run} disabled={busy || toDelete.size === 0 || keptCount <= 0}>
            {busy ? "Building…" : `⬇ Delete ${toDelete.size} page${toDelete.size === 1 ? "" : "s"} & download`}
          </button>
          {keptCount <= 0 && <p style={{ color: "#ff6b6b", marginTop: 10 }}>You can’t delete every page — keep at least one.</p>}
        </>
      )}

      {error && <p style={{ color: "#ff6b6b", marginTop: 12 }}>{error}</p>}
      <p className="privacy-note">🔒 Your PDFs are edited in your browser — never uploaded.</p>
    </div>
  );
}
