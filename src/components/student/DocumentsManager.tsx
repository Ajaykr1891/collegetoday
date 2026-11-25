"use client";

import { useId, useState } from "react";
import { CheckCircle2, FileText, Upload, X } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Alert } from "@/components/ui/Alert";
import { Badge } from "@/components/ui/Badge";
import { requiredDocuments } from "@/data/demo/student";

const MAX_BYTES = 5 * 1024 * 1024;
const ACCEPT = ["application/pdf", "image/jpeg", "image/png"];

interface Picked {
  name: string;
  size: number;
}

const kb = (n: number) => (n < 1024 * 1024 ? `${Math.max(1, Math.round(n / 1024))} KB` : `${(n / 1024 / 1024).toFixed(1)} MB`);

/**
 * DOCUMENT UPLOAD INTERFACE (UI only). The browser lets the student pick a file
 * and we check its type and size, but the file is never read, sent or stored.
 * Real, private uploads are a later phase and need server-side checks.
 */
export function DocumentsManager() {
  const base = useId();
  const [picked, setPicked] = useState<Record<string, Picked | undefined>>({});
  const [errors, setErrors] = useState<Record<string, string | undefined>>({});

  function onPick(id: string, files: FileList | null) {
    const file = files?.[0];
    if (!file) return;
    if (!ACCEPT.includes(file.type)) {
      setErrors((e) => ({ ...e, [id]: "Please choose a PDF, JPG or PNG file." }));
      return;
    }
    if (file.size > MAX_BYTES) {
      setErrors((e) => ({ ...e, [id]: "File is larger than 5 MB. Please choose a smaller file." }));
      return;
    }
    setErrors((e) => ({ ...e, [id]: undefined }));
    setPicked((p) => ({ ...p, [id]: { name: file.name, size: file.size } }));
  }

  const done = requiredDocuments.filter((d) => d.required && picked[d.id]).length;
  const total = requiredDocuments.filter((d) => d.required).length;

  return (
    <div className="space-y-6">
      <Alert variant="demo" title="Nothing is uploaded">
        This screen shows how document upload will look. Files you choose stay on your device: they are not read, sent or stored, and they disappear when you refresh. Please do not choose real documents.
      </Alert>

      <Card>
        <p className="text-sm font-bold text-navy-900" aria-live="polite">{done} of {total} required documents chosen (demo)</p>
        <ul className="mt-5 divide-y divide-navy-100">
          {requiredDocuments.map((d) => {
            const f = picked[d.id];
            const inputId = `${base}-${d.id}`;
            return (
              <li key={d.id} className="py-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <FileText className="mt-0.5 h-5 w-5 shrink-0 text-navy-500" aria-hidden />
                    <div>
                      <p className="font-bold text-navy-900">{d.name}</p>
                      <p className="mt-0.5 flex items-center gap-2 text-xs text-navy-500">{d.required ? <Badge tone="orange">Required</Badge> : <Badge tone="gray">Optional</Badge>} PDF, JPG or PNG, up to 5 MB</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <input id={inputId} type="file" accept=".pdf,.jpg,.jpeg,.png" className="peer sr-only" onChange={(e) => { onPick(d.id, e.target.files); e.target.value = ""; }} />
                    <label htmlFor={inputId} className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-navy-900/15 px-4 py-2 text-sm font-bold text-navy-900 transition hover:bg-navy-900 hover:text-white peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-saffron-500">
                      <Upload className="h-4 w-4" aria-hidden /> {f ? "Replace" : "Choose file"}<span className="sr-only"> for {d.name}</span>
                    </label>
                  </div>
                </div>
                {f && (
                  <p className="mt-3 flex items-center gap-2 rounded-xl bg-navy-50 px-3 py-2 text-sm text-navy-800">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-success-600" aria-hidden />
                    <span className="min-w-0 truncate">{f.name} ({kb(f.size)})</span>
                    <span className="ml-auto hidden text-xs text-navy-500 sm:inline">Chosen on this device only, not uploaded</span>
                    <button type="button" onClick={() => setPicked((p) => ({ ...p, [d.id]: undefined }))} aria-label={`Remove ${f.name}`} className="rounded-full p-1 text-navy-500 hover:bg-danger-50 hover:text-danger-700"><X className="h-4 w-4" aria-hidden /></button>
                  </p>
                )}
                {errors[d.id] && <p className="mt-2 text-sm font-medium text-danger-600" role="alert">{errors[d.id]}</p>}
              </li>
            );
          })}
        </ul>
      </Card>
    </div>
  );
}
