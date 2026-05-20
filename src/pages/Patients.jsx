import { useState } from "react";
import { Search, Filter, UserPlus, Download } from "lucide-react";
import { useNavigate } from "react-router-dom";
import PatientTable from "../components/PatientTable";
import { patients as allPatients } from "../data/patients";

export default function Patients() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [genderFilter, setGenderFilter] = useState("All");

  const filtered = allPatients.filter(p => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.contact.includes(search) || p.doctor.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === "All" || p.status === statusFilter;
    const matchGender = genderFilter === "All" || p.gender === genderFilter;
    return matchSearch && matchStatus && matchGender;
  });

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-slate-800 font-display">Patient Registry</h2>
          <p className="text-sm text-slate-400">{allPatients.length} total patients registered</p>
        </div>
        <button
          onClick={() => navigate("/add-patient")}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-4 py-2.5 rounded-xl transition-colors self-start sm:self-auto">
          <UserPlus size={16} />
          Add Patient
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4">
        <div className="flex flex-col md:flex-row gap-3">
          <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 flex-1">
            <Search size={15} className="text-slate-400 flex-shrink-0" />
            <input
              type="text"
              placeholder="Search patients by name, contact, or doctor..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="bg-transparent text-sm text-slate-700 placeholder:text-slate-400 outline-none w-full"
            />
          </div>
          <div className="flex gap-2.5">
            <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}
              className="bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-700 outline-none cursor-pointer">
              {["All", "Active", "Inactive", "Critical"].map(s => <option key={s}>{s}</option>)}
            </select>
            <select value={genderFilter} onChange={e => setGenderFilter(e.target.value)}
              className="bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-700 outline-none cursor-pointer">
              {["All", "Male", "Female"].map(g => <option key={g}>{g}</option>)}
            </select>
          </div>
        </div>
        {(search || statusFilter !== "All" || genderFilter !== "All") && (
          <p className="text-xs text-slate-400 mt-2.5 ml-1">
            Showing {filtered.length} of {allPatients.length} patients
          </p>
        )}
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
          <p className="text-sm font-semibold text-slate-600">{filtered.length} patients</p>
          <button className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-700 transition-colors">
            <Download size={14} /> Export CSV
          </button>
        </div>
        <PatientTable patients={filtered} />
      </div>
    </div>
  );
}
