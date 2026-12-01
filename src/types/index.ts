export interface Employee {
  id: number;
  name: string;
  contractHours: number;
  role: string;
  hours: number;
}

export interface Shift {
  id: number;
  employeeId: number;
  date: string;
  startTime: string;
  endTime: string;
  location: string;
}