import type { Metadata } from "next";
import { ToolPage } from "@/components/templates/ToolPage";
import { CollegePredictor } from "@/components/tools/CollegePredictor";

export const metadata: Metadata = {
  title: "College Predictor",
  description: "Preview of the college predictor tool. Predictions are not available yet.",
  robots: { index: false },
};

export default function CollegePredictorPage() {
  return (
    <ToolPage
      title="College Predictor"
      description="A preview of how rank-based college suggestions will look."
      demoText="UI preview only. No predictions are made because we do not hold official cutoff data. Nothing you type is saved or sent."
    >
      <CollegePredictor />
    </ToolPage>
  );
}
