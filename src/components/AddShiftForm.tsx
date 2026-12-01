
import { useState } from "react";
import type { Employee, Shift } from "../types";

interface AddShiftFormProps {
  employees: Employee[];
  onAdd: (shift: Shift) => void;
  onClose: () => void;
}

export default function AddShiftForm({
  employees,
  onAdd,
  onClose,
}: AddShiftFormProps) {
  const [employeeId, setEmployeeId] = useState(
    employees[0]?.id ?? 0
  );
  const [date, setDate] = useState("2026-12-01");
  const [startTime, setStartTime] = useState("08:00");
  const [endTime, setEndTime] = useState("16:00");
  const [location, setLocation] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!employeeId || !date || !startTime || !endTime || !location.trim()) {
      alert("Täytä kaikki kentät.");
      return;
    }

    if (startTime === endTime) {
      alert("Työvuoron alku- ja loppuaika eivät voi olla samat.");
      return;
    }

    const newShift: Shift = {
      id: Date.now(),
      employeeId,
      date,
      startTime,
      endTime,
      location: location.trim(),
    };

    onAdd(newShift);
    onClose();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-lg space-y-5 rounded-2xl bg-white p-6 shadow-xl"
      >
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-slate-900">
            Lisää työvuoro
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="text-slate-500 hover:text-slate-900"
          >
            ✕
          </button>
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">
            Työntekijä
          </label>
          <select
            value={employeeId}
            onChange={(e) => setEmployeeId(Number(e.target.value))}
            className="w-full rounded-lg border border-slate-300 p-3"
          >
            {employees.map((employee) => (
              <option key={employee.id} value={employee.id}>
                {employee.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">
            Päivämäärä
          </label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full rounded-lg border border-slate-300 p-3"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">
              Alkaa
            </label>
            <input
              type="time"
              value={startTime}
              onChange={(e) => setStartTime(e.target.value)}
              className="w-full rounded-lg border border-slate-300 p-3"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">
              Päättyy
            </label>
            <input
              type="time"
              value={endTime}
              onChange={(e) => setEndTime(e.target.value)}
              className="w-full rounded-lg border border-slate-300 p-3"
            />
          </div>
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">
            Työkohde
          </label>
          <input
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="Esim. Toimisto Helsinki"
            className="w-full rounded-lg border border-slate-300 p-3"
          />
        </div>

        <div className="flex justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-slate-300 px-4 py-2"
          >
            Peruuta
          </button>
          <button
            type="submit"
            className="rounded-lg bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700"
          >
            Tallenna työvuoro
          </button>
        </div>
      </form>
    </div>
  );
}
