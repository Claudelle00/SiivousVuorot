
import type { Employee, Shift } from "../types";

export interface ShiftSuggestion {
  employeeId: number;
  employeeName: string;
  message: string;
}

function getShiftTimes(shift: Shift) {
  const start = new Date(`${shift.date}T${shift.startTime}:00`);
  const end = new Date(`${shift.date}T${shift.endTime}:00`);

  // Support shifts that end after midnight.
  if (end <= start) {
    end.setDate(end.getDate() + 1);
  }

  return { start, end };
}

function canTakeShift(
  proposedShift: Shift,
  employeeShifts: Shift[]
): boolean {
  const proposed = getShiftTimes(proposedShift);
  const minimumRestMs = 11 * 60 * 60 * 1000;

  for (const existingShift of employeeShifts) {
    const existing = getShiftTimes(existingShift);

    // Check whether the shifts overlap.
    if (
      proposed.start < existing.end &&
      proposed.end > existing.start
    ) {
      return false;
    }

    // Check rest time before the proposed shift.
    if (
      existing.end <= proposed.start &&
      proposed.start.getTime() - existing.end.getTime() < minimumRestMs
    ) {
      return false;
    }

    // Check rest time after the proposed shift.
    if (
      proposed.end <= existing.start &&
      existing.start.getTime() - proposed.end.getTime() < minimumRestMs
    ) {
      return false;
    }
  }

  return true;
}

export function suggestEmployees(
  shiftId: number,
  shifts: Shift[],
  employees: Employee[]
): ShiftSuggestion[] {
  const shiftToMove = shifts.find((shift) => shift.id === shiftId);

  if (!shiftToMove) {
    return [];
  }
  
  
  return employees
    .filter((employee) => employee.id !== shiftToMove.employeeId) //Removing current worker from list of options for replacement
    .filter((employee) => {
      const employeeShifts = shifts.filter(
        (shift) =>
          shift.employeeId === employee.id &&
          shift.id !== shiftId
      );

      return canTakeShift(shiftToMove, employeeShifts); //Returning all who can take the shift
    })
    .map((employee) => ({
      employeeId: employee.id,
      employeeName: employee.name,
      message:
        "Työvuoro sopii hänen aikatauluunsa ilman päällekkäisyyttä tai alle 11 tunnin vuorokausilepoa.",
    })); //Mapping all who can take shift to list
}
