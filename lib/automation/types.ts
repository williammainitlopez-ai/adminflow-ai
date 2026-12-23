export type AutomationTrigger = "email.received" | "task.overdue" | "document.waiting";

export type AutomationAction = "create_task" | "draft_reply" | "notify";

/** "When this happens, do that." Rules are defined here; nothing runs them yet. */
export interface AutomationRule {
  id: string;
  name: string;
  trigger: AutomationTrigger;
  action: AutomationAction;
  enabled: boolean;
  /** When true, a person must approve each run. New rules should start with true. */
  requiresApproval: boolean;
}
