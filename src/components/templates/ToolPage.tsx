import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { DemoNotice } from "@/components/ui/Demo";

/**
 * Template for interactive tools (fees calculator, eligibility checker, college
 * predictor, career assessment). It supplies the header, the soft section and the
 * demo notice; the tool itself (a client component that owns its own state) goes in
 * `children` and lays itself out with <ToolPanels>.
 */
export function ToolPage({
  title,
  eyebrow = "Tool",
  description,
  demo = true,
  demoText,
  children,
}: {
  title: string;
  eyebrow?: string;
  description: string;
  demo?: boolean;
  demoText?: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <PageHeader title={title} eyebrow={eyebrow} description={description} />
      <Section tone="soft">
        {demo && (
          <div className="mb-8">
            <DemoNotice>
              {demoText ?? "This tool uses simple sample logic to show how it will look. Results are illustrative only and are not advice or a prediction."}
            </DemoNotice>
          </div>
        )}
        {children}
      </Section>
    </>
  );
}

/** Two-column layout used inside tools: inputs on the left, result on the right. */
export function ToolPanels({ form, result }: { form: React.ReactNode; result: React.ReactNode }) {
  return (
    <div className="grid items-start gap-8 lg:grid-cols-2">
      <div className="rounded-3xl bg-white p-6 shadow-card sm:p-8">{form}</div>
      <div className="rounded-3xl bg-white p-6 shadow-card sm:p-8" aria-live="polite">{result}</div>
    </div>
  );
}
