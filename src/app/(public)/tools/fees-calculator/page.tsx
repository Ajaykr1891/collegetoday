import type { Metadata } from "next";
import { ToolPage } from "@/components/templates/ToolPage";
import { FeesCalculator } from "@/components/tools/FeesCalculator";

export const metadata: Metadata = {
  title: "Fees Calculator",
  description: "Add up tuition, hostel and other costs to estimate the total cost of a course.",
};

export default function FeesCalculatorPage() {
  return (
    <ToolPage
      title="Fees Calculator"
      description="Add up the full cost of a course, not just the first-year fee."
      demo={false}
    >
      <FeesCalculator />
    </ToolPage>
  );
}
