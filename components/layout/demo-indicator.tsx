import { FlaskConical } from "lucide-react";

/** Manila folder tab that hangs from the header while sample data is showing. */
export function DemoIndicator() {
  return (
    <p className="flex items-center gap-1.5 self-start rounded-b-md bg-manila px-3 pt-2 pb-1.5 text-xs font-semibold text-manila-foreground">
      <FlaskConical className="size-3.5" aria-hidden />
      <span>
        Demo mode<span className="hidden font-normal sm:inline">: all data is made up</span>
      </span>
    </p>
  );
}
