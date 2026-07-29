"use client";

import { useCallback, useEffect, useState } from "react";
import BatchFileList, { type BatchOutput } from "@/components/tools/BatchFileList";
import { loadPdf } from "@/lib/pdfjs";

interface PageImg { page: number; url: string; }

/**
 * Render every page of one PDF to an image blob. `format` is the export type;
 * JPG gets a white backdrop since it has no alpha channel.
 */
async function renderPages(
  file: File,
  format: "png" | "jpeg",
  scale: number,
  onPage?: (page: number, total: number) => void
): Promise<{ page: number; blob: Blob }[]> {
  const doc = await loadPdf(file);
  const out: { page: number; blob: Blob }[] = [];
  for (let p = 1; p <= doc.numPages; p++) {
    onPage?.(p, doc.numPages);
    const page = await doc.getPage(p);
    const viewport = page.getViewport({ scale });
    const canvas = document.createElement("canvas");
    canvas.width = viewport.width;
    canvas.height = viewport.height;
    const ctx = canvas.getContext("2d")!;
    await page.render({ canvas, canvasContext: ctx, viewport }).promise;
    if (format === "jpeg") {
      ctx.globalCompositeOperation = "destination-over";
      ctx.fillStyle = "#fff";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }
    const blob: Blob = await new Promise((res) =>
      canvas.toBlob((b) => res(b!), `image/${format}`, 0.92)
    );
    out.push({ page: p, blob });
  }
  return out;
}

// `format` presets the export type so slug pages like /tools/pdf-to-jpg can
// reuse this engine (users can still read pages out as the preset format).
export default function PdfToImages({ initialFiles, format = "png" }: { initialFiles?: File[]; format?: "png" | "jpeg" }) {
  const ext = format === "jpeg" ? "jpg" : "png";
  const [files, setFiles] = useState<File[]>([]);
  const [pages, setPages] = useState<PageImg[]>([]);
  const [scale, setScale] = useState(2);
  const [busy, setBusy] = useState(false);
  const [runToken, setRunToken] = useState(0);
  const [progress, setProgress] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [name, setName] = useState("page");

  const batch = files.length > 1;

  function selectFiles(list: File[]) {
    const pdfs = list.filter((f) => f.type === "application/pdf" || /\.pdf$/i.test(f.name));
    if (!pdfs.length) return;
    setFiles(pdfs);
    setError(null);
    setPages([]);
    if (pdfs.length === 1) run(pdfs[0]);
  }

  useEffect(() => {
    if (initialFiles?.length) selectFiles(initialFiles);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialFiles]);

  async function run(file: File) {
    setName(file.name.replace(/\.pdf$/i, ""));
    setBusy(true);
    setError(null);
    setPages([]);
    try {
      const rendered = await renderPages(file, format, scale, (p, total) =>
        setProgress(`Rendering page ${p} of ${total}…`)
      );
      setPages(rendered.map((r) => ({ page: r.page, url: URL.createObjectURL(r.blob) })));
      setProgress("");
    } catch (err) {
      console.error(err);
      setError("Could not render this PDF. It may be encrypted or corrupted.");
    } finally {
      setBusy(false);
    }
  }

  // Batch: every page of every PDF becomes an image. Each row yields many files,
  // so rows download as their own .zip and "Download all" flattens the lot.
  const processBatch = useCallback(
    async (f: File, report: (s: string) => void): Promise<BatchOutput[]> => {
      const base = f.name.replace(/\.pdf$/i, "");
      const rendered = await renderPages(f, format, scale, (p, total) => report(`Page ${p}/${total}`));
      return rendered.map((r) => ({ blob: r.blob, name: `${base}-page-${r.page}.${ext}` }));
    },
    [format, scale, ext]
  );

  function download(p: PageImg) {
    const a = document.createElement("a");
    a.href = p.url;
    a.download = `${name}-page-${p.page}.${ext}`;
    a.click();
  }

  return (
    <div>
      <div className="row" style={{ alignItems: "flex-end" }}>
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
        <div className="field" style={{ maxWidth: 180 }}>
          <label>Quality: {scale}×</label>
          <input type="range" min={1} max={4} step={0.5} value={scale} onChange={(e) => setScale(Number(e.target.value))} style={{ width: "100%" }} disabled={busy} />
        </div>
      </div>

      {error && <p style={{ color: "#ff6b6b" }}>{error}</p>}

      {batch ? (
        <>
          <p style={{ color: "var(--muted)", fontSize: ".85rem", marginBottom: 4 }}>
            {files.length} PDFs — every page of each one is exported as {ext.toUpperCase()}. Each
            file downloads as its own .zip, or grab all the images together.
          </p>
          <button type="button" className="btn secondary" style={{ marginBottom: 4 }} onClick={() => setRunToken((t) => t + 1)}>
            Re-render at {scale}×
          </button>
          <BatchFileList
            files={files}
            process={processBatch}
            runToken={runToken}
            zipName={`pdf-${ext}-pages`}
            showSavings={false}
            onClear={() => setFiles([])}
          />
        </>
      ) : (
        <>
          {busy && <p style={{ color: "var(--muted)" }}>{progress || "Loading…"}</p>}
          {pages.length > 0 && (
            <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))" }}>
              {pages.map((p) => (
                <div key={p.page} className="stat" style={{ padding: 10 }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.url} alt={`Page ${p.page}`} className="preview-img" style={{ maxHeight: 200 }} />
                  <button className="btn" style={{ marginTop: 8, width: "100%" }} onClick={() => download(p)}>⬇ Page {p.page}</button>
                </div>
              ))}
            </div>
          )}
        </>
      )}

      <p className="privacy-note">🔒 Rendering runs in your browser with PDF.js — your files are never uploaded.</p>
    </div>
  );
}
