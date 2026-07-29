"use client";

import { useCallback, useEffect, useState } from "react";
import BatchFileList, { type BatchOutput } from "@/components/tools/BatchFileList";
import { extractText } from "@/lib/pdfjs";

export default function PdfToText({ initialFiles }: { initialFiles?: File[] }) {
  const [files, setFiles] = useState<File[]>([]);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [progress, setProgress] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("document");

  const batch = files.length > 1;

  function selectFiles(list: File[]) {
    const pdfs = list.filter((f) => f.type === "application/pdf" || /\.pdf$/i.test(f.name));
    if (!pdfs.length) return;
    setFiles(pdfs);
    setError(null);
    setText("");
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
    setText("");
    try {
      setText(await extractText(file, (p, total) => setProgress(`Reading page ${p} of ${total}…`)));
      setProgress("");
    } catch (err) {
      console.error(err);
      setError("Could not read this PDF. It may be encrypted, or it may be a scanned image (try the OCR tool).");
    } finally {
      setBusy(false);
    }
  }

  const processBatch = useCallback(
    async (f: File, report: (s: string) => void): Promise<BatchOutput> => {
      const out = await extractText(f, (p, total) => report(`Page ${p}/${total}`));
      return {
        blob: new Blob([out], { type: "text/plain" }),
        name: `${f.name.replace(/\.pdf$/i, "")}.txt`,
      };
    },
    []
  );

  async function copy() { await navigator.clipboard.writeText(text); setCopied(true); setTimeout(() => setCopied(false), 1200); }
  function download() {
    const blob = new Blob([text], { type: "text/plain" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `${name}.txt`;
    a.click();
    URL.revokeObjectURL(a.href);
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
          disabled={busy}
        />
      </div>

      {batch ? (
        <>
          <p style={{ color: "var(--muted)", fontSize: ".85rem", marginBottom: 4 }}>
            {files.length} PDFs — each one becomes its own .txt file. Download them individually
            or grab the whole set as a .zip.
          </p>
          <BatchFileList
            files={files}
            process={processBatch}
            zipName="pdf-text"
            showSavings={false}
            onClear={() => setFiles([])}
          />
        </>
      ) : (
        <>
          {busy && <p style={{ color: "var(--muted)" }}>{progress || "Loading…"}</p>}
          {text && (
            <div className="field">
              <label>Extracted text</label>
              <textarea readOnly value={text} style={{ minHeight: 240 }} />
              <div className="row" style={{ marginTop: 8 }}>
                <button className="btn" onClick={copy}>{copied ? "✓ Copied" : "Copy text"}</button>
                <button className="btn secondary" onClick={download}>⬇ Download .txt</button>
              </div>
            </div>
          )}
        </>
      )}

      {error && <p style={{ color: "#ff6b6b" }}>{error}</p>}
      <p className="privacy-note">🔒 Extraction runs in your browser with PDF.js — your files are never uploaded.</p>
    </div>
  );
}
