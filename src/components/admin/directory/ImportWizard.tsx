"use client";

import { useMemo, useState } from "react";
import { Download, FileSpreadsheet } from "lucide-react";
import { Stepper, type Step } from "@/components/ui/Stepper";
import { Card } from "@/components/ui/Card";
import { Field } from "@/components/ui/Field";
import { SelectInput, TextInput } from "@/components/ui/Controls";
import { Button } from "@/components/ui/Button";
import { Alert } from "@/components/ui/Alert";
import { Badge } from "@/components/ui/Badge";
import { StatCard } from "@/components/ui/StatCard";
import { DataTable, type Column } from "@/components/ui/DataTable";
import { dataSources } from "@/data/directory/admin-demo";
import { sampleImportCsv } from "@/data/directory/sample-import";
import { buildRows, checkRows, errorReportCsv, guessMapping, importFields, statusLabels, templateHeaders, type CheckedRow, type ImportField, type RowStatus } from "@/data/directory/import-fields";
import { csvCell, parseCsv } from "@/lib/csv";

const MAX_BYTES = 2 * 1024 * 1024;
const MAX_ROWS = 5000;
const isHttps = (v: string) => /^https:\/\/[^\s.]+\.[^\s]{2,}$/i.test(v.trim());

const statusMeta: Record<RowStatus, { label: string; tone: "green" | "orange" | "red" | "gray" | "blue" }> = {
  ready: { label: statusLabels.ready, tone: "green" },
  warning: { label: statusLabels.warning, tone: "orange" },
  error: { label: statusLabels.error, tone: "red" },
  "duplicate-existing": { label: statusLabels["duplicate-existing"], tone: "blue" },
  "duplicate-file": { label: statusLabels["duplicate-file"], tone: "gray" },
  "campus-check": { label: statusLabels["campus-check"], tone: "gray" },
};

type Mapping = Record<ImportField, number>;

/**
 * Bulk import preview: pick the source, choose a CSV, map its columns, check every row (errors and
 * duplicates), then confirm. DEMO: the file is read in this browser tab only. Nothing is uploaded or stored,
 * and the real import will mark every record Unverified and unpublished until a person reviews it.
 */
