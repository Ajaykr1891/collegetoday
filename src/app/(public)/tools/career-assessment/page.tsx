import type { Metadata } from "next";
import { ToolPage } from "@/components/templates/ToolPage";
import { CareerAssessment } from "@/components/tools/CareerAssessment";

export const metadata: Metadata = {
  title: "Career Assessment",
  description: "A short interest quiz that suggests course areas to explore with a counsellor.",
};

export default function CareerAssessmentPage() {
  return (
    <ToolPage
      title="Career Assessment"
      description="Six quick questions to find course areas worth exploring."
      demoText="This is a short demo quiz, not a professional psychometric test. Your answers stay in your browser and are not saved or sent anywhere."
    >
      <CareerAssessment />
    </ToolPage>
  );
}
