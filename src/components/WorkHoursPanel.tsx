
import type { EmployeeWorkHours } from "../logic/workHours";

interface WorkHoursPanelProps {
  employees: EmployeeWorkHours[];
}

export default function WorkHoursPanel({
  employees,
}: WorkHoursPanelProps) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="mb-1 text-xl font-bold text-slate-900">
        Sopimustunnit
      </h2>

      <p className="mb-5 text-sm text-slate-500">
        Työntekijöiden suunnitellut työtunnit
      </p>

      <div className="space-y-5">
        {employees.map((employee) => {
          const percentage =
            employee.contractHours > 0
              ? (employee.workedHours / employee.contractHours) * 100
              : 0;

          return (
            <div key={employee.employeeId}>
              <div className="mb-2 flex justify-between gap-3">
                <span className="font-medium text-slate-800">
                  {employee.employeeName}
                </span>

                <span className="text-sm text-slate-600">
                  {employee.workedHours.toFixed(1)} /{" "}
                  {employee.contractHours} h
                </span>
              </div>

              <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                <div
                  className={`h-full rounded-full ${
                    employee.exceedsContract
                      ? "bg-red-500"
                      : "bg-blue-600"
                  }`}
                  style={{
                    width: `${Math.min(percentage, 100)}%`,
                  }}
                />
              </div>

              {employee.exceedsContract && (
                <p className="mt-1 text-sm text-red-600">
                  Sopimustunnit ylittyvät{" "}
                  {employee.difference.toFixed(1)} tunnilla.
                </p>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
