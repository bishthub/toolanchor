"use client";

import { useCallback, useEffect, useState } from "react";
import { runQpdf, QpdfError } from "@/lib/qpdf";
import WasmProgress from "@/components/WasmProgress";
import BatchFileList, { type BatchOutput } from "@/components/tools/BatchFileList";

export default function UnlockPdf({ initialFiles }: { initialFiles?: File[] }) {
  const [files, setFiles] = useState<File[]>([]);
  const [pw, setPw] = useState("");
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

  /** qpdf --decrypt --password=<pw> in out */
  async function decrypt(f: File, onStatus?: (s: string) => void): Promise<Blob> {
    const input = new Uint8Array(await f.arrayBuffer());
    const out = await runQpdf(input, (i, o) => ["--decrypt", `--password=${pw}`, i, o], onStatus);
    return new Blob([out.slice().buffer], { type: "application/pdf" });
  }

  async function run() {
    if (!file) return;
    setBusy(true); setError(null); setUrl(null); setStatus("Loading…");
    try {
      setUrl(URL.createObjectURL(await decrypt(file, setStatus)));
      setStatus("");
    } catch (err) {
      console.error(err);
      // qpdf exit code 2 = invalid password / structure.
      if (err instanceof QpdfError && err.code === 2) {
        setError("Wrong password, or this PDF isn't password-protected.");
      } else {
        setError("Could not unlock this PDF. Check the password and try again.");
      }
    } finally {
      setBusy(false);
    }
  }

  // A file with a different password fails on its own row — the rest keep going.
  const processBatch = useCallback(
    async (f: File, report: (s: string) => void): Promise<BatchOutput> => {
      try {
        return {
          blob: await decrypt(f, report),
          name: `${f.name.replace(/\.pdf$/i, "")}-unlocked.pdf`,
        };
      } catch (err) {
        if (err instanceof QpdfError && err.code === 2) {
          throw new Error("Wrong password, or not protected");
        }
        throw err;
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [pw]
  );

  return (
    <div>
      <div className="field">
        <label>Choose password-protected PDF(s)</label>
        <input
          type="file"
          accept="application/pdf"
          multiple
          onChange={(e) => selectFiles(Array.from(e.target.files ?? []))}
          className="input"
          disabled={busy}
        />
      </div>

      <div className="field" style={{ maxWidth: 320 }}>
        <label>Password</label>
        <input type="password" className="input" value={pw} onChange={(e) => setPw(e.target.value)} disabled={busy} autoComplete="off" />
      </div>

      {batch ? (
        <>
          <p style={{ color: "var(--muted)", fontSize: ".85rem", marginBottom: 8 }}>
            {files.length} PDFs — the same password is tried on each one. Files that use a
            different password fail on their own row without stopping the rest.
          </p>
          <button className="btn" onClick={() => { setStarted(true); setRunToken((t) => t + 1); }} style={{ marginBottom: 8 }}>
            {started ? "🔓 Re-run with this password" : `🔓 Unlock ${files.length} PDFs`}
          </button>
          {started && (
            <BatchFileList
              files={files}
              process={processBatch}
              runToken={runToken}
              zipName="unlocked-pdfs"
              showSavings={false}
              onClear={() => { setFiles([]); setStarted(false); }}
            />
          )}
        </>
      ) : (
        <button className="btn" onClick={run} disabled={!file || busy}>
          {busy ? "Working…" : "🔓 Unlock PDF"}
        </button>
      )}

      {busy && <WasmProgress status={status || "Working…"} />}
      {error && <p style={{ color: "#ff6b6b", marginTop: 12 }}>{error}</p>}

      {url && file && (
        <div style={{ marginTop: 16 }}>
          <a className="btn" href={url} download={`${file.name.replace(/\.pdf$/i, "")}-unlocked.pdf`} style={{ display: "inline-flex" }}>⬇ Download unlocked PDF</a>
        </div>
      )}

      <p className="privacy-note">🔒 Only works with the correct password — this is self-service unlocking, not cracking. Everything runs in your browser via qpdf; your PDFs and password are never uploaded.</p>
    </div>
  );
}
