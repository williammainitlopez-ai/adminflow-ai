import { Badge } from "@/components/ui/badge";
import type { EmailSummary } from "@/types";

export function EmailList({ emails }: { emails: EmailSummary[] }) {
  return (
    <ul className="divide-y">
      {emails.map((email) => (
        <li key={email.id} className="py-3 first:pt-0 last:pb-0">
          <div className="flex items-baseline justify-between gap-3 text-sm">
            <span className="flex items-center gap-2 text-muted-foreground">
              {email.sender}
              {email.priority === "high" && <Badge variant="destructive">Urgent</Badge>}
            </span>
            <time className="shrink-0 text-xs text-muted-foreground tabular-nums">
              {email.receivedAt}
            </time>
          </div>
          <p className="mt-0.5 text-sm font-medium">{email.subject}</p>
          <p className="mt-0.5 text-sm text-muted-foreground">{email.preview}</p>
        </li>
      ))}
    </ul>
  );
}
