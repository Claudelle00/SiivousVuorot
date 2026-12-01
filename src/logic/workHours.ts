
import type { Shift, Employee } from "../types";

export interface EmployeeWorkHours {
  employeeId: number;
  employeeName: string;
  workedHours: number;
  contractHours: number;
  difference: number;
  exceedsContract: boolean;
}

export function calculateWorkHours(
  shifts: Shift[],
  employees: Employee[]
): EmployeeWorkHours[] {
  return employees.map((employee) => {
    const employeeShifts = shifts.filter(
      (shift) => shift.employeeId === employee.id
    );

    const workedHours = employeeShifts.reduce((total, shift) => {
      const [startHour, startMinute] = shift.startTime
        .split(":")
        .map(Number);

      const [endHour, endMinute] = shift.endTime
        .split(":")
        .map(Number);

      let duration =
        (endHour * 60 + endMinute) -
        (startHour * 60 + startMinute);

      if (duration <= 0) {
        duration += 24 * 60;
      }

      return total + duration / 60;
    }, 0);

    const difference = workedHours - employee.contractHours;

    return {
      employeeId: employee.id,
      employeeName: employee.name,
      workedHours,
      contractHours: employee.contractHours,
      difference,
      exceedsContract: difference > 0,
    };
  });
}
