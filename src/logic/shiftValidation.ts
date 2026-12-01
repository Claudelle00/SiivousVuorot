
import type { Shift, Employee } from "../types";

export interface ShiftWarning {
  id: string;
  employeeName: string;
  message: string;
  type: "rest" | "overlap" | "weekly";
  shiftId: number;
}

const DAILY_REST_HOURS = 11;


function getShiftTimes(shift: Shift) {
  const start = new Date(`${shift.date}T${shift.startTime}:00`);
  const end = new Date(`${shift.date}T${shift.endTime}:00`);

  if (end <= start) {
    end.setDate(end.getDate() + 1);
  }

  return { start, end };
}

export function validateShifts(
  shifts: Shift[],
  employees: Employee[]
): ShiftWarning[] {
  const warnings: ShiftWarning[] = [];

  for (const employee of employees) {
    const employeeShifts = shifts
      .filter((shift) => shift.employeeId === employee.id)
      .sort(
        (a, b) =>
          getShiftTimes(a).start.getTime() -
          getShiftTimes(b).start.getTime()
      );

    // Check daily rest and overlapping shifts
    for (let i = 0; i < employeeShifts.length - 1; i++) {
      const currentShift = employeeShifts[i];
      const nextShift = employeeShifts[i + 1];

      const current = getShiftTimes(currentShift);
      const next = getShiftTimes(nextShift);

      const restHours =
        (next.start.getTime() - current.end.getTime()) /
        (1000 * 60 * 60);

      if (restHours < 0) {
        warnings.push({
          id: `overlap-${currentShift.id}-${nextShift.id}`,
          employeeName: employee.name,
          message: "Työvuorot menevät päällekkäin.",
          type: "overlap",
          shiftId: nextShift.id,
        });
      } else if (restHours < DAILY_REST_HOURS) {
        warnings.push({
          id: `rest-${currentShift.id}-${nextShift.id}`,
          employeeName: employee.name,
          message: `Vuorokausilepo on vain ${restHours.toFixed(1)} tuntia. Tavoite on 11 tuntia.`,
          type: "rest",
          shiftId: nextShift.id,
        });
      }
    
    }

  
}
return warnings;
}


