"use client";

import { useState } from "react";
import { CalendarDays, Phone, UserRound } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Stepper } from "@/components/ui/Stepper";
import { Timeline } from "@/components/ui/Timeline";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { Alert } from "@/components/ui/Alert";
import { Field } from "@/components/ui/Field";
import { SelectInput, TextArea } from "@/components/ui/Controls";
import { DemoBadge } from "@/components/ui/Demo";
import { demoCounselling } from "@/data/demo/student";
import { formatDate } from "@/lib/format";

export function CounsellingStatus() {
  const c = demoCounselling;
  const [open, setOpen] = useState(false);
  const [slot, setSlot] = useState("");
  const [err, setErr] = useState("");
  const [shown, setShown] = useState(false);

  const close = () => { setOpen(false); setShown(false); setErr(""); };

  return (
    <div className="space-y-6">
      <Card>
        <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-navy-500">Your counselling plan <DemoBadge /></p>
        <div className="mt-6"><Stepper steps={c.stages.map((label, i) => ({ label, state: i < c.currentStage ? "done" : i === c.currentStage ? "current" : "upcoming" }))} /></div>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <h2 className="font-display text-xl text-navy-900">Next session</h2>
          <dl className="mt-5 space-y-4 text-sm">
            <div className="flex gap-3"><CalendarDays className="h-5 w-5 text-saffron-500" aria-hidden /><div><dt className="sr-only">When</dt><dd className="font-semibold text-navy-900">{formatDate(c.nextSession.date)}, {c.nextSession.time}</dd></div></div>
            <div className="flex gap-3"><Phone className="h-5 w-5 text-saffron-500" aria-hidden /><div><dt className="sr-only">How</dt><dd className="font-semibold text-navy-900">{c.mode}</dd></div></div>
            <div className="flex gap-3"><UserRound className="h-5 w-5 text-saffron-500" aria-hidden /><div><dt className="sr-only">Counsellor</dt><dd className="font-semibold text-navy-900">{c.counsellor} (demo)</dd></div></div>
          </dl>
          <Button variant="ghost" className="mt-6" onClick={() => setOpen(true)}>Ask to reschedule</Button>
        </Card>
        <Card>
          <h2 className="font-display text-xl text-navy-900">Notes from your counsellor</h2>
          <div className="mt-6"><Timeline items={c.notes.map((n) => ({ title: n.title, description: n.text, time: n.time, tone: "navy" as const }))} /></div>
        </Card>
      </div>

      <Modal
        open={open}
        onClose={close}
        title="Ask to reschedule"
        description="This is a demo. No request will be sent to a counsellor."
        footer={shown ? <Button onClick={close}>Close</Button> : <><Button variant="ghost" onClick={close}>Cancel</Button><Button onClick={() => { if (!slot) { setErr("Choose a time."); return; } setErr(""); setShown(true); }}>Check request</Button></>}
      >
        {shown ? (
          <Alert variant="demo" title="Nothing was sent">Your preferred time was: {slot}. Because this is a demo, no counsellor received it. To reschedule now, call or WhatsApp the office.</Alert>
        ) : (
          <div className="grid gap-4">
            <Field id="res-slot" label="Preferred time" error={err}>
              <SelectInput id="res-slot" value={slot} onChange={(e) => setSlot(e.target.value)} error={err}>
                <option value="">Select</option>
                <option>Morning (10 am - 12 pm)</option>
                <option>Afternoon (12 pm - 4 pm)</option>
                <option>Evening (4 pm - 7 pm)</option>
              </SelectInput>
            </Field>
            <Field id="res-note" label="Note (optional)"><TextArea id="res-note" rows={3} /></Field>
          </div>
        )}
      </Modal>
    </div>
  );
}
