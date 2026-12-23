import { SuggestionList } from "@/components/ai/suggestion-list";
import { DayStrip } from "@/components/calendar/day-strip";
import { SectionCard } from "@/components/dashboard/section-card";
import { WorkloadTable } from "@/components/departments/workload-table";
import { DocumentList } from "@/components/documents/document-list";
import { EmailList } from "@/components/email/email-list";
import { KeyFigures, type KeyFigure } from "@/components/reports/key-figures";
import { TaskList } from "@/components/tasks/task-list";
import { formatHour, pluralize } from "@/lib/format";
import type { DashboardData } from "@/types";

function buildFigures(data: DashboardData): KeyFigure[] {
  const urgent = data.emails.filter((email) => email.priority === "high").length;
  const open = data.departments.reduce((sum, item) => sum + item.openTasks, 0);
  const overdue = data.departments.reduce((sum, item) => sum + item.overdueTasks, 0);
  const next = data.events
    .filter((event) => event.start > data.now)
    .sort((a, b) => a.start - b.start);
  return [
    { label: "Emails to answer", value: data.emails.length, detail: `${urgent} urgent` },
    { label: "Open tasks", value: open, detail: `${overdue} overdue` },
    {
      label: "Meetings left today",
      value: next.length,
      detail: next[0] ? `Next at ${formatHour(next[0].start)}` : "None left",
    },
    {
      label: "Documents waiting",
      value: data.documents.length,
      detail: `Across ${pluralize(new Set(data.documents.map((item) => item.owner)).size, "person", "people")}`,
    },
  ];
}

export function DashboardView({ data }: { data: DashboardData }) {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">{data.dateLabel}</h1>
        <p className="mt-1 text-muted-foreground">{data.workspaceName}</p>
      </div>

      <DayStrip events={data.events} now={data.now} />
      <KeyFigures figures={buildFigures(data)} />

      <div className="grid items-start gap-6 xl:grid-cols-[3fr_2fr]">
        <div className="space-y-6">
          <SectionCard title="Emails to answer" link={{ href: "/email", label: "Open email" }}>
            <EmailList emails={data.emails} />
          </SectionCard>
          <SectionCard title="Tasks due soon" link={{ href: "/tasks", label: "Open tasks" }}>
            <TaskList tasks={data.tasks} />
          </SectionCard>
        </div>
        <div className="space-y-6">
          <SectionCard title="Assistant suggestions">
            <SuggestionList suggestions={data.suggestions} />
          </SectionCard>
          <SectionCard
            title="Workload by department"
            link={{ href: "/departments", label: "Open departments" }}
          >
            <WorkloadTable departments={data.departments} />
          </SectionCard>
          <SectionCard
            title="Documents waiting"
            link={{ href: "/documents", label: "Open documents" }}
          >
            <DocumentList documents={data.documents} />
          </SectionCard>
        </div>
      </div>
    </div>
  );
}
