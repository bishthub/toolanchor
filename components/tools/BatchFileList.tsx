"use client";

// ─────────────────────────────────────────────────────────────────────────
// Shared batch runner for the file tools. Given a list of input files and a
// per-file `process` function, it runs them sequentially (to bound memory),
// shows per-file status + savings, and offers per-file and "Download all
// (.zip)" downloads. A failing file errors on its own row without stopping the
// batch. Everything stays in the browser — nothing is uploaded.
//
// Re-run: the parent owns the processing options and passes them into
// `process`; bumping `runToken` reprocesses every file with the latest options
// (so a 50-file batch isn't re-run on every slider tick — only on demand).
//
// A `process` fn may return one output or several (PDF → images yields a file
// per page). Multi-output rows download as their own .zip; "Download all"
// always flattens every output into a single .zip.
// ─────────────────────────────────────────────────────────────────────────

import { useEffect, useRef, useState } from "react";
import { downloadAsZip } from "@/lib/zip";

export interface BatchOutput {
  blob: Blob;
  name: string;
}

type Status = "queued" | "processing" | "done" | "error";

interface Row {
  file: File;
  status: Status;
  outs?: BatchOutput[];
  outSize?: number;
  error?: string;
  note?: string;
}

function fmt(n: number): string {
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`;
  return `${(n / 1024 / 1024).toFixed(2)} MB`;
}

function saved(orig: number, out: number): number {
  if (!orig) return 0;
  return Math.round((1 - out / orig) * 100);
}

export default function BatchFileList({
  files,
  process,
  zipName,
  runToken = 0,
  showSavings = true,
  onClear,
}: {
  files: File[];
  /** `report` surfaces progress on the file's own row — for slow engines (OCR, qpdf). */
  process: (file: File, report: (text: string) => void) => Promise<BatchOutput | BatchOutput[]>;
  zipName: string;
  runToken?: number;
  showSavings?: boolean;
  onClear?: () => void;
}) {
  const [rows, setRows] = useState<Row[]>(() => files.map((f) => ({ file: f, status: "queued" as const })));
  const processRef = useRef(process);
  processRef.current = process;

  useEffect(() => {
    let cancelled = false;
    setRows(files.map((f) => ({ file: f, status: "queued" as const })));
    (async () => {
      for (let i = 0; i < files.length; i++) {
        if (cancelled) return;
        setRows((prev) => prev.map((r, idx) => (idx === i ? { ...r, status: "processing", note: undefined } : r)));
        try {
          const report = (text: string) => {
            if (!cancelled) setRows((prev) => prev.map((r, idx) => (idx === i ? { ...r, note: text } : r)));
          };
          const result = await processRef.current(files[i], report);
          if (cancelled) return;
          const outs = Array.isArray(result) ? result : [result];
          const outSize = outs.reduce((n, o) => n + o.blob.size, 0);
          setRows((prev) =>
            prev.map((r, idx) => (idx === i ? { ...r, status: "done", outs, outSize, note: undefined } : r))
          );
        } catch (err) {
          if (cancelled) return;
          const message = err instanceof Error ? err.message : "Could not process this file.";
          setRows((prev) => prev.map((r, idx) => (idx === i ? { ...r, status: "error", error: message, note: undefined } : r)));
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [files, runToken]);

  const done = rows.filter((r) => r.status === "done" && r.outs?.length);
  const active = rows.some((r) => r.status === "processing" || r.status === "queued");
  const outCount = done.reduce((n, r) => n + r.outs!.length, 0);

  async function downloadOne(r: Row) {
    if (!r.outs?.length) return;
    // A row that produced many files (one per page) downloads as its own .zip.
    if (r.outs.length > 1) {
      const base = r.file.name.replace(/\.[^.]+$/, "");
      await downloadAsZip(r.outs.map((o) => ({ name: o.name, data: o.blob })), base);
      return;
    }
    const url = URL.createObjectURL(r.outs[0].blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = r.outs[0].name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  async function downloadAll() {
    if (done.length === 0) return;
    const entries = done.flatMap((r) => r.outs!.map((o) => ({ name: o.name, data: o.blob })));
    await downloadAsZip(entries, zipName);
  }

  return (
    <div className="batch">
      <div className="batch-bar">
        <span className="batch-progress">
          {active ? `Processing ${done.length + rows.filter((r) => r.status === "error").length}/${rows.length}…` : `${done.length} of ${rows.length} ready`}
        </span>
        <div className="batch-actions">
          <button type="button" className="btn" onClick={downloadAll} disabled={done.length === 0}>
            ⬇ Download all ({outCount}) .zip
          </button>
          {onClear && (
            <button type="button" className="btn secondary" onClick={onClear} disabled={active}>
              Clear
            </button>
          )}
        </div>
      </div>

      <ul className="batch-list">
        {rows.map((r, i) => (
          <li key={`${r.file.name}-${i}`} className={`batch-row batch-${r.status}`}>
            <span className="batch-name" title={r.file.name}>{r.file.name}</span>
            <span className="batch-size">
              {r.status === "done" && r.outSize != null ? (
                <>
                  {fmt(r.file.size)} → {fmt(r.outSize)}
                  {r.outs!.length > 1 && <span className="batch-count"> ({r.outs!.length} files)</span>}
                  {showSavings && r.file.size > 0 && (
                    <span className="batch-saved"> −{Math.max(0, saved(r.file.size, r.outSize))}%</span>
                  )}
                </>
              ) : (
                fmt(r.file.size)
              )}
            </span>
            <span className="batch-status">
              {r.status === "queued" && "Queued"}
              {r.status === "processing" && (r.note || "Working…")}
              {r.status === "error" && <span className="batch-err" title={r.error}>Failed</span>}
              {r.status === "done" && (
                <button type="button" className="batch-dl" onClick={() => downloadOne(r)}>
                  {r.outs!.length > 1 ? "Download .zip" : "Download"}
                </button>
              )}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
