"use client";

import { useState } from "react";
import { Lock } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Checkbox } from "@/components/ui/Controls";
import { Button } from "@/components/ui/Button";
import { Alert } from "@/components/ui/Alert";
import { Badge } from "@/components/ui/Badge";
import { defaultMatrix, permissions, roles } from "@/data/demo/admin";

const blurb: Record<string, string> = {
  Admin: "The owner. Always has every permission; this cannot be changed.",
  Counsellor: "Works with leads and students. Cannot see money or change roles.",
  Finance: "Planned role for commission and payment records. Not in use yet.",
};

/** One card per role with its permissions. Checking a box only changes this page. */
export function RolesMatrix() {
  const [matrix, setMatrix] = useState<Record<string, string[]>>(defaultMatrix);
  const [note, setNote] = useState(false);

  const toggle = (role: string, perm: string, on: boolean) => {
    setMatrix((m) => ({ ...m, [role]: on ? [...m[role], perm] : m[role].filter((p) => p !== perm) }));
    setNote(false);
  };

  return (
    <div className="space-y-6">
      <Alert variant="info" title="Design preview">Real permission checks must happen on the server, never only in the screen. This page shows how roles will be managed once sign-in exists.</Alert>
      <div className="grid gap-6 lg:grid-cols-3">
        {roles.map((role) => {
          const locked = role === "Admin";
          return (
            <Card key={role}>
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-display text-xl text-navy-900">{role}</h2>
                {locked ? <Badge tone="navy"><Lock className="mr-1 h-3 w-3" aria-hidden /> Locked</Badge> : <Badge tone="gray">{matrix[role].length} of {permissions.length}</Badge>}
              </div>
              <p className="mt-1 text-sm text-navy-600">{blurb[role]}</p>
              <fieldset className="mt-5 space-y-3">
                <legend className="sr-only">Permissions for {role}</legend>
                {permissions.map((perm) => (
                  <Checkbox
                    key={perm}
                    id={`perm-${role}-${perm}`}
                    label={perm}
                    checked={matrix[role].includes(perm)}
                    disabled={locked}
                    onChange={(e) => toggle(role, perm, e.target.checked)}
                  />
                ))}
              </fieldset>
            </Card>
          );
        })}
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <Button onClick={() => setNote(true)}>Apply (demo)</Button>
        <Button variant="ghost" onClick={() => { setMatrix(defaultMatrix); setNote(false); }}>Reset</Button>
      </div>
      {note && <Alert variant="demo" title="Nothing was saved">Roles were not changed anywhere. Refreshing resets this page.</Alert>}
    </div>
  );
}
