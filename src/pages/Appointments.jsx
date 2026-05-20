import { useState } from "react";
import { Search, Calendar, Clock, User } from "lucide-react";
import { appointments } from "../data/appointments";

const statusConfig = {
  Confirmed: "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200",
  Pending:   "bg-amber-50 text-amber-700 ring-1 ring-amber-200",
  Cancelled: "bg-red-50 text-red-700 ring-1 ring-red-200",
};

const typeConfig = {
  "Follow-up":    "bg-blue-50 text-blue-700",
  "Consultation": "bg-violet-50 text-violet-700",
  "Emergency":    "bg-red-50 text-red-700",
  "Routine Check":"bg-slate-50 text-slate-700",
};

const avatarColors = [
  "from-blue-400 to-blue-600", "from-violet-400 to-violet-600",
  "from-emerald-400 to-emerald-600", "from-amber-400 to-amber-600",
  "from-rose-400 to-rose-600", "from-cyan-400 to-cyan-600",
];

export default function Appointments() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const filtered = appointments.filter(a => {
    const match = a.patient.toLowerCase().includes(search.toLowerCase()) ||
      a.doctor.toLowerCase().includes(search.toLowerCase()) ||
      a.department.toLowerCase().includes(search.toLowerCase());
    const statusMatch = statusFilter === "All" || a.status === statusFilter;
    return match && statusMatch;
  });

  const counts = {
    Confirmed: appointments.filter(a => a.status === "Confirmed").length,
    Pending:   appointments.filter(a => a.status === "Pending").length,
    Cancelled: appointments.filter(a => a.status === "Cancelled").length,
  };

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-xl font-bold text-slate-800 font-display">Appointments</h2>
        <p className="text-sm text-slate-400">{appointments.length} total appointments scheduled</p>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-3 gap-4">
        {Object.entries(counts).map(([status, count]) => (
          <button key={status}
            onClick={() => setStatusFilter(statusFilter === status ? "All" : status)}
            className={`bg-white rounded-xl border p-4 text-left hover:shadow-md transition-all duration-150 ${statusFilter === status ? "ring-2 ring-blue-500 border-blue-200" : "border-slate-100"}`}>
            <p className="text-2xl font-bold text-slate-800 font-display">{count}</p>
            <p className="text-xs text-slate-400 mt-0.5">{status}</p>
          </button>
        ))}
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4 flex flex-col sm:flex-row gap-3">
        <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 flex-1">
          <Search size={15} className="text-slate-400 flex-shrink-0" />
          <input
            type="text"
            placeholder="Search by patient, doctor, or department..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="bg-transparent text-sm text-slate-700 placeholder:text-slate-400 outline-none w-full"
          />
        </div>
        <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}
          className="bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-700 outline-none cursor-pointer">
          {["All", "Confirmed", "Pending", "Cancelled"].map(s => <option key={s}>{s}</option>)}
        </select>
      </div>

      {/* List */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-100">
          <p className="text-sm font-semibold text-slate-600">{filtered.length} appointments</p>
        </div>
        <div className="divide-y divide-slate-50">
          {filtered.map((appt, i) => (
            <div key={appt.id} className="px-5 py-4 hover:bg-slate-50/70 transition-colors">
              <div className="flex items-center gap-4">
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${avatarColors[i % avatarColors.length]} flex items-center justify-center text-white text-xs font-bold flex-shrink-0`}>
                  {appt.avatar}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-sm font-semibold text-slate-800">{appt.patient}</p>
                      <p className="text-xs text-slate-400 mt-0.5">{appt.doctor} • {appt.department}</p>
                    </div>
                    <span className={`text-xs font-medium px-2.5 py-1 rounded-full flex-shrink-0 ${statusConfig[appt.status]}`}>
                      {appt.status}
                    </span>
                  </div>
                  <div className="flex items-center gap-4 mt-2 flex-wrap">
                    <span className="flex items-center gap-1 text-xs text-slate-500">
                      <Calendar size={12} className="text-blue-500" />
                      {appt.date}
                    </span>
                    <span className="flex items-center gap-1 text-xs text-slate-500">
                      <Clock size={12} className="text-blue-500" />
                      {appt.time}
                    </span>
                    <span className={`text-xs font-medium px-2 py-0.5 rounded-lg ${typeConfig[appt.type] || typeConfig["Routine Check"]}`}>
                      {appt.type}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
          {!filtered.length && (
            <div className="py-16 text-center text-slate-400">
              <p className="font-semibold">No appointments found</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