export function ImportWizard() {
  const [step, setStep] = useState(1);
  const [sourceId, setSourceId] = useState("");
  const [srcUrl, setSrcUrl] = useState("");
  const [srcDate, setSrcDate] = useState("");
  const [fileName, setFileName] = useState("");
  const [csv, setCsv] = useState<string[][] | null>(null);
  const [mapping, setMapping] = useState<Mapping | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [filter, setFilter] = useState("");
  const [confirmed, setConfirmed] = useState(false);

  const headers = csv?.[0] ?? [];
  const checked = useMemo<CheckedRow[]>(() => (csv && mapping ? checkRows(buildRows(csv, mapping)) : []), [csv, mapping]);
  const count = (s: RowStatus) => checked.filter((r) => r.status === s).length;
  const importable = count("ready") + count("warning");
  const source = dataSources.find((s) => s.id === sourceId);

  const steps: Step[] = ["Source and file", "Match columns", "Check rows", "Confirm"].map((label, i) => ({
    label,
    state: i + 1 < step ? "done" : i + 1 === step ? "current" : "upcoming",
  }));

  function load(text: string, name: string) {
    const rows = parseCsv(text);
    const next: Record<string, string> = {};
    if (rows.length < 2) next.file = "The file needs a header row and at least one college.";
    else if (rows.length - 1 > MAX_ROWS) next.file = `This preview handles up to ${MAX_ROWS} rows at a time. Split the file.`;
    setErrors((e) => ({ ...e, ...next, ...(next.file ? {} : { file: "" }) }));
    if (next.file) return;
    setCsv(rows);
    setFileName(name);
    setMapping(guessMapping(rows[0]));
    setConfirmed(false);
  }

  async function onFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    if (!/\.csv$/i.test(file.name)) { setErrors((s) => ({ ...s, file: "Choose a .csv file." })); return; }
    if (file.size > MAX_BYTES) { setErrors((s) => ({ ...s, file: "The file must be 2 MB or smaller." })); return; }
    load(await file.text(), file.name);
  }

  function save(text: string, name: string) {
    const blob = new Blob([text], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = name;
    a.click();
    URL.revokeObjectURL(url);
  }

  const downloadTemplate = () => save(`${templateHeaders.map(csvCell).join(",")}\n`, "college-directory-template.csv");

  function next() {
    const n: Record<string, string> = {};
    if (step === 1) {
      if (!source) n.source = "Choose where this data came from.";
      if (!isHttps(srcUrl)) n.srcUrl = "Add the page the file was taken from (https://).";
      if (!srcDate) n.srcDate = "Enter the date of the source or download.";
      else if (new Date(srcDate) > new Date()) n.srcDate = "The source date cannot be in the future.";
      if (!csv) n.file = "Choose a CSV file or use the sample file.";
    }
    if (step === 2 && mapping) {
      const missing = importFields.filter((f) => f.required && mapping[f.key] < 0).map((f) => f.label);
      if (missing.length) n.mapping = `Match these required fields first: ${missing.join(", ")}.`;
    }
    setErrors(n);
    if (Object.keys(n).length === 0) setStep((s) => s + 1);
  }

  const old = srcDate && (() => { const c = new Date(); c.setMonth(c.getMonth() - 12); return new Date(srcDate) < c; })();

  const columns: Column<CheckedRow>[] = [
    { key: "line", header: "Line", sortValue: (r) => r.line, cell: (r) => r.line },
    { key: "name", header: "College", sortValue: (r) => r.values.name, cell: (r) => <span className="font-semibold text-navy-900">{r.values.name || "(no name)"}</span> },
    { key: "place", header: "Location", cell: (r) => [r.values.city, r.values.state].filter(Boolean).join(", ") || "-" },
    { key: "status", header: "Result", sortValue: (r) => r.status, cell: (r) => <Badge tone={statusMeta[r.status].tone}>{statusMeta[r.status].label}</Badge> },
    { key: "notes", header: "Notes", cell: (r) => (r.messages.length ? <ul className="space-y-1 text-xs text-navy-700">{r.messages.map((m) => <li key={m}>{m}</li>)}</ul> : <span className="text-xs text-navy-600">No issues</span>) },
  ];

  return (
    <div className="space-y-6">
      <Card><Stepper steps={steps} /></Card>

      {step === 1 && (
        <Card>
          <h2 className="font-display text-xl text-navy-900">1. Source and file</h2>
          <p className="mt-1 text-sm text-navy-600">Every import keeps its source name, page address and date. Do not copy pages from a website automatically. Use files you are allowed to use.</p>
          <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
            <Field id="iw-source" label="Source" error={errors.source}>
              <SelectInput id="iw-source" value={sourceId} onChange={(e) => setSourceId(e.target.value)} error={errors.source}>
                <option value="">Choose a source</option>
                {dataSources.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
              </SelectInput>
            </Field>
            <Field id="iw-date" label="Source date" error={errors.srcDate} hint="The date the list was published or downloaded.">
              <TextInput id="iw-date" type="date" value={srcDate} onChange={(e) => setSrcDate(e.target.value)} error={errors.srcDate} />
            </Field>
            <div className="sm:col-span-2">
              <Field id="iw-url" label="Page the file was taken from" error={errors.srcUrl}>
                <TextInput id="iw-url" placeholder="https://" value={srcUrl} onChange={(e) => setSrcUrl(e.target.value)} error={errors.srcUrl} />
              </Field>
            </div>
          </div>
          {source && <Alert variant="info" className="mt-5" title={source.name}>{source.access} {source.terms}</Alert>}
          {old && <Alert variant="warning" className="mt-5" title="This dataset is over 12 months old">Records from it are imported as Unverified and flagged Outdated. They are never treated as current verified data.</Alert>}

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <input id="iw-file" type="file" accept=".csv,text/csv" className="peer sr-only" onChange={onFile} />
            <label htmlFor="iw-file" className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full bg-saffron-500 px-5 py-2.5 text-sm font-bold text-navy-950 hover:bg-saffron-400 peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-navy-900">
              <FileSpreadsheet className="h-4 w-4" aria-hidden /> Choose CSV file
            </label>
            <Button variant="ghost" onClick={() => load(sampleImportCsv, "sample-import (DEMO).csv")}>Use the sample file (DEMO)</Button>
            <Button variant="ghost" onClick={downloadTemplate}><Download className="h-4 w-4" aria-hidden /> Download blank template</Button>
          </div>
          {errors.file && <p className="mt-3 text-sm font-medium text-danger-600" role="alert">{errors.file}</p>}
          {csv && <p className="mt-4 text-sm text-navy-700" role="status">Loaded <strong>{fileName}</strong>: {csv.length - 1} row{csv.length - 1 === 1 ? "" : "s"}, {headers.length} columns. The file stays in this browser tab.</p>}
        </Card>
      )}

      {step === 2 && mapping && (
        <Card>
          <h2 className="font-display text-xl text-navy-900">2. Match columns</h2>
          <p className="mt-1 text-sm text-navy-600">Tell us which column of your file holds each detail. We suggested matches from the column names. Fields marked * are required.</p>
          <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {importFields.map((f) => (
              <Field key={f.key} id={`iw-map-${f.key}`} label={`${f.label}${f.required ? " *" : ""}`}>
                <SelectInput id={`iw-map-${f.key}`} value={mapping[f.key]} onChange={(e) => setMapping({ ...mapping, [f.key]: Number(e.target.value) })}>
                  <option value={-1}>Not in my file</option>
                  {headers.map((h, i) => <option key={`${h}-${i}`} value={i}>{h || `Column ${i + 1}`}</option>)}
                </SelectInput>
              </Field>
            ))}
          </div>
          {errors.mapping && <p className="mt-4 text-sm font-medium text-danger-600" role="alert">{errors.mapping}</p>}
          <div className="mt-5"><Button variant="ghost" onClick={() => csv && setMapping(guessMapping(csv[0]))}>Reset to suggestions</Button></div>
        </Card>
      )}

      {step === 3 && (
        <div className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
            <StatCard label="Rows" value={checked.length} demo />
            <StatCard label="Ready" value={count("ready") + count("warning")} hint={`${count("warning")} with notes`} demo />
            <StatCard label="Errors" value={count("error")} demo />
            <StatCard label="Possible duplicates" value={count("duplicate-existing")} hint="of existing records" demo />
            <StatCard label="Repeated in file" value={count("duplicate-file")} demo />
            <StatCard label="Campus check" value={count("campus-check")} hint="kept separate until reviewed" demo />
          </div>
          <Card>
            <div className="max-w-xs"><SelectInput aria-label="Show rows" value={filter} onChange={(e) => setFilter(e.target.value)}>
              <option value="">All rows</option>
              {(Object.keys(statusMeta) as RowStatus[]).map((s) => <option key={s} value={s}>{statusMeta[s].label}</option>)}
            </SelectInput></div>
            <div className="mt-4">
              <DataTable columns={columns} rows={checked.filter((r) => !filter || r.status === filter)} rowKey={(r) => String(r.line)} caption="Import preview" pageSize={10} />
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <Button variant="ghost" onClick={() => save(errorReportCsv(checked), "import-error-report.csv")} disabled={checked.every((r) => r.status === "ready")}>
                <Download className="h-4 w-4" aria-hidden /> Download error report (CSV)
              </Button>
              <p className="text-xs text-navy-600">Only “Ready” rows are imported. Rows with errors, possible duplicates, repeated rows and campus checks are skipped so a person can fix or review them. Two campuses with the same name are never merged automatically.</p>
            </div>
          </Card>
        </div>
      )}

      {step === 4 && (
        <Card>
          <h2 className="font-display text-xl text-navy-900">4. Confirm</h2>
          <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
            <div><dt className="font-semibold text-navy-700">Source</dt><dd>{source?.name}</dd></div>
            <div><dt className="font-semibold text-navy-700">Source date</dt><dd>{srcDate}</dd></div>
            <div><dt className="font-semibold text-navy-700">File</dt><dd>{fileName}</dd></div>
            <div><dt className="font-semibold text-navy-700">Records to import</dt><dd>{importable} of {checked.length}</dd></div>
          </dl>
          <Alert variant="info" className="mt-5" title="What the real import will do">Every imported record starts as Unverified and unpublished, with this source, address and date attached. A person must review it before it shows on the public site.</Alert>
          <div className="mt-6"><Button disabled={importable === 0} onClick={() => setConfirmed(true)}>Import {importable} record{importable === 1 ? "" : "s"} (demo)</Button></div>
          {confirmed && <Alert variant="demo" className="mt-5" title="Nothing was imported">This is a preview. No records were created and the import history was not changed.</Alert>}
        </Card>
      )}

      <div className="flex flex-wrap items-center gap-3">
        {step > 1 && <Button variant="ghost" onClick={() => { setErrors({}); setStep((s) => s - 1); }}>Back</Button>}
        {step < 4 && <Button onClick={next}>{step === 3 ? "Continue" : "Next"}</Button>}
      </div>
    </div>
  );
}
