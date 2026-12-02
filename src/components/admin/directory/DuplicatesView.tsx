"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { CopyCheck } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { DemoBadge } from "@/components/ui/Demo";
import { StatCard } from "@/components/ui/StatCard";
import { directoryColleges } from "@/data/directory/colleges";
import { formatDate, getDirectoryCollegeById } from "@/data/directory/queries";
import { findDuplicates } from "@/lib/duplicates";
import type { DirectoryCollege } from "@/types/directory";

type Decision = "keep-both" | "merge";

function Side({ c }: { c: DirectoryCollege }) {
  return (
    <div className="min-w-0 rounded-2xl bg-navy-50 p-4 text-sm">
      <p className="flex flex-wrap items-center gap-2 font-bold text-navy-900">{c.name} {c.isDemo && <DemoBadge />}</p>
      <dl className="mt-3 space-y-1.5 text-navy-700">
        <div><dt className="inline font-semibold">ID: </dt><dd className="inline">{c.id}</dd></div>
        <div><dt className="inline font-semibold">Location: </dt><dd className="inline">{c.city}, {c.state}</dd></div>
        <div><dt className="inline font-semibold">Type: </dt><dd className="inline">{c.kind}, {c.ownership}</dd></div>
        <div><dt className="inline font-semibold">Courses: </dt><dd className="inline">{c.courses.map((x) => x.name).join(", ") || "None"}</dd></div>
        <div><dt className="inline font-semibold">Updated: </dt><dd className="inline">{formatDate(c.updatedOn)}</dd></div>
      </dl>
      <Link href={`/admin/directory/${c.id}/edit`} className="mt-3 inline-block py-2 text-sm font-semibold text-navy-500 underline">Open record</Link>
    </div>
  );
}

/** Possible duplicate records, found by AISHE code, website, and name plus city. A person decides; nothing merges by itself. */
export function DuplicatesView() {
  const [decisions, setDecisions] = useState<Record<string, Decision>>({});
  const [note, setNote] = useState("");

  const pairs = useMemo(() => findDuplicates(directoryColleges), []);
  const open = pairs.filter((p) => !decisions[`${p.a}|${p.b}`]);

  const decide = (key: string, d: Decision, message: string) => {
    setDecisions((s) => ({ ...s, [key]: d }));
    setNote(`${message} Demo only: no record was changed.`);
  };

  return (
    <div>
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Possible duplicates" value={pairs.length} icon={CopyCheck} hint="pairs found" demo />
        <StatCard label="Still to decide" value={open.length} hint="waiting for a person" demo />
        <StatCard label="Decided" value={pairs.length - open.length} hint="on this page only" demo />
      </div>
      <p className="mt-5 text-sm text-navy-600">Matches use the AISHE code, the website, and the name together with the city. “High” means the same code or name. “Medium” means a very similar name. “Campus check” means the same or similar name with a different address, campus or city: these are probably separate campuses and must not be merged. Always look before you merge.</p>
      <p className="mt-3 text-sm text-navy-500" aria-live="polite">{note}</p>

      {pairs.length === 0 ? (
        <div className="mt-6"><EmptyState title="No duplicates found" description="Every record looks unique." /></div>
      ) : (
        <ul className="mt-4 space-y-5">
          {pairs.map((p) => {
            const a = getDirectoryCollegeById(p.a);
            const b = getDirectoryCollegeById(p.b);
            if (!a || !b) return null;
            const key = `${p.a}|${p.b}`;
            const d = decisions[key];
            return (
              <li key={key}>
                <Card>
                  <div className="flex flex-wrap items-center gap-3">
                    <Badge tone={p.level === "High" ? "red" : p.level === "Medium" ? "orange" : "gray"}>{p.level === "Campus check" ? "Campus check" : `${p.level} match`}</Badge>
                    <p className="text-sm font-semibold text-navy-900">{p.reason}</p>
                    {d && <Badge tone="gray">{d === "merge" ? "Merge planned (demo)" : "Kept both (demo)"}</Badge>}
                  </div>
                  <div className="mt-4 grid gap-4 md:grid-cols-2"><Side c={a} /><Side c={b} /></div>
                  {!d && (
                    <div className="mt-5 flex flex-wrap gap-3">
                      <Button variant="secondary" onClick={() => decide(key, "merge", `Merge planned for ${a.name} and ${b.name}.`)}>Merge into one record</Button>
                      <Button variant="ghost" onClick={() => decide(key, "keep-both", `Kept ${a.name} and ${b.name} as separate colleges.`)}>Not a duplicate, keep both</Button>
                    </div>
                  )}
                </Card>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
