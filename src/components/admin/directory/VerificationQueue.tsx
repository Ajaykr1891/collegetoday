"use client";

import { useMemo, useState } from "react";
import { CircleHelp, Clock, ShieldCheck, TriangleAlert } from "lucide-react";
import { DataTable, type Column } from "@/components/ui/DataTable";
import { Modal } from "@/components/ui/Modal";
import { Field } from "@/components/ui/Field";
import { SelectInput, TextInput } from "@/components/ui/Controls";
import { Button } from "@/components/ui/Button";
import { StatCard } from "@/components/ui/StatCard";
import { DemoBadge } from "@/components/ui/Demo";
import { EmptyState } from "@/components/ui/EmptyState";
import { VerificationBadge, verificationLabel, verificationStatuses } from "@/components/directory/VerificationBadge";
import { directoryColleges } from "@/data/directory/colleges";
import { formatDate } from "@/data/directory/queries";
import type { DirectoryCollege, VerificationStatus } from "@/types/directory";

interface Review { status: VerificationStatus; srcName: string; srcUrl: string; srcDate: string; verifiedBy: string; verifiedOn: string }
type Errors = Partial<Record<keyof Review, string>>;

const isHttps = (v: string) => /^https:\/\/[^\s.]+\.[^\s]{2,}$/i.test(v.trim());

/**
 * Verification queue. Marking a record Verified needs the source name, page address and date, who checked
 * it and when, and a source under 12 months old. The decision lives on this page only (DEMO).
 */
export function VerificationQueue() {
  const [results, setResults] = useState<Record<string, Review>>({});
  const [filter, setFilter] = useState("");
  const [target, setTarget] = useState<DirectoryCollege | null>(null);
  const [form, setForm] = useState<Review>({ status: "VERIFIED", srcName: "", srcUrl: "", srcDate: "", verifiedBy: "", verifiedOn: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [note, setNote] = useState("");

  const rows = useMemo(
    () => directoryColleges.map((c) => (results[c.id] ? { ...c, verification: { ...c.verification, status: results[c.id].status } } : c)),
    [results],
  );
  const shown = rows.filter((c) => !filter || c.verification.status === filter);
  const count = (s: VerificationStatus) => rows.filter((c) => c.verification.status === s).length;

  function open(c: DirectoryCollege) {
    setTarget(c);
    setErrors({});
    setForm({
      status: "VERIFIED",
      srcName: c.verification.source?.name ?? "",
      srcUrl: c.verification.source?.url ?? "",
      srcDate: c.verification.source?.date ?? "",
      verifiedBy: "",
      verifiedOn: "",
    });
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!target) return;
    const n: Errors = {};
    if (form.status === "VERIFIED") {
      if (!form.srcName.trim()) n.srcName = "Name the source you checked.";
      if (!isHttps(form.srcUrl)) n.srcUrl = "Add the official page address (https://).";
      if (!form.srcDate) n.srcDate = "Enter the date of the source.";
      else {
        const cutoff = new Date();
        cutoff.setMonth(cutoff.getMonth() - 12);
        if (new Date(form.srcDate) > new Date()) n.srcDate = "The source date cannot be in the future.";
        else if (new Date(form.srcDate) < cutoff) n.srcDate = "This source is over 12 months old. Use a newer source or choose Outdated.";
      }
      if (!form.verifiedBy.trim()) n.verifiedBy = "Who checked it?";
      if (!form.verifiedOn) n.verifiedOn = "When was it checked?";
    }
    setErrors(n);
    if (Object.keys(n).length) return;
    setResults((r) => ({ ...r, [target.id]: form }));
    setNote(`${target.name} marked ${verificationLabel(form.status)}. Demo only: nothing was saved.`);
    setTarget(null);
  }

  const columns: Column<DirectoryCollege>[] = [
    { key: "name", header: "Institution", sortValue: (r) => r.name, cell: (r) => <span><span className="font-bold text-navy-900">{r.name}</span><span className="mt-0.5 flex items-center gap-2 text-xs text-navy-600">{r.id} {r.isDemo && <DemoBadge />}</span></span> },
    { key: "place", header: "Location", sortValue: (r) => `${r.state}${r.city}`, cell: (r) => `${r.city}, ${r.state}` },
    { key: "status", header: "Status", sortValue: (r) => r.verification.status, cell: (r) => <VerificationBadge status={r.verification.status} demo={r.isDemo} /> },
    { key: "source", header: "Source", cell: (r) => (r.verification.source ? <span>{r.verification.source.name}<span className="block text-xs text-navy-600">Dated {formatDate(r.verification.source.date)}</span></span> : <span className="text-navy-600">None recorded</span>) },
    { key: "last", header: "Last verified", sortValue: (r) => r.verification.verifiedOn ?? "", cell: (r) => formatDate(r.verification.verifiedOn) },
    { key: "action", header: "", className: "text-right", cell: (r) => <Button variant="ghost" onClick={() => open(r)}>Review<span className="sr-only"> {r.name}</span></Button> },
  ];

  const f = (k: keyof Review, label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <Field id={`vq-${k}`} label={label} error={errors[k]}>
      <TextInput id={`vq-${k}`} value={form[k]} onChange={(e) => setForm({ ...form, [k]: e.target.value })} error={errors[k]} {...props} />
    </Field>
  );

  return (
    <div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Unverified" value={count("UNVERIFIED")} icon={CircleHelp} hint="No one has checked these" demo />
        <StatCard label="Needs review" value={count("NEEDS_REVIEW")} icon={TriangleAlert} hint="Flagged for a re-check" demo />
        <StatCard label="Outdated" value={count("OUTDATED")} icon={Clock} hint="Source is too old" demo />
        <StatCard label="Verified" value={count("VERIFIED")} icon={ShieldCheck} hint="Checked against a source" demo />
      </div>
      <div className="mt-6 max-w-xs">
        <SelectInput aria-label="Filter by verification status" value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="">All statuses</option>
          {verificationStatuses.map((s) => <option key={s} value={s}>{verificationLabel(s)}</option>)}
        </SelectInput>
      </div>
      <p className="mt-4 text-sm text-navy-500" aria-live="polite">{note || `${shown.length} shown`}</p>
      <div className="mt-3">
        <DataTable columns={columns} rows={shown} rowKey={(r) => r.id} caption="Verification queue" pageSize={10} empty={<EmptyState title="Nothing in this status" />} />
      </div>

      <Modal
        open={target !== null}
        onClose={() => setTarget(null)}
        title={target ? `Review ${target.name}` : "Review"}
        description="Record what you checked. Verified needs a source under 12 months old."
        footer={<><Button variant="ghost" onClick={() => setTarget(null)}>Cancel</Button><Button type="submit" form="vq-form">Save decision (demo)</Button></>}
      >
        <form id="vq-form" onSubmit={submit} noValidate className="space-y-4">
          <Field id="vq-status" label="Decision">
            <SelectInput id="vq-status" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value as VerificationStatus })}>
              {verificationStatuses.map((s) => <option key={s} value={s}>{verificationLabel(s)}</option>)}
            </SelectInput>
          </Field>
          {form.status === "VERIFIED" && (
            <>
              {f("srcName", "Source name")}
              {f("srcUrl", "Source page address", { placeholder: "https://" })}
              {f("srcDate", "Source date", { type: "date" })}
              {f("verifiedBy", "Verified by")}
              {f("verifiedOn", "Verified on", { type: "date" })}
            </>
          )}
        </form>
      </Modal>
    </div>
  );
}
