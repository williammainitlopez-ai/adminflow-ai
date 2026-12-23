import { Badge } from "@/components/ui/badge";
import type { DocumentSummary } from "@/types";

export function DocumentList({ documents }: { documents: DocumentSummary[] }) {
  return (
    <ul className="divide-y">
      {documents.map((document) => (
        <li
          key={document.id}
          className="flex items-start justify-between gap-3 py-2.5 text-sm first:pt-0 last:pb-0"
        >
          <span>
            <span className="font-medium">{document.title}</span>
            <span className="block text-muted-foreground">From {document.owner}</span>
          </span>
          <Badge variant="secondary">{document.waitingFor}</Badge>
        </li>
      ))}
    </ul>
  );
}
