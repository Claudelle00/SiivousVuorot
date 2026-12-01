import type { ShiftWarning } from "../logic/shiftValidation";
import type { Shift, Employee } from "../types";
import ShiftSuggestions from "./ShiftSuggestions";

interface WarningsPanelProps {
  warnings: ShiftWarning[];
  shifts: Shift[];
  employees: Employee[];
  onReassign: (shiftId: number, employeeId: number) => void;
}

export default function WarningsPanel({
  warnings,
  shifts,
  employees,
  onReassign,
}: WarningsPanelProps) {
  const getWarningStyle = (type: ShiftWarning["type"]) => {
    switch (type) {
      case "overlap":
        return {
          label: "Päällekkäisyys",
          style: "bg-red-100 text-red-800",
          icon: "⚠",
        };

      case "rest":
        return {
          label: "Lepoaikavaroitus",
          style: "bg-amber-100 text-amber-800",
          icon: "◷",
        };

      case "weekly":
        return {
          label: "Viikkolepo",
          style: "bg-purple-100 text-purple-800",
          icon: "◉",
        };
    }
  };

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-900">
            Poikkeamien hallinta
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Työvuorosuunnittelun automaattiset tarkistukset
          </p>
        </div>

        <span className="rounded-full bg-slate-100 px-3 py-1 text-sm font-semibold text-slate-700">
          {warnings.length} havaintoa
        </span>
      </div>

      {warnings.length === 0 ? (
        <div className="rounded-xl bg-green-50 p-6 text-center">
          <div className="mb-2 text-3xl">✓</div>
          <h3 className="font-semibold text-green-800">
            Ei havaittuja poikkeamia
          </h3>
          <p className="mt-1 text-sm text-green-700">
            Tarkistetuissa työvuoroissa ei havaittu ongelmia.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {warnings.map((warning) => {
            const style = getWarningStyle(warning.type);

            return (
              <div
                key={warning.id}
                className="flex flex-col gap-3 rounded-xl border border-slate-200 p-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <div className="mb-2 flex flex-wrap items-center gap-2">
                    <span className="font-semibold text-slate-900">
                      {warning.employeeName}
                    </span>

                    <span
                      className={`rounded-full px-2 py-1 text-xs font-medium ${style.style}`}
                    >
                      {style.label}
                    </span>
                  </div>

                  <p className="text-sm text-slate-600">
                    {warning.message}
                  </p>
                  <ShiftSuggestions
                    shiftId={warning.shiftId}
                    shifts={shifts}
                    employees={employees}
                    onReassign={onReassign}
                  />
                </div>

                <span className="text-2xl text-slate-400">
                  {style.icon}
                </span>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
