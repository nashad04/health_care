import { useState, useRef } from "react";
import { Search, Upload, FileUp, X, CheckCircle, Clock, AlertCircle, FlaskConical } from "lucide-react";
import { labReports } from "../data/appointments";

const statusConfig = {
  Completed:  { cls: "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200", icon: CheckCircle },
  Pending:    { cls: "bg-amber-50 text-amber-700 ring-1 ring-amber-200", icon: Clock },
  Processing: { cls: "bg-blue-50 text-blue-700 ring-1 ring-blue-200", icon: Clock },
};

const resultConfig = {
  Normal:   "text-emerald-600 bg-emerald-50",
  Abnormal: "text-red-600 bg-red-50",
  "—":      "text-slate-400 bg-slate-50",
};

const avatarColors = [
  "from-blue-400 to-blue-600", "from-violet-400 to-violet-600",
  "from-emerald-400 to-emerald-600", "from-amber-400 to-amber-600",
  "from-rose-400 to-rose-600", "from-cyan-400 to-cyan-600",
];

export default function LabReports() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [uploadFiles, setUploadFiles] = useState([]);
  const [dragOver, setDragOver] = useState(false);
  const fileRef = useRef();

  const filtered = labReports.filter(r => {
    const match = r.patient.toLowerCase().includes(search.toLowerCase()) ||
      r.test.toLowerCase().includes(search.toLowerCase());
    const fMatch = filter === "All" || r.status === filter;
    return match && fMatch;
  });

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const files = Array.from(e.dataTransfer.files);
    setUploadFiles(prev => [...prev, ...files.map(f => ({ name: f.name, size: f.size, id: Math.random() }))]);
  };

  const handleFileInput = (e) => {
    const files = Array.from(e.target.files);
    setUploadFiles(prev => [...prev, ...files.map(f => ({ name: f.name, size: f.size, id: Math.random() }))]);
  };

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-xl font-bold text-slate-800 font-display">Lab Reports</h2>
        <p className="text-sm text-slate-400">{labReports.length} reports in system</p>
      </div>

      {/* Upload Zone */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
        <h3 className="text-sm font-bold text-slate-700 font-display mb-3 flex items-center gap-2">
          <Upload size={16} className="text-blue-500" /> Upload Lab Report
        </h3>
        <div
          onDragOver={e => { e.preventDefault(); setDragOver(true); }}
          onDragLeave={() => setDragOver(false)}
          onDrop={handleDrop}
          onClick={() => fileRef.current?.click()}
          className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all duration-150
            ${dragOver ? "border-blue-400 bg-blue-50/50" : "border-slate-200 hover:border-blue-300 hover:bg-slate-50"}`}>
          <FileUp size={28} className={`mx-auto mb-3 ${dragOver ? "text-blue-500" : "text-slate-300"}`} />
          <p className="text-sm font-semibold text-slate-600">Drop files here or <span className="text-blue-600">browse</span></p>
          <p className="text-xs text-slate-400 mt-1">Supports PDF, JPG, PNG up to 10MB</p>
          <input ref={fileRef} type="file" multiple accept=".pdf,.jpg,.png" onChange={handleFileInput} className="hidden" />
        </div>
        {uploadFiles.length > 0 && (
          <div className="mt-3 space-y-2">
            {uploadFiles.map(f => (
              <div key={f.id} className="flex items-center justify-between bg-slate-50 rounded-xl px-4 py-2.5 border border-slate-100">
                <div className="flex items-center gap-2.5">
                  <FlaskConical size={15} className="text-blue-500 flex-shrink-0" />
                  <div>
                    <p className="text-xs font-semibold text-slate-700 truncate max-w-[200px]">{f.name}</p>
                    <p className="text-[10px] text-slate-400">{(f.size / 1024).toFixed(1)} KB</p>
                  </div>
                </div>
                <button onClick={() => setUploadFiles(prev => prev.filter(u => u.id !== f.id))}
                  className="text-slate-400 hover:text-red-500 transition-colors p-1">
                  <X size={14} />
                </button>
              </div>
            ))}
            <button className="w-full mt-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold py-2.5 rounded-xl transition-colors flex items-center justify-center gap-2">
              <Upload size={15} /> Upload {uploadFiles.length} File{uploadFiles.length > 1 ? "s" : ""}
            </button>
          </div>
        )}
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4 flex flex-col sm:flex-row gap-3">
        <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 flex-1">
          <Search size={15} className="text-slate-400 flex-shrink-0" />
          <input type="text" placeholder="Search reports..." value={search}
            onChange={e => setSearch(e.target.value)}
            className="bg-transparent text-sm text-slate-700 placeholder:text-slate-400 outline-none w-full" />
        </div>
        <select value={filter} onChange={e => setFilter(e.target.value)}
          className="bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-700 outline-none cursor-pointer">
          {["All", "Completed", "Pending", "Processing"].map(s => <option key={s}>{s}</option>)}
        </select>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px]">
            <thead>
              <tr className="border-b border-slate-100">
                {["Patient", "Test", "Date", "Lab", "Result", "Status", "Action"].map(h => (
                  <th key={h} className="text-left py-3 px-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((r, i) => {
                const sc = statusConfig[r.status] || statusConfig.Pending;
                const StatusIcon = sc.icon;
                return (
                  <tr key={r.id} className="border-b border-slate-50 hover:bg-slate-50/70 transition-colors">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2.5">
                        <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${avatarColors[i % avatarColors.length]} flex items-center justify-center text-white text-xs font-bold flex-shrink-0`}>
                          {r.avatar}
                        </div>
                        <p className="text-sm font-semibold text-slate-800">{r.patient}</p>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-sm text-slate-600 whitespace-nowrap">{r.test}</td>
                    <td className="py-3 px-4 text-sm text-slate-500">{r.date}</td>
                    <td className="py-3 px-4 text-sm text-slate-500">{r.lab}</td>
                    <td className="py-3 px-4">
                      <span className={`text-xs font-semibold px-2.5 py-1 rounded-lg ${resultConfig[r.result]}`}>{r.result}</span>
                    </td>
                    <td className="py-3 px-4">
                      <span className={`flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full w-fit ${sc.cls}`}>
                        <StatusIcon size={12} />
                        {r.status}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      {r.file ? (
                        <button className="text-xs font-semibold text-blue-600 hover:text-blue-700 transition-colors">Download</button>
                      ) : (
                        <span className="text-xs text-slate-300">—</span>
                      )}
                    </td>
                  </tr>
                );
              })}
              {!filtered.length && (
                <tr><td colSpan={7} className="py-16 text-center text-slate-400">No reports found</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
