/** Shapes the interface works with. Sample data and live data both use them. */

export type Priority = "low" | "normal" | "high";

export interface EmailSummary {
  id: string;
  sender: string;
  subject: string;
  preview: string;
  receivedAt: string;
  priority: Priority;
}

export interface CalendarEvent {
  id: string;
  title: string;
  /** Hours on a 24-hour clock. 13.5 means 1:30 PM. */
  start: number;
  end: number;
  location: string;
}

export interface TaskSummary {
  id: string;
  title: string;
  department: string;
  dueLabel: string;
  overdue: boolean;
}

export interface DepartmentWorkload {
  id: string;
  name: string;
  openTasks: number;
  overdueTasks: number;
}

export interface DocumentSummary {
  id: string;
  title: string;
  owner: string;
  waitingFor: string;
}

export interface AssistantSuggestion {
  id: string;
  title: string;
  reason: string;
}

export interface DashboardData {
  workspaceName: string;
  dateLabel: string;
  /** The current time in hours, on the same clock as CalendarEvent. */
  now: number;
  emails: EmailSummary[];
  events: CalendarEvent[];
  tasks: TaskSummary[];
  departments: DepartmentWorkload[];
  documents: DocumentSummary[];
  suggestions: AssistantSuggestion[];
}
