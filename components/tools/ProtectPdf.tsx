"use client";

import { useCallback, useEffect, useState } from "react";
import { runQpdf } from "@/lib/qpdf";
import WasmProgress from "@/components/WasmProgress";
import BatchFileList, { type BatchOutput } from "@/components/tools/BatchFileList";

export default function ProtectPdf({ initialFiles }: { initialFiles?: File[] }) {
  const [files, setFiles] = useState<File[]>([]);
  const [pw, setPw] = useState("");
  const [pw2, setPw2] = useState("");
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState("");
  const [runToken, setRunToken] = useState(0);
  const [started, setStarted] = useState(false);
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
    setStarted(false);
  }

  useEffect(() => {
    if (initialFiles?.length) selectFiles(initialFiles);
  }, [initialFiles]);

  /** qpdf --encrypt <user-pw> <owner-pw> 256 -- in out  (AES-256) */
  async function encrypt(f: File, onStatus?: (s: string) => void): Promise<Blob> {
    const input = new Uint8Array(await f.arrayBuffer());
    const out = await runQpdf(input, (i, o) => ["--encrypt", pw, pw, "256", "--", i, o], onStatus);
    return new Blob([out.slice().buffer], { type: "application/pdf" });
  }

  function validate(): boolean {
    if (pw.length < 3) { setError("Choose a password of at least 3 characters."); return false; }
    if (pw !== pw2) { setError("The two passwords don't match."); return false; }
    setError(null);
    return true;
  }

  async function run() {
    if (!file || !validate()) return;
    setBusy(true); setUrl(null); setStatus("Loading…");
    try {
      setUrl(URL.createObjectURL(await encrypt(file, setStatus)));
      setStatus("");
    } catch (err) {
      console.error(err);
      setError("Could not protect this PDF. If it's already encrypted, unlock it first.");
    } finally {
      setBusy(false);
    }
  }

  const processBatch = useCallback(
    async (f: File, report: (s: string) => void): Promise<BatchOutput> => ({
      blob: await encrypt(f, report),
      name: `${f.name.replace(/\.pdf$/i, "")}-protected.pdf`,
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [pw]
  );

  function startBatch() {
    if (!validate()) return;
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
          disabled={busy}
        />
      </div>

      <div className="row">
        <div className="field">
          <label>Password</label>
          <input type="password" className="input" value={pw} onChange={(e) => setPw(e.target.value)} disabled={busy} autoComplete="new-password" />
        </div>
        <div className="field">
          <label>Confirm password</label>
          <input type="password" className="input" value={pw2} onChange={(e) => setPw2(e.target.value)} disabled={busy} autoComplete="new-password" />
        </div>
      </div>

      {batch ? (
        <>
          <p style={{ color: "var(--muted)", fontSize: ".85rem", marginBottom: 8 }}>
            {files.length} PDFs — the same password is applied to each one, encrypted one at a time.
          </p>
          <button className="btn" onClick={startBatch} style={{ marginBottom: 8 }}>
            {started ? "🔒 Re-run with this password" : `🔒 Protect ${files.length} PDFs`}
          </button>
          {started && (
            <BatchFileList
              files={files}
              process={processBatch}
              runToken={runToken}
              zipName="protected-pdfs"
              showSavings={false}
              onClear={() => { setFiles([]); setStarted(false); }}
            />
          )}
        </>
      ) : (
        <button className="btn" onClick={run} disabled={!file || busy}>
          {busy ? "Working…" : "🔒 Protect PDF"}
        </button>
      )}

      {busy && <WasmProgress status={status || "Working…"} />}
      {error && <p style={{ color: "#ff6b6b", marginTop: 12 }}>{error}</p>}

      {url && file && (
        <div style={{ marginTop: 16 }}>
          <a className="btn" href={url} download={`${file.name.replace(/\.pdf$/i, "")}-protected.pdf`} style={{ display: "inline-flex" }}>⬇ Download protected PDF</a>
          <p style={{ color: "var(--muted)", fontSize: ".82rem", marginTop: 8 }}>Keep your password safe — it can’t be recovered if lost.</p>
        </div>
      )}

      {batch && started && (
        <p style={{ color: "var(--muted)", fontSize: ".82rem", marginTop: 8 }}>Keep your password safe — it can’t be recovered if lost.</p>
      )}

      <p className="privacy-note">🔒 Encryption (AES-256) runs in your browser via qpdf — your PDFs and password are never uploaded. First run downloads the engine (~1.3 MB, cached after).</p>
    </div>
  );
}
