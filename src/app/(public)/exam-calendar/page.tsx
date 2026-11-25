import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { DemoNotice } from "@/components/ui/Demo";
import { MonthCalendar, type CalendarEvent } from "@/components/ui/MonthCalendar";

export const metadata: Metadata = {
  title: "Exam Calendar",
  description: "How the College Today exam calendar will look. Sample entries only; always use official notices for real dates.",
  robots: { index: false },
};

// DEMO entries only. Generic names and placement-test dates that are NOT official.
const demoEvents: CalendarEvent[] = [
  { date: "2027-01-08", title: "Sample UG entrance exam (demo)", tone: "navy" },
  { date: "2027-01-15", title: "Sample application deadline (demo)", tone: "orange" },
  { date: "2027-01-22", title: "Sample PG entrance exam (demo)", tone: "navy" },
  { date: "2027-01-27", title: "Sample counselling round (demo)", tone: "blue" },
  { date: "2027-02-05", title: "Sample result date (demo)", tone: "orange" },
];

export default function ExamCalendarPage() {
  return (
    <>
      <PageHeader eyebrow="Exams" title="Exam Calendar" description="A month view for exam dates, application deadlines and counselling rounds." />
      <Section tone="soft">
        <div className="mb-8">
          <DemoNotice>
            Every entry below is a DEMO placeholder with made-up dates. Real exam and admission dates must be taken from the official notice of each exam or institution.
          </DemoNotice>
        </div>
        <MonthCalendar label="Demo exam calendar" events={demoEvents} initialYear={2027} initialMonth={0} />
      </Section>
    </>
  );
}
