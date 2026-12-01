
import {
  LayoutDashboard,
  CalendarDays,
  Users,
  AlertTriangle,
  Settings,
} from "lucide-react";

import { useState, useEffect } from "react";
import ShiftCalendar from "./components/ShiftCalendar";
import type { Shift } from "./types";
import AddShiftForm from "./components/AddShiftForm";
import { validateShifts } from "./logic/shiftValidation";
import WarningsPanel from "./components/WarningsPanel";
import { calculateWorkHours } from "./logic/workHours";
import WorkHoursPanel from "./components/WorkHoursPanel";


//sample workers
const employees = [
  { id: 1, name: "Anna Virtanen", role: "Siivooja", hours: 37.5, contractHours: 37.5 },
  { id: 2, name: "Mikko Laine", role: "Siivooja", hours: 26, contractHours: 30 },
  { id: 3, name: "Sara Niemi", role: "Tiimivastaava", hours: 24, contractHours: 20 },
  { id: 4, name: "Joni Koski", role: "Siivooja", hours: 12, contractHours: 15 },
];



function App() {

  const [isAddShiftOpen, setIsAddShiftOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [shifts, setShifts] = useState<Shift[]>(() => {
  const savedShifts = localStorage.getItem("siivousvuoro-shifts");

  if (savedShifts) {
    return JSON.parse(savedShifts) as Shift[];
  }

  return [
    {
      id: 1,
      employeeId: 1,
      date: "2026-11-30",
      startTime: "08:00",
      endTime: "16:00",
      location: "Toimisto Helsinki",
    },
    {
      id: 2,
      employeeId: 2,
      date: "2026-11-30",
      startTime: "09:00",
      endTime: "17:00",
      location: "Kauppakeskus",
    },
  ];
});

const workHours = calculateWorkHours(shifts, employees);

//Adding of shift
function handleAddShift(newShift: Shift) {
  setShifts((currentShifts) => [...currentShifts, newShift]);
}

const warnings = validateShifts(shifts, employees);

//data into string
useEffect(() => {
  localStorage.setItem(
    "siivousvuoro-shifts",
    JSON.stringify(shifts)
  );
}, [shifts]);

//Shift delete
const deleteShift = (id: number) => {
  setShifts((previous) =>
    previous.filter((shift) => shift.id !== id)
  );
};

//Handling reassignment of shift
function handleReassign(shiftId: number, employeeId: number) {
  setShifts((currentShifts) =>
    currentShifts.map((shift) =>
      shift.id === shiftId
        ? { ...shift, employeeId }
        : shift
    )
  );
}
{/* Log in*/}
  function handleLogin(e: React.FormEvent) {
    e.preventDefault();

    if (username === "admin" && password === "siivous123") {
      setIsLoggedIn(true);
    } else {
      alert("Väärä käyttäjätunnus tai salasana.");
    }
  }

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f8faf9] p-5">
        <form
          onSubmit={handleLogin}
          className="w-full max-w-md rounded-2xl bg-white p-8 shadow-sm border border-gray-100"
        >
          <div className="mb-6 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-emerald-600 text-2xl font-bold text-white">
              S
            </div>

            <h1 className="text-2xl font-bold text-gray-900">
              SiivousVuoro
            </h1>

            <p className="mt-2 text-sm text-gray-500">
              Kirjaudu sisään työnjohdon järjestelmään
            </p>
          </div>

          <div className="space-y-4">
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">
                Käyttäjätunnus
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-emerald-500"
                placeholder="Käyttäjätunnus"
                required
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">
                Salasana
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-emerald-500"
                placeholder="Salasana"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-xl bg-emerald-600 px-4 py-3 font-semibold text-white transition hover:bg-emerald-700"
            >
              Kirjaudu sisään
            </button>
          </div>

          <p className="mt-6 text-center text-xs text-blue-400">
            Demo-tunnus: admin · Salasana: siivous123
          </p>
        </form>
      </div>
    );
  }

  {/* Main Site */}

  return (
    <div className="min-h-screen flex bg-[#f8faf9]">

      {/* Sidebar */}
      <aside className="hidden md:flex w-64 bg-white border-r border-gray-100 flex-col p-6">
        <div className="flex items-center gap-3 mb-12">
          <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-bold text-xl">
            S
          </div>
          <div>
            <h1 className="font-bold text-lg">SiivousVuoro</h1>
            <p className="text-xs text-gray-400">Työnjohdon järjestelmä</p>
          </div>
        </div>

        <p className="text-xs uppercase tracking-wider text-gray-400 mb-3">
          Työtila
        </p>

        <nav className="space-y-2">
          <NavItem icon={<LayoutDashboard size={19} />} label="Dashboard" active />
          <NavItem icon={<CalendarDays size={19} />} label="Työvuorot" />
          <NavItem icon={<Users size={19} />} label="Työntekijät" />
          <NavItem icon={<AlertTriangle size={19} />} label="Poikkeamat" />
        </nav>

        <div className="mt-auto">
          <NavItem icon={<Settings size={19} />} label="Asetukset" />
          <div className="mt-6 p-4 bg-emerald-50 rounded-xl">
            <p className="text-sm font-semibold text-emerald-800">
              Demo-ympäristö
            </p>
            <p className="text-xs text-emerald-700 mt-1">
              Käytössä kuvitteelliset tiedot.
            </p>
          </div>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 min-w-0 p-5 md:p-9">


        <header className="flex justify-between items-center mb-9">
          <div>
           
            <h2 className="text-2xl md:text-3xl font-bold mt-1">
              Työnjohdon dashboard
            </h2>
            <p className="text-gray-500 mt-2 text-sm">
              Tässä on yrityksesi työvuorotilanne.
            </p>
          </div>

          <div className="flex flex-col items-end gap-15">
            <button
              onClick={() => setIsLoggedIn(false)}
              className="rounded-xl border border-green-200 px-4 py-3 text-sm font-semibold text-gray-600 hover:bg-gray-50"
            >
              Kirjaudu ulos
            </button>

            <button
              onClick={() => setIsAddShiftOpen(true)}
              className="bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl px-5 py-3 text-sm font-semibold transition"
            >
              + Lisää työvuoro
            </button>
          </div>

        </header>

        {isAddShiftOpen && (
          <AddShiftForm
            employees={employees}
            onAdd={handleAddShift}
            onClose={() => setIsAddShiftOpen(false)}
          />
        )}
        
        {/*Shift Check*/}
        <div className="mb-6 rounded-xl border border-slate-200 bg-white p-5">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-900">
              Työvuorojen tarkistukset
            </h2>

            <span className="rounded-full bg-amber-100 px-3 py-1 text-sm font-medium text-amber-800">
              {warnings.length} huomautusta
            </span>
          </div>

          {warnings.length === 0 ? (
            <div className="flex items-center gap-2 text-green-700">
              <span>✓</span>
              <p>Työvuoroissa ei havaittu lepoaikaongelmia.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {warnings.map((warning) => (
                <div
                  key={warning.id}
                  className="rounded-lg border border-amber-200 bg-amber-50 p-3"
                >
                  <p className="font-semibold text-amber-900">
                    {warning.employeeName}
                  </p>
                  <p className="text-sm text-amber-800">
                    {warning.message}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

         {/*Calendar*/}
        <ShiftCalendar
          shifts={shifts}
          employees={employees}
          onDelete={deleteShift}
        />

        <WarningsPanel 
          warnings={warnings}
          shifts={shifts}
          employees={employees}
          onReassign={handleReassign}
        />

        <WorkHoursPanel employees={workHours} />

        <footer className="mt-8 text-xs text-gray-400 text-center">
          SiivousVuoro · Demoympäristö · Kuvitteelliset tiedot
        </footer>
      </main>
    </div>
  );
}

function NavItem({
  icon,
  label,
  active = false,
}: {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
}) {
  return (
    <button
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition ${
        active
          ? "bg-emerald-50 text-emerald-700"
          : "text-gray-500 hover:bg-gray-50"
      }`}
    >
      {icon}
      {label}
    </button>
  );
}



export default App;
