"use client";

import { BookmarkX } from "lucide-react";
import { useStudentDemo } from "./StudentDemoProvider";
import { CollegeCard } from "@/components/ui/CollegeCard";
import { EmptyState } from "@/components/ui/EmptyState";
import { Button } from "@/components/ui/Button";
import { getCollegeBySlug } from "@/data/college-queries";

export function SavedColleges() {
  const { saved, toggleSaved, preferred, setPreferred } = useStudentDemo();
  const items = saved.map((s) => getCollegeBySlug(s)).filter((c): c is NonNullable<typeof c> => Boolean(c));

  if (items.length === 0) {
    return <EmptyState icon={BookmarkX} title="No saved colleges" description="Colleges you save will appear here so you can compare them later." action={<Button href="/colleges">Explore colleges</Button>} />;
  }

  return (
    <div>
      <h2 className="sr-only">Saved colleges</h2>
      <p className="mb-5 text-sm text-navy-600" aria-live="polite">{items.length} saved (demo list, resets on refresh)</p>
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {items.map((c) => {
          const isPreferred = preferred.includes(c.slug);
          return (
            <div key={c.slug} className="flex flex-col gap-3">
              <div className="flex-1"><CollegeCard college={c} /></div>
              <div className="flex gap-2">
                <Button variant="ghost" className="flex-1" onClick={() => toggleSaved(c.slug)}>Remove</Button>
                <Button variant="secondary" className="flex-1" disabled={isPreferred || preferred.length >= 5} onClick={() => setPreferred([...preferred, c.slug])}>
                  {isPreferred ? "In preferred" : "Add to preferred"}
                </Button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
