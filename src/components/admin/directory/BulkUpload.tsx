"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { CircleCheck, Download, UploadCloud } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Tabs } from "@/components/ui/Tabs";
import { Button } from "@/components/ui/Button";
import { Alert } from "@/components/ui/Alert";
import { templateHeaders } from "@/data/directory/import-fields";
import { csvCell, parseCsv } from "@/lib/csv";

const MAX_BYTES = 2 * 1024 * 1024;
const squash = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");

interface Kind {
  id: string;
  label: string;
  summary: string;
  headers: string[];
  required: string[];
  file: string;
}

const kinds: Kind[] = [
  { id: "new", label: "New colleges", summary: "Add many colleges at once. Rows are checked for errors and duplicates in the import wizard.", headers: templateHeaders, required: ["College name", "Ownership", "State", "City"], file: "new-colleges-template.csv" },
  {
    id: "fees", label: "Courses and fees", summary: "Update course lists and fees for colleges that already exist. Each fee needs a source.",
    headers: ["Record ID", "Course name", "Degree level", "Stream", "Standard length", "Entrance exam", "Fee per year (₹)", "Fee source"],
    required: ["Record ID", "Course name"], file: "courses-and-fees-template.csv",
  },
  {
    id: "verify", label: "Verification", summary: "Record the result of a verification round for many colleges. Verified rows need their source and a recent date.",
    headers: ["Record ID", "Verification status", "Source name", "Source page address", "Source date", "Verified by", "Verified on"],
    required: ["Record ID", "Verification status"], file: "verification-template.csv",
  },
];

function Panel({ kind }: { kind: Kind }) {
  const [over, setOver] = useState(false);
  const [report, setReport] = useState<{ name: string; rows: number; found: string[]; missing: string[]; unknown: string[] } | null>(null);
  const [error, setError] = useState("");
  const input = useRef<HTMLInputElement>(null);

  async function read(file: File | undefined) {
    setReport(null);
    if (!file) return;
    if (!/\.csv$/i.test(file.name)) return setError("Choose a .csv file.");
    if (file.size > MAX_BYTES) return setError("The file must be 2 MB or smaller.");
    const rows = parseCsv(await file.text());
    if (rows.length < 1) return setError("The file is empty.");
    setError("");
    const headers = rows[0].map((h) => h.trim());
    const known = new Map(kind.headers.map((h) => [squash(h), h]));
    const present = new Set(headers.map(squash));
    setReport({
      name: file.name,
      rows: rows.length - 1,
      found: headers.filter((h) => known.has(squash(h))),
      missing: kind.required.filter((h) => !present.has(squash(h))),
      unknown: headers.filter((h) => h && !known.has(squash(h))),
    });
  }

  function template() {
    const blob = new Blob([`${kind.headers.map(csvCell).join(",")}\n`], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = kind.file;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div>
      <p className="text-sm text-navy-700">{kind.summary}</p>
      <div className="mt-4 flex flex-wrap gap-3">
        <Button variant="ghost" onClick={template}><Download className="h-4 w-4" aria-hidden /> Download blank template</Button>
        {kind.id === "new" && <Button href="/admin/directory/import" variant="secondary">Open the import wizard</Button>}
      </div>

      <div
        onDragOver={(e) => { e.preventDefault(); setOver(true); }}
        onDragLeave={() => setOver(false)}
        onDrop={(e) => { e.preventDefault(); setOver(false); read(e.dataTransfer.files[0]); }}
        className={`mt-6 flex flex-col items-center rounded-3xl border-2 border-dashed px-6 py-12 text-center transition ${over ? "border-navy-500 bg-navy-100/60" : "border-navy-200 bg-white"}`}
      >
        <UploadCloud className="h-10 w-10 text-navy-500" aria-hidden />
        <p className="mt-3 font-display text-lg text-navy-900">Drop a CSV file here</p>
        <p className="mt-1 text-sm text-navy-600">or choose one. Up to 2 MB, first row = column names. The file is read in this tab only.</p>
        <input ref={input} id={`bu-${kind.id}`} type="file" accept=".csv,text/csv" className="sr-only" onChange={(e) => { read(e.target.files?.[0]); e.target.value = ""; }} />
        <label htmlFor={`bu-${kind.id}`} className="mt-5 inline-flex min-h-11 cursor-pointer items-center rounded-full bg-saffron-500 px-5 py-2.5 text-sm font-bold text-navy-950 hover:bg-saffron-400 focus-within:outline">Choose CSV file</label>
      </div>
      {error && <p className="mt-3 text-sm font-medium text-danger-600" role="alert">{error}</p>}

      {report && (
        <Card className="mt-6">
          <h3 className="flex items-center gap-2 font-display text-lg text-navy-900"><CircleCheck className="h-5 w-5 text-success-600" aria-hidden /> {report.name}</h3>
          <p className="mt-1 text-sm text-navy-700" role="status">{report.rows} data row{report.rows === 1 ? "" : "s"} found.</p>
          <dl className="mt-4 grid gap-4 text-sm sm:grid-cols-3">
            <div><dt className="font-bold text-navy-900">Columns recognised</dt><dd className="mt-1 text-navy-700">{report.found.length ? report.found.join(", ") : "None"}</dd></div>
            <div><dt className="font-bold text-navy-900">Required and missing</dt><dd className={`mt-1 ${report.missing.length ? "font-semibold text-danger-700" : "text-navy-700"}`}>{report.missing.length ? report.missing.join(", ") : "None. All required columns are present."}</dd></div>
            <div><dt className="font-bold text-navy-900">Columns we do not use</dt><dd className="mt-1 text-navy-700">{report.unknown.length ? report.unknown.join(", ") : "None"}</dd></div>
          </dl>
          <Alert variant="demo" className="mt-5" title="Nothing was uploaded">
            {kind.id === "new"
              ? <>The columns were checked in your browser. To check every row, <Link href="/admin/directory/import" className="font-semibold underline">use the import wizard</Link>.</>
              : "Only the columns were checked here. Row-by-row checks for this file type arrive with the real import."}
          </Alert>
        </Card>
      )}
    </div>
  );
}

/** Bulk upload screen: templates, a drop zone and a column check for three kinds of CSV. DEMO: nothing leaves the browser. */
export function BulkUpload() {
  return (
    <div className="space-y-6">
      <Card>
        <h2 className="font-display text-xl text-navy-900">Rules for every file</h2>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-navy-700">
          <li>CSV only, saved as UTF-8, with the column names in the first row.</li>
          <li>Use data you are allowed to use. Do not copy pages from a website automatically.</li>
          <li>Never put guesses in a column. Leave a cell empty when you do not know the answer.</li>
          <li>Fees and “verified” always need a source, a page address and a date.</li>
        </ul>
      </Card>
      <Card>
        <Tabs label="Bulk upload type" items={kinds.map((k) => ({ id: k.id, label: k.label, content: <Panel kind={k} /> }))} />
      </Card>
    </div>
  );
}
