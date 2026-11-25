"use client";

import { useState } from "react";
import { Card } from "@/components/ui/Card";
import { Field } from "@/components/ui/Field";
import { SelectInput, TextArea, TextInput } from "@/components/ui/Controls";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { Timeline } from "@/components/ui/Timeline";
import { Toggle } from "@/components/ui/Toggle";
import { Button } from "@/components/ui/Button";
import { Alert } from "@/components/ui/Alert";
import { Badge } from "@/components/ui/Badge";
import { PortalPageHeader } from "@/components/layout/PortalPageHeader";
import { counsellors, leadDetail } from "@/data/demo/admin";
import type { DemoLead } from "@/data/demo/leads";
import { statusMap, type StatusKey } from "@/lib/status";

const leadStatuses: StatusKey[] = ["NEW", "CONTACTED", "INTERESTED", "COUNSELLING", "APPLICATION", "ADMITTED", "LOST", "NOT_INTERESTED"];

export function LeadDetail({ lead: base }: { lead: DemoLead }) {
  const lead = leadDetail(base);
  const [status, setStatus] = useState<StatusKey>(lead.status);
  const [counsellor, setCounsellor] = useState(lead.counsellor);
  const [followUp, setFollowUp] = useState(lead.followUp);
  const [priority, setPriority] = useState(lead.priority);
  const [doNotContact, setDoNotContact] = useState(false);
  const [notes, setNotes] = useState(lead.notes);
  const [noteText, setNoteText] = useState("");
  const [noteErr, setNoteErr] = useState("");
  const [applied, setApplied] = useState(false);

  function addNote(e: React.FormEvent) {
    e.preventDefault();
    if (noteText.trim().length < 3) { setNoteErr("Write at least a few words."); return; }
    setNoteErr("");
    setNotes([{ id: `new-${Date.now()}`, text: noteText.trim(), time: "Just now (demo)" }, ...notes]);
    setNoteText("");
  }

  return (
    <>
      <PortalPageHeader title={lead.name} description={`${lead.id} · ${lead.course} · ${lead.city}, ${lead.state}`} actions={<StatusBadge status={status} />} />

      <div className="grid gap-6 xl:grid-cols-[1fr_24rem]">
        <div className="min-w-0 space-y-6">
          <Card>
            <h2 className="font-display text-xl text-navy-900">Update lead</h2>
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <Field id="ld-status" label="Status">
                <SelectInput id="ld-status" value={status} onChange={(e) => { setStatus(e.target.value as StatusKey); setApplied(false); }}>
                  {leadStatuses.map((s) => <option key={s} value={s}>{statusMap[s].label}</option>)}
                </SelectInput>
              </Field>
              <Field id="ld-counsellor" label="Counsellor">
                <SelectInput id="ld-counsellor" value={counsellor} onChange={(e) => { setCounsellor(e.target.value); setApplied(false); }}>
                  {counsellors.filter((c) => c.active || c.name === counsellor).map((c) => <option key={c.id}>{c.name}</option>)}
                </SelectInput>
              </Field>
              <Field id="ld-follow" label="Next follow-up">
                <TextInput id="ld-follow" type="date" value={followUp} onChange={(e) => { setFollowUp(e.target.value); setApplied(false); }} />
              </Field>
              <Field id="ld-priority" label="Priority">
                <SelectInput id="ld-priority" value={priority} onChange={(e) => { setPriority(e.target.value as DemoLead["priority"]); setApplied(false); }}>
                  <option>High</option><option>Medium</option><option>Low</option>
                </SelectInput>
              </Field>
            </div>
            <div className="mt-5"><Button onClick={() => setApplied(true)}>Apply changes (demo)</Button></div>
            {applied && <Alert variant="demo" title="Changed on this page only" className="mt-4">The lead was not updated anywhere. Refreshing resets it.</Alert>}
          </Card>

          <Card>
            <h2 className="font-display text-xl text-navy-900">Notes</h2>
            <form onSubmit={addNote} noValidate className="mt-4">
              <Field id="ld-note" label="Add a note" error={noteErr}>
                <TextArea id="ld-note" rows={3} value={noteText} onChange={(e) => setNoteText(e.target.value)} error={noteErr} />
              </Field>
              <div className="mt-3"><Button type="submit" variant="secondary">Add note</Button></div>
            </form>
            <ul className="mt-6 space-y-4">
              {notes.map((n) => (
                <li key={n.id} className="rounded-2xl bg-navy-50 p-4 text-sm"><p className="text-navy-900">{n.text}</p><p className="mt-1 text-xs text-navy-500">{n.time}</p></li>
              ))}
            </ul>
          </Card>

          <Card>
            <h2 className="font-display text-xl text-navy-900">History</h2>
            <div className="mt-6"><Timeline items={lead.timeline} /></div>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <h2 className="font-display text-xl text-navy-900">Contact</h2>
            <dl className="mt-4 space-y-3 text-sm">
              {[["Email", lead.email], ["Phone", lead.phone], ["Source", lead.source], ["Course interest", lead.course]].map(([k, v]) => (
                <div key={k}><dt className="text-xs font-bold uppercase tracking-wider text-navy-500">{k}</dt><dd className="mt-0.5 font-semibold text-navy-900">{v}</dd></div>
              ))}
            </dl>
          </Card>

          <Card>
            <h2 className="font-display text-xl text-navy-900">Consent</h2>
            <p className="mt-2 text-sm text-navy-700">The student agreed to contact by:</p>
            <div className="mt-3 flex flex-wrap gap-2">{lead.consent.map((c) => <Badge key={c} tone="green">{c}</Badge>)}</div>
            <p className="mt-2 text-xs text-navy-500">Recorded on {lead.consentDate.replace("2026-11-", "")} Nov 2026 (demo)</p>
            <div className="mt-2 divide-y divide-navy-100">
              <Toggle checked={doNotContact} onChange={setDoNotContact} label="Do not contact" description="Stops all outreach to this student." />
            </div>
            {doNotContact && <Alert variant="warning" className="mt-3">All contact channels are blocked for this lead (demo).</Alert>}
          </Card>
        </div>
      </div>
    </>
  );
}
