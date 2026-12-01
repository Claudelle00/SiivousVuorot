
import type { Shift, Employee } from "../types";
import { Clock, MapPin, Trash2 } from "lucide-react";

interface Props {
  shifts: Shift[];
  employees: Employee[];
  onDelete: (id: number) => void;
}

const days = [
  { date: "2026-11-30", name: "Ma", number: "30" },
  { date: "2026-12-01", name: "Ti", number: "01" },
  { date: "2026-12-02", name: "Ke", number: "02" },
  { date: "2026-12-03", name: "To", number: "03" },
  { date: "2026-12-04", name: "Pe", number: "04" },
];

export default function ShiftCalendar({
  shifts,
  employees,
  onDelete,
}: Props) {
  return (
    <section className="bg-white rounded-2xl border border-gray-100 p-6">

      <div className="mb-6">
        <h2 className="text-xl font-bold">Työvuorokalenteri</h2>
        <p className="text-sm text-gray-400 mt-1">
          Viikko 49 · 30.11.–4.12.2026
        </p>
      </div>

      <div className="grid grid-cols-5 gap-3">

        {days.map((day) => {
          const dayShifts = shifts.filter(
            (shift) => shift.date === day.date
          );

          return (
            <div key={day.date} className="min-w-0">

              <div className="text-center border-b pb-3 mb-3">
                <p className="text-xs text-gray-400">{day.name}</p>
                <p className="font-bold text-lg">{day.number}</p>
              </div>

              <div className="space-y-3">

                {dayShifts.map((shift) => {
                  const employee = employees.find(
                    (item) => item.id === shift.employeeId
                  );

                  return (
                    <div
                      key={shift.id}
                      className="bg-emerald-50 border border-emerald-100 rounded-xl p-3"
                    >
                      <p className="font-semibold text-xs text-emerald-900">
                        {employee?.name ?? "Tuntematon"}
                      </p>

                      <div className="flex items-center gap-1 mt-2 text-xs text-emerald-700">
                        <Clock size={12} />
                        {shift.startTime}–{shift.endTime}
                      </div>

                      <div className="flex items-center gap-1 mt-1 text-xs text-gray-500">
                        <MapPin size={12} />
                        <span className="truncate">{shift.location}</span>
                      </div>

                      <button
                        onClick={() => onDelete(shift.id)}
                        className="mt-3 text-red-500 hover:text-red-700 text-xs flex items-center gap-1"
                      >
                        <Trash2 size={13} />
                        Poista
                      </button>
                    </div>
                  );
                })}

                {dayShifts.length === 0 && (
                  <div className="border border-dashed border-gray-200 rounded-xl p-4 text-center text-xs text-gray-400">
                    Ei vuoroja
                  </div>
                )}

              </div>
            </div>
          );
        })}

      </div>
    </section>
  );
}
