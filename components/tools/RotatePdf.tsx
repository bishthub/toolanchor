"use client";

import { useCallback, useEffect, useState } from "react";
import { PDFDocument, degrees } from "pdf-lib";
import BatchFileList, { type BatchOutput } from "@/components/tools/BatchFileList";

/** Rotate every page of one PDF by `angle`, relative to its current rotation. */
async function rotatePdf(file: File, angle: number): Promise<Blob> {
  const doc = await PDFDocument.load(await file.arrayBuffer());
  doc.getPages().forEach((page) => {
    const current = page.getRotation().angle;
    page.setRotation(degrees((current + angle) % 360));
  });
  const bytes = await doc.save();
  return new Blob([bytes.slice().buffer], { type: "application/pdf" });
}

export default function RotatePdf({ initialFiles }: { initialFiles?: File[] }) {
  const [files, setFiles] = useState<File[]>([]);
  const [angle, setAngle] = useState<90 | 180 | 270>(90);
  const [busy, setBusy] = useState(false);
  const [runToken, setRunToken] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const file = files.length === 1 ? files[0] : null;
  const batch = files.length > 1;

  function selectFiles(list: File[]) {
    const pdfs = list.filter((f) => f.type === "application/pdf" || /\.pdf$/i.test(f.name));
    if (!pdfs.length) return;
    setFiles(pdfs);
    setError(null);
  }

  useEffect(() => {
    if (initialFiles?.length) selectFiles(initialFiles);
  }, [initialFiles]);

  async function rotate() {
    if (!file) return;
    setBusy(true);
    setError(null);
    try {
      const blob = await rotatePdf(file, angle);
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = `${file.name.replace(/\.pdf$/i, "")}-rotated.pdf`;
      a.click();
      URL.revokeObjectURL(a.href);
    } catch (err) {
      setError("Could not rotate this PDF. It may be encrypted or corrupted.");
      console.error(err);
    } finally {
      setBusy(false);
    }
  }

  const processBatch = useCallback(
    async (f: File): Promise<BatchOutput> => ({
      blob: await rotatePdf(f, angle),
      name: `${f.name.replace(/\.pdf$/i, "")}-rotated.pdf`,
    }),
    [angle]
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
        <label>Rotate all pages by</label>
        <div className="row">
          {([90, 180, 270] as const).map((a) => (
            <button
              key={a}
              type="button"
              className={`btn ${angle === a ? "" : "secondary"}`}
              onClick={() => setAngle(a)}
            >
              {a}°
            </button>
          ))}
        </div>
      </div>

      {batch ? (
        <>
          <p style={{ color: "var(--muted)", fontSize: ".85rem", marginBottom: 4 }}>
            {files.length} PDFs — every page of each one rotated by {angle}°, one file at a time.
          </p>
          <button type="button" className="btn secondary" style={{ marginBottom: 4 }} onClick={() => setRunToken((t) => t + 1)}>
            Re-run with {angle}°
          </button>
          <BatchFileList
            files={files}
            process={processBatch}
            runToken={runToken}
            zipName="rotated-pdfs"
            showSavings={false}
            onClear={() => setFiles([])}
          />
        </>
      ) : (
        <button className="btn" onClick={rotate} disabled={!file || busy}>
          {busy ? "Rotating…" : "⬇ Rotate & download"}
        </button>
      )}

      {error && <p style={{ color: "#ff6b6b", marginTop: 12 }}>{error}</p>}
      <p className="privacy-note">🔒 Your PDFs are rotated in your browser — never uploaded.</p>
    </div>
  );
}
