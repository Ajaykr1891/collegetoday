import type { Metadata } from "next";
import { ToolPage } from "@/components/templates/ToolPage";
import { EligibilityChecker } from "@/components/tools/EligibilityChecker";

export const metadata: Metadata = {
  title: "Eligibility Checker",
  description: "See which courses are commonly open to you based on your level and background.",
};

export default function EligibilityCheckerPage() {
  return (
    <ToolPage
      title="Eligibility Checker"
      description="See which course pathways are commonly open to your background."
      demoText="This checker shows general pathways only. It does not know each college's rules, so treat the result as a starting point and confirm eligibility officially."
    >
      <EligibilityChecker />
    </ToolPage>
  );
}
