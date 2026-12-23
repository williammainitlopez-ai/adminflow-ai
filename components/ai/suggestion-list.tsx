import type { AssistantSuggestion } from "@/types";

export function SuggestionList({ suggestions }: { suggestions: AssistantSuggestion[] }) {
  return (
    <ul className="space-y-4">
      {suggestions.map((suggestion) => (
        <li key={suggestion.id} className="text-sm">
          <p className="font-medium">{suggestion.title}</p>
          <p className="mt-0.5 text-muted-foreground">{suggestion.reason}</p>
        </li>
      ))}
    </ul>
  );
}
