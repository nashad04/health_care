import { useState } from "react";
import { Search, FileText, Activity } from "lucide-react";
import { medicalRecords } from "../data/appointments";

const statusConfig = {
  Reviewed: "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200",
  Pending:  "bg-amber-50 text-amber-700 ring-1 ring-amber-200",
  Urgent:   "bg-red-50 text-red-700 ring-1 ring-red-200",
};

const typeIcons = {
  "Blood Test": "🩸", "X-Ray": "🔬", "ECG": "💓",
  "MRI": "🧠", "Ultrasound": "📡", "CT Scan": "🖥️",
};

const avatarColors = [
  "from-blue-400 to-blue-600", "from-violet-400 to-violet-600",
  "from-emerald-400 to-emerald-600", "from-amber-400 to-amber-600",
  "from-rose-400 to-rose-600", "from-cyan-400 to-cyan-600",
];

export default function MedicalRecords() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const filtered = medicalRecords.filter(r => {
    const match = r.patient.toLowerCase().includes(search.toLowerCase()) ||
      r.type.toLowerCase().includes(search.toLowerCase());
    const fMatch = filter === "All" || r.status === filter;
    return match && fMatch;
  });

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-xl font-bold text-slate-800 font-display">Medical Records</h2>
        <p className="text-sm text-slate-400">{medicalRecords.length} total records on file</p>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4 flex flex-col sm:flex-row gap-3">
        <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 flex-1">
          <Search size={15} className="text-slate-400 flex-shrink-0" />
          <input
            type="text"
            placeholder="Search by patient or record type..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="bg-transparent text-sm text-slate-700 placeholder:text-slate-400 outline-none w-full"
          />
        </div>
        <select value={filter} onChange={e => setFilter(e.target.value)}
          className="bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-700 outline-none cursor-pointer">
          {["All", "Reviewed", "Pending", "Urgent"].map(s => <option key={s}>{s}</option>)}
        </select>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((rec, i) => (
          <div key={rec.id} className="bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all duration-200 overflow-hidden">
            <div className="p-5">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${avatarColors[i % avatarColors.length]} flex items-center justify-center text-white text-xs font-bold flex-shrink-0`}>
                    {rec.avatar}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-800">{rec.patient}</p>
                    <p className="text-xs text-slate-400">{rec.doctor}</p>
                  </div>
                </div>
                <span className={`text-xs font-medium px-2.5 py-1 rounded-full flex-shrink-0 ${statusConfig[rec.status]}`}>
                  {rec.status}
                </span>
              </div>
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xl">{typeIcons[rec.type] || "📄"}</span>
                <div>
                  <p className="text-sm font-semibold text-slate-700">{rec.type}</p>
                  <p className="text-xs text-slate-400">{rec.date}</p>
                </div>
              </div>
              <p className="text-xs text-slate-500 bg-slate-50 rounded-xl p-3 leading-relaxed">{rec.summary}</p>
            </div>
            <div className="px-5 py-3 border-t border-slate-100 bg-slate-50/50 flex items-center justify-between">
              <button className="text-xs font-semibold text-blue-600 hover:text-blue-700 transition-colors flex items-center gap-1">
                <FileText size={13} /> View Full Record
              </button>
              <button className="text-xs font-semibold text-slate-500 hover:text-slate-700 transition-colors flex items-center gap-1">
                <Activity size={13} /> Timeline
              </button>
            </div>
          </div>
        ))}
        {!filtered.length && (
          <div className="col-span-2 py-16 text-center text-slate-400 bg-white rounded-2xl border border-slate-100">
            <p className="font-semibold">No records found</p>
          </div>
        )}
      </div>
    </div>
  );
}
