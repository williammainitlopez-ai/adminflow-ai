export interface KeyFigure {
  label: string;
  value: number;
  detail: string;
}

export function KeyFigures({ figures }: { figures: KeyFigure[] }) {
  return (
    <dl className="grid grid-cols-2 gap-x-6 gap-y-5 border-y py-5 lg:grid-cols-4 lg:gap-0 lg:divide-x">
      {figures.map((figure) => (
        <div key={figure.label} className="flex flex-col lg:px-6 lg:first:pl-0">
          <dt className="text-sm text-muted-foreground">{figure.label}</dt>
          <dd className="mt-1 text-3xl font-semibold tracking-tight">{figure.value}</dd>
          <dd className="mt-1 text-sm text-muted-foreground">{figure.detail}</dd>
        </div>
      ))}
    </dl>
  );
}
