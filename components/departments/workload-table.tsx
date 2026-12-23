import type { DepartmentWorkload } from "@/types";

/** Open tasks per department. A real table, so every value can be read as text. */
export function WorkloadTable({ departments }: { departments: DepartmentWorkload[] }) {
  const largest = Math.max(1, ...departments.map((department) => department.openTasks));
  return (
    <table className="w-full text-sm">
      <thead>
        <tr className="text-xs text-muted-foreground">
          <th scope="col" className="pb-2 text-left font-normal">
            Department
          </th>
          <th scope="col" className="w-1/2 pb-2 text-left font-normal">
            Open tasks
          </th>
          <th scope="col" className="pb-2 text-right font-normal">
            Overdue
          </th>
        </tr>
      </thead>
      <tbody>
        {departments.map((department) => (
          <tr key={department.id}>
            <th scope="row" className="py-1.5 pr-3 text-left font-medium">
              {department.name}
            </th>
            <td className="py-1.5">
              <span className="flex items-center gap-2">
                <span
                  aria-hidden
                  className="h-4 rounded-r-sm bg-chart-1"
                  style={{ width: `${(department.openTasks / largest) * 82}%` }}
                />
                <span className="tabular-nums">{department.openTasks}</span>
              </span>
            </td>
            <td className="py-1.5 text-right tabular-nums">{department.overdueTasks}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
