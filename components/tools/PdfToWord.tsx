"use client";

import { useCallback, useEffect, useState } from "react";
import BatchFileList, { type BatchOutput } from "@/components/tools/BatchFileList";
import { extractText } from "@/lib/pdfjs";

const DOCX_MIME = "application/vnd.openxmlformats-officedocument.wordprocessingml.document";

export default function PdfToWord({ initialFiles }: { initialFiles?: File[] }) {
  const [files, setFiles] = useState<File[]>([]);
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [url, setUrl] = useState<string | null>(null);

  const file = files.length === 1 ? files[0] : null;
  const batch = files.length > 1;

  function selectFiles(list: File[]) {
    const pdfs = list.filter((f) => f.type === "application/pdf" || /\.pdf$/i.test(f.name));
    if (!pdfs.length) return;
    setFiles(pdfs);
    setError(null);
    setUrl(null);
    if (pdfs.length === 1) run(pdfs[0]);
  }

  useEffect(() => {
    if (initialFiles?.length) selectFiles(initialFiles);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialFiles]);

  async function toDocx(f: File, onPage?: (p: number, total: number) => void): Promise<Blob> {
    const text = await extractText(f, onPage);
    const docx = buildSimpleDocx(text);
    return new Blob([docx as unknown as BlobPart], { type: DOCX_MIME });
  }

  async function run(f: File) {
    setBusy(true); setError(null); setUrl(null); setStatus("Reading PDF…");
    try {
      const blob = await toDocx(f, (i, total) => setStatus(`Processing page ${i} of ${total}…`));
      setUrl(URL.createObjectURL(blob));
      setStatus("");
    } catch (err) {
      console.error(err);
      setError("Could not convert this PDF. Make sure it has selectable text (not a scanned image).");
    } finally { setBusy(false); }
  }

  const processBatch = useCallback(
    async (f: File, report: (s: string) => void): Promise<BatchOutput> => ({
      blob: await toDocx(f, (p, total) => report(`Page ${p}/${total}`)),
      name: `${f.name.replace(/\.pdf$/i, "")}.docx`,
    }),
    []
  );

  return (
    <div>
      <div className="field">
        <label>Choose PDF file(s) with selectable text</label>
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
            {files.length} PDFs — each one becomes its own .docx. Download them individually or
            grab the whole set as a .zip.
          </p>
          <BatchFileList
            files={files}
            process={processBatch}
            zipName="converted-docs"
            showSavings={false}
            onClear={() => setFiles([])}
          />
        </>
      ) : (
        <>
          {busy && <p style={{ color: "var(--muted)" }}>{status}</p>}
          {url && (
            <div style={{ marginTop: 16 }}>
              <a className="btn" href={url} download={`${file?.name.replace(/\.pdf$/i, "") ?? "document"}.docx`} style={{ display: "inline-flex" }}>⬇ Download Word document</a>
            </div>
          )}
        </>
      )}

      {error && <p style={{ color: "#ff6b6b" }}>{error}</p>}
      <p className="privacy-note">🔒 Runs in your browser — your PDFs never leave your device. Works with selectable text PDFs only.</p>
    </div>
  );
}

function buildSimpleDocx(text: string): Uint8Array  {
  const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const paragraphs = text.split("\n").filter(Boolean).map((p) => `  <w:p><w:r><w:t>${esc(p)}</w:t></w:r></w:p>`).join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
<w:body>
${paragraphs}
</w:body>
</w:document>`;
  return new TextEncoder().encode(xml);
}
