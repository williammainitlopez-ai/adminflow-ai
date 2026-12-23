import { CircleAlert, CircleDashed } from "lucide-react";

import type { TaskSummary } from "@/types";

export function TaskList({ tasks }: { tasks: TaskSummary[] }) {
  return (
    <ul className="divide-y">
      {tasks.map((task) => (
        <li key={task.id} className="flex items-start gap-3 py-2.5 text-sm first:pt-0 last:pb-0">
          {task.overdue ? (
            <CircleAlert className="mt-0.5 size-4 shrink-0 text-destructive" aria-hidden />
          ) : (
            <CircleDashed className="mt-0.5 size-4 shrink-0 text-muted-foreground" aria-hidden />
          )}
          <span className="flex-1">
            <span className="font-medium">{task.title}</span>
            <span className="block text-muted-foreground">{task.department}</span>
          </span>
          {task.overdue ? (
            <span className="shrink-0 font-medium text-destructive">
              Overdue<span className="sr-only">, was due</span>
              <span className="block text-right text-xs font-normal">{task.dueLabel}</span>
            </span>
          ) : (
            <span className="shrink-0 text-muted-foreground">{task.dueLabel}</span>
          )}
        </li>
      ))}
    </ul>
  );
}
