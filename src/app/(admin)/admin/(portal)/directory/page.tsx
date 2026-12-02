import type { Metadata } from "next";
import { Building2, CopyCheck, FileWarning, GraduationCap, ShieldCheck, ShieldQuestion } from "lucide-react";
import { PortalPageHeader } from "@/components/layout/PortalPageHeader";
import { DirectoryAdminTable } from "@/components/admin/directory/DirectoryAdminTable";
import { StatCard } from "@/components/ui/StatCard";
import { DemoNotice } from "@/components/ui/Demo";
import { directoryColleges } from "@/data/directory/colleges";
import { isPrivate, isUniversity, missingFields } from "@/data/directory/queries";
import { findDuplicates } from "@/lib/duplicates";

export const metadata: Metadata = { title: "All Colleges (Directory)" };

export default function AdminDirectoryPage() {
  const all = directoryColleges;
  const verified = all.filter((c) => c.verification.status === "VERIFIED").length;
  return (
    <>
      <PortalPageHeader title="College Directory" description="Every institution in the All India directory: add, edit, verify and publish or hide." />
      <div className="mb-6"><DemoNotice>These records are fictional samples. Real records arrive only through a sourced import or manual entry.</DemoNotice></div>
      <div className="mb-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <StatCard label="Records" value={all.length} icon={Building2} hint={`${all.filter(isPrivate).length} private`} demo />
        <StatCard label="Universities" value={all.filter(isUniversity).length} icon={GraduationCap} hint="including deemed" demo />
        <StatCard label="Verified" value={verified} icon={ShieldCheck} hint="checked against a source" demo />
        <StatCard label="Not verified" value={all.length - verified} icon={ShieldQuestion} hint="unverified, in review or outdated" demo />
        <StatCard label="Records with gaps" value={all.filter((c) => missingFields(c).length > 0).length} icon={FileWarning} demo />
        <StatCard label="Possible duplicates" value={findDuplicates(all).length} icon={CopyCheck} hint="pairs to review" demo />
      </div>
      <DirectoryAdminTable scope="all" />
    </>
  );
}
