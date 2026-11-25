import type { Metadata } from "next";
import { ListingPage } from "@/components/templates/ListingPage";
import { DemoNotice } from "@/components/ui/Demo";
import { MockTestRunner } from "@/components/tools/MockTestRunner";

export const metadata: Metadata = {
  title: "Mock Tests",
  description: "A preview of how mock tests will work. Try a short sample quiz.",
  robots: { index: false },
};

export default function MockTestsPage() {
  return (
    <ListingPage eyebrow="Exams" title="Mock Tests" description="Practice tests will live here. For now you can try a short sample quiz to see how it feels.">
      <div className="mb-8">
        <DemoNotice>Real exam practice sets are not available yet. The sample quiz is generic and your answers are not saved.</DemoNotice>
      </div>
      <MockTestRunner />
    </ListingPage>
  );
}
