"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import WasmProgress from "@/components/WasmProgress";
import BatchFileList, { type BatchOutput } from "@/components/tools/BatchFileList";
import { loadPdf } from "@/lib/pdfjs";

const LANGS = [
  { code: "eng", label: "English" },
  { code: "spa", label: "Español" },
  { code: "fra", label: "Français" },
  { code: "deu", label: "Deutsch" },
  { code: "por", label: "Português" },
  { code: "ita", label: "Italiano" },
  { code: "hin", label: "हिन्दी" },
];

type TessWorker = Awaited<ReturnType<typeof import("tesseract.js")["createWorker"]>>;

export default function OcrPdf({ initialFiles }: { initialFiles?: File[] }) {
  const [files, setFiles] = useState<File[]>([]);
  const [pageCount, setPageCount] = useState(0);
  const [lang, setLang] = useState("eng");
  const [busy, setBusy] = useState(false);
  const [progress, setProgress] = useState("");
  const [progressPct, setProgressPct] = useState<number | undefined>(undefined);
  const [runToken, setRunToken] = useState(0);
  const [started, setStarted] = useState(false);
  const [text, setText] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const file = files.length === 1 ? files[0] : null;
  const batch = files.length > 1;

  // The tesseract logger is a closure created once per worker, so the current
  // page and the current progress sink both live in refs it can read.
  const pageProgress = useRef({ page: 0, total: 0 });
  const sink = useRef<(text: string, pct?: number) => void>(() => {});
  const workerRef = useRef<{ lang: string; worker: TessWorker } | null>(null);

  /**
   * One worker, reused across a whole batch — spinning up per file would repeat
   * the engine handshake 20 times. Swapped only when the language changes.
   */
  async function getWorker(): Promise<TessWorker> {
    if (workerRef.current?.lang === lang) return workerRef.current.worker;
    if (workerRef.current) {
      await workerRef.current.worker.terminate();
      workerRef.current = null;
    }
    const { createWorker } = await import("tesseract.js");
    const worker = await createWorker(lang, 1, {
      logger: (m: { status: string; progress: number }) => {
        const p = pageProgress.current;
        if (m.status === "recognizing text" && p.page > 0) {
          const pct = Math.round(m.progress * 100);
          sink.current(`Page ${p.page}/${p.total} — recognising… ${pct}%`, pct);
        }
      },
    });
    workerRef.current = { lang, worker };
    return worker;
  }

  // Free the engine when the tool unmounts.
  useEffect(() => {
    return () => {
      workerRef.current?.worker.terminate();
      workerRef.current = null;
    };
  }, []);

  /** Render each page and recognise it, returning the full text of one PDF. */
  async function ocrFile(f: File, report: (text: string, pct?: number) => void): Promise<string> {
    sink.current = report;
    report("Loading OCR engine…");
    const doc = await loadPdf(f);
    const total = doc.numPages;
    const worker = await getWorker();
    let out = "";
    for (let i = 1; i <= total; i++) {
      pageProgress.current = { page: i, total };
      report(`Page ${i}/${total} — rendering…`);
      const page = await doc.getPage(i);
      const base = page.getViewport({ scale: 1 });
      // Scale 2 for crisp OCR, but cap canvas width at ~2400px for very large pages.
      const scale = Math.min(2, 2400 / base.width);
      const viewport = page.getViewport({ scale });
      const canvas = document.createElement("canvas");
      canvas.width = Math.floor(viewport.width);
      canvas.height = Math.floor(viewport.height);
      const ctx = canvas.getContext("2d")!;
      await page.render({ canvas, canvasContext: ctx, viewport }).promise;
      const { data } = await worker.recognize(canvas);
      out += `--- Page ${i} ---\n${data.text.trim()}\n\n`;
    }
    pageProgress.current = { page: 0, total: 0 };
    return out.trim();
  }

  async function selectFiles(list: File[]) {
    const pdfs = list.filter((f) => f.type === "application/pdf" || /\.pdf$/i.test(f.name));
    if (!pdfs.length) return;
    setFiles(pdfs);
    setError(null);
    setText("");
    setPageCount(0);
    setStarted(false);
    if (pdfs.length === 1) {
      try {
        const doc = await loadPdf(pdfs[0]);
        setPageCount(doc.numPages);
      } catch (err) {
        console.error(err);
        setError("Could not open this PDF. It may be encrypted — unlock it first.");
        setFiles([]);
      }
    }
  }

  useEffect(() => {
    if (initialFiles?.length) selectFiles(initialFiles);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialFiles]);

  async function run() {
    if (!file || busy) return;
    setBusy(true);
    setError(null);
    setText("");
    setCopied(false);
    setProgressPct(undefined);
    try {
      const out = await ocrFile(file, (t, pct) => { setProgress(t); setProgressPct(pct); });
      setText(out);
      setProgress("");
    } catch (err) {
      console.error(err);
      setError("Could not run OCR on this PDF. Please try another file.");
    } finally {
      setBusy(false);
    }
  }

  const processBatch = useCallback(
    async (f: File, report: (s: string) => void): Promise<BatchOutput> => {
      const out = await ocrFile(f, (t) => report(t));
      return {
        blob: new Blob([out], { type: "text/plain" }),
        name: `${f.name.replace(/\.pdf$/i, "")}.txt`,
      };
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [lang]
  );

  async function copy() {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  }

  function downloadTxt() {
    const blob = new Blob([text], { type: "text/plain" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = file ? `${file.name.replace(/\.pdf$/i, "")}.txt` : "ocr.txt";
    a.click();
    URL.revokeObjectURL(a.href);
  }

  // If OCR finished but found almost nothing, the scan is probably too poor to read.
  const recognisedChars = text.replace(/--- Page \d+ ---/g, "").replace(/\s+/g, "").length;
  const nearlyEmpty = !busy && text.length > 0 && recognisedChars < 20;

  return (
    <div>
      <div className="field">
        <label>Choose scanned PDF(s)</label>
        <input
          type="file"
          accept="application/pdf"
          className="input"
          multiple
          disabled={busy}
          onChange={(e) => selectFiles(Array.from(e.target.files ?? []))}
        />
      </div>

      <div className="field">
        <label>Document language</label>
        <select className="input" value={lang} onChange={(e) => setLang(e.target.value)} disabled={busy}>
          {LANGS.map((l) => (
            <option key={l.code} value={l.code}>{l.label}</option>
          ))}
        </select>
      </div>

      {batch ? (
        <>
          <p style={{ color: "var(--muted)", fontSize: ".85rem" }}>
            {files.length} PDFs — each becomes its own .txt file. OCR runs on your device and is
            slow, so a queue this size can take a while; the engine loads once and is reused for
            every file. Leave the tab open while it works.
          </p>
          <button
            className="btn"
            style={{ marginTop: 8, marginBottom: 8 }}
            onClick={() => { setStarted(true); setRunToken((t) => t + 1); }}
          >
            {started ? "Re-run OCR" : `Run OCR on ${files.length} PDFs`}
          </button>
          {started && (
            <BatchFileList
              files={files}
              process={processBatch}
              runToken={runToken}
              zipName="ocr-text"
              showSavings={false}
              onClear={() => { setFiles([]); setStarted(false); }}
            />
          )}
        </>
      ) : (
        <>
          {file && pageCount > 0 && (
            <p style={{ color: "var(--muted)", fontSize: ".85rem" }}>
              {file.name} — {pageCount} page{pageCount === 1 ? "" : "s"}
            </p>
          )}

          {pageCount > 20 && (
            <p style={{ color: "var(--muted)", fontSize: ".85rem" }}>
              OCR runs on your device — long documents take a while; consider splitting first.
            </p>
          )}

          <div className="row" style={{ marginTop: 8 }}>
            <button className="btn" onClick={run} disabled={!file || pageCount === 0 || busy}>
              {busy ? "Working…" : "Run OCR"}
            </button>
          </div>

          {busy && <WasmProgress status={progress || "Working…"} pct={progressPct} />}

          {text && (
            <div className="field" style={{ marginTop: 14 }}>
              <label>Recognised text</label>
              <textarea readOnly value={text} rows={14} className="input" />
              {nearlyEmpty && (
                <p style={{ color: "var(--muted)", fontSize: ".85rem", marginTop: 6 }}>
                  Almost no text was recognised — the scan quality may be too low. Try a higher-resolution scan or a different language.
                </p>
              )}
              <div className="row" style={{ marginTop: 8 }}>
                <button className="btn" onClick={copy}>{copied ? "Copied ✓" : "Copy"}</button>
                <button className="btn secondary" onClick={downloadTxt}>Download .txt</button>
              </div>
            </div>
          )}
        </>
      )}

      {error && <p style={{ color: "#ff6b6b", marginTop: 12 }}>{error}</p>}

      <p className="privacy-note">🔒 OCR runs entirely in your browser — your PDFs never leave your device. The engine downloads once on first use.</p>
    </div>
  );
}
