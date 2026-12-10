"use client";

import { useState, useRef } from "react";
import Icon from "@/components/ui/Icon";

interface Department {
  department: string;
  language: string;
  tuitionFee: string;
  description: string;
}

interface ParsedUniversity {
  name: string;
  shortName: string;
  city: string;
  establishedYear: number | null;
  localRank: number | null;
  about: string;
  website: string;
  teachingLanguages: string[];
  coverColor: string;
  tags: string[];
  featured: boolean;
  order: number;
  bachelorDepartments: Department[];
  masterDepartments: Department[];
  phdDepartments: Department[];
}

interface Props {
  onImportDone: () => void;
}

export default function ExcelImport({ onImportDone }: Props) {
  const [step, setStep] = useState<"idle" | "parsed" | "saving" | "done">("idle");
  const [parsed, setParsed] = useState<ParsedUniversity | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  async function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setLoading(true);
    setError("");

    try {
      const form = new FormData();
      form.append("file", file);
      form.append("action", "parse");

      const res = await fetch("/api/excel", { method: "POST", body: form });
      const d = await res.json();
      if (!res.ok) { setError(d.error ?? "Parse failed"); return; }
      setParsed(d.parsed);
      setStep("parsed");
    } catch {
      setError("Failed to parse file");
    } finally {
      setLoading(false);
    }
  }

  async function handleSave() {
    if (!parsed) return;
    setStep("saving");
    setError("");

    try {
      const form = new FormData();
      form.append("action", "save");
      form.append("data", JSON.stringify(parsed));

      const res = await fetch("/api/excel", { method: "POST", body: form });
      const d = await res.json();
      if (!res.ok) { setError(d.error ?? "Save failed"); setStep("parsed"); return; }
      setStep("done");
      onImportDone();
    } catch {
      setError("Save failed");
      setStep("parsed");
    }
  }

  function reset() {
    setStep("idle");
    setParsed(null);
    setError("");
    if (inputRef.current) inputRef.current.value = "";
  }

  return (
    <div className="bg-surface rounded-xl border border-line p-6">
      <div className="flex items-center justify-between mb-2">
        <h3 className="font-medium text-ink">Excel Import — Single University</h3>
        <a
          href="/api/excel/template"
          download
          className="flex items-center gap-1.5 text-xs text-accent hover:text-ink border border-brand-500 hover:border-brand-300-dark px-3 py-1.5 rounded-lg transition-colors"
        >
          Download Template
        </a>
      </div>
      <p className="text-sm text-muted mb-4">
        Fill in the downloaded template and upload it. The file contains 4 sheets: <strong>Info</strong>, <strong>Bachelor</strong>, <strong>Master</strong>, and <strong>PhD Departments</strong>. Logo can be added after import.
      </p>

      {error && <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm mb-4">{error}</div>}

      {step === "idle" && (
        <div
          className="flex flex-col items-center justify-center border-2 border-dashed border-line rounded-xl py-12 text-center cursor-pointer hover:border-brand-300 transition-colors"
          onClick={() => inputRef.current?.click()}
        >
          <Icon name="sheet" className="mb-3 h-9 w-9 text-accent" />
          <div className="text-sm font-medium text-ink mb-1">Click to upload Excel file</div>
          <div className="text-xs text-muted">Supports .xlsx, .xls</div>
          <input ref={inputRef} type="file" accept=".xlsx,.xls" onChange={handleFile} className="hidden" />
          {loading && <div className="mt-3 text-sm text-accent animate-pulse">Parsing file...</div>}
        </div>
      )}

      {step === "parsed" && parsed && (
        <>
          <div className="mb-4 flex items-center justify-between">
            <span className="text-sm font-medium text-ink">Preview — review before saving</span>
            <button onClick={reset} className="text-xs text-muted hover:text-red-500 transition-colors">Reset</button>
          </div>

          {/* Info */}
          <div className="border border-line rounded-xl mb-4 overflow-hidden">
            <div className="bg-subtle px-4 py-2.5 text-xs font-medium text-ink/80">University Info</div>
            <div className="grid grid-cols-2 gap-x-6 gap-y-2 px-4 py-3 text-sm">
              {[
                ["Name", parsed.name],
                ["Short Name", parsed.shortName],
                ["City", parsed.city],
                ["Established Year", parsed.establishedYear ?? "—"],
                ["Local Rank", parsed.localRank ?? "—"],
                ["Website", parsed.website || "—"],
                ["Teaching Languages", parsed.teachingLanguages.join(", ") || "—"],
                ["Tags", parsed.tags.join(", ") || "—"],
                ["Featured", parsed.featured ? "Yes" : "No"],
                ["Order", parsed.order],
              ].map(([label, value]) => (
                <div key={String(label)}>
                  <span className="text-muted text-xs">{label}</span>
                  <div className="text-ink truncate">{String(value)}</div>
                </div>
              ))}
            </div>
            {parsed.about && (
              <div className="px-4 pb-3">
                <span className="text-muted text-xs">About</span>
                <div className="text-ink text-sm line-clamp-2">{parsed.about}</div>
              </div>
            )}
          </div>

          {/* Departments per degree */}
          {([
            ["Bachelor", parsed.bachelorDepartments],
            ["Master",   parsed.masterDepartments],
            ["PhD",      parsed.phdDepartments],
          ] as [string, Department[]][]).map(([label, depts]) => (
            <div key={label} className="border border-line rounded-xl mb-3 overflow-hidden">
              <div className="bg-subtle px-4 py-2.5 flex items-center justify-between">
                <span className="text-xs font-medium text-ink/80">{label} Departments</span>
                <span className="text-xs text-muted/80">{depts.length} program{depts.length !== 1 ? "s" : ""}</span>
              </div>
              {depts.length === 0 ? (
                <div className="px-4 py-3 text-xs text-muted/80 italic">No programs added</div>
              ) : (
                <div className="overflow-auto max-h-48">
                  <table className="w-full text-xs">
                    <thead className="bg-surface border-b border-line">
                      <tr>
                        {["Department", "Language", "Tuition Fee", "Description"].map((h) => (
                          <th key={h} className="text-left px-4 py-2 text-muted font-medium">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {depts.map((d, i) => (
                        <tr key={i} className={i % 2 === 0 ? "bg-surface" : "bg-subtle"}>
                          <td className="px-4 py-2 text-ink">{d.department}</td>
                          <td className="px-4 py-2 text-muted">{d.language || "—"}</td>
                          <td className="px-4 py-2 text-muted">{d.tuitionFee || "—"}</td>
                          <td className="px-4 py-2 text-muted max-w-xs truncate">{d.description || "—"}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          ))}
          <div className="mb-5" />

          <button
            onClick={handleSave}
            className="bg-brand-600 text-white px-6 py-2.5 rounded-lg text-sm font-medium hover:bg-brand-700 transition-colors"
          >
            Save University to Database
          </button>
        </>
      )}

      {step === "saving" && (
        <div className="text-center py-8 text-accent text-sm animate-pulse">Saving to database...</div>
      )}

      {step === "done" && (
        <div className="text-center py-8">
          <Icon name="checkCircle" className="mx-auto mb-3 h-10 w-10 text-green-600" />
          <div className="font-medium text-ink mb-1">{parsed?.name} saved successfully</div>
          <div className="text-sm text-muted mb-4">You can now add the logo from the university list.</div>
          <button onClick={reset} className="bg-brand-600 text-white px-5 py-2 rounded-lg text-sm font-medium hover:bg-brand-700 transition-colors">
            Import Another
          </button>
        </div>
      )}
    </div>
  );
}
