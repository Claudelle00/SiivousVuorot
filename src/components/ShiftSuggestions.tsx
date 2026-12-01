
import { useState } from "react";
import type { Shift, Employee } from "../types";
import { suggestEmployees } from "../logic/shiftSuggestion";


interface ShiftSuggestionsProps {
  shiftId: number;
  shifts: Shift[];
  employees: Employee[];
  onReassign: (shiftId: number, employeeId: number) => void;
}

export default function ShiftSuggestions({
  shiftId,
  shifts,
  employees,
  onReassign,
}: ShiftSuggestionsProps) {
  const [selectedEmployee, setSelectedEmployee] = useState<number | null>(
    null
  );

  const suggestions = suggestEmployees(shiftId, shifts, employees);

  if (suggestions.length === 0) {
    return (
      <p className="mt-2 text-sm text-slate-500">
        Sopivaa vaihtoehtoista työntekijää ei löytynyt.
      </p>
    );
  }

  return (
    <div className="mt-3 space-y-3">
      <h4 className="font-semibold text-slate-800">
        Ehdotetut työntekijät
      </h4>

        {/* Shows  suggested workers */}
      {suggestions.map((suggestion) => (
        <div
          key={suggestion.employeeId}
          className="rounded-lg border border-blue-200 bg-blue-50 p-3"
        >
          <p className="font-semibold text-blue-900">
            {suggestion.employeeName}
          </p>

          <p className="mt-1 text-sm text-blue-800">
            {suggestion.message}
          </p>

          <button
            type="button"
            onClick={() => setSelectedEmployee(suggestion.employeeId)}
            
            className="mt-2 rounded-lg border border-blue-300 px-3 py-1.5 text-sm text-blue-800 hover:bg-blue-100"
          >
            Valitse tämä työntekijä
          </button>

          {selectedEmployee === suggestion.employeeId && (
            <button
              type="button"
              onClick={() =>{ onReassign(shiftId, suggestion.employeeId)
                 setSelectedEmployee(null);
              }}
             
              
              className="ml-2 mt-2 rounded-lg bg-blue-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-blue-700"
            >
              Vahvista siirto
            </button>
          )}
        </div>
      ))}
    </div>
  );
}
