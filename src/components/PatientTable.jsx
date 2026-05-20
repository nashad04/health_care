import { Eye, MoreVertical } from "lucide-react";
import { useNavigate } from "react-router-dom";

const statusConfig = {
  Active:   { dot: "bg-emerald-500", badge: "bg-emerald-50 text-emerald-700 ring-emerald-200" },
  Inactive: { dot: "bg-slate-400",   badge: "bg-slate-50 text-slate-600 ring-slate-200" },
  Critical: { dot: "bg-red-500",     badge: "bg-red-50 text-red-700 ring-red-200" },
};

const avatarColors = [
  "from-blue-400 to-blue-600", "from-violet-400 to-violet-600",
  "from-emerald-400 to-emerald-600", "from-amber-400 to-amber-600",
  "from-rose-400 to-rose-600", "from-cyan-400 to-cyan-600",
];

export default function PatientTable({ patients }) {
  const navigate = useNavigate();

  if (!patients.length) {
    return (
      <div className="text-center py-16 text-slate-400">
        <p className="text-lg font-semibold mb-1">No patients found</p>
        <p className="text-sm">Try adjusting your search or filters.</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[640px]">
        <thead>
          <tr className="border-b border-slate-100">
            {["Patient", "Age", "Gender", "Contact", "Last Visit", "Status", ""].map(h => (
              <th key={h} className="text-left py-3 px-4 text-xs font-semibold text-slate-400 uppercase tracking-wider whitespace-nowrap">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {patients.map((p, i) => {
            const s = statusConfig[p.status] || statusConfig.Active;
            const grad = avatarColors[i % avatarColors.length];
            return (
              <tr key={p.id} className="border-b border-slate-50 hover:bg-slate-50/70 transition-colors group">
                <td className="py-3 px-4">
                  <div className="flex items-center gap-3">
                    <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${grad} flex items-center justify-center text-white text-xs font-bold flex-shrink-0`}>
                      {p.avatar}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-800">{p.name}</p>
                      <p className="text-xs text-slate-400">{p.bloodType} • {p.doctor}</p>
                    </div>
                  </div>
                </td>
                <td className="py-3 px-4 text-sm text-slate-600">{p.age}</td>
                <td className="py-3 px-4 text-sm text-slate-600">{p.gender}</td>
                <td className="py-3 px-4 text-sm text-slate-600 whitespace-nowrap">{p.contact}</td>
                <td className="py-3 px-4 text-sm text-slate-500 whitespace-nowrap">{p.lastVisit}</td>
                <td className="py-3 px-4">
                  <span className={`inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full ring-1 ${s.badge}`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${s.dot} flex-shrink-0`} />
                    {p.status}
                  </span>
                </td>
                <td className="py-3 px-4">
                  <button
                    onClick={() => navigate("/patients")}
                    className="opacity-0 group-hover:opacity-100 p-1.5 rounded-lg text-blue-500 hover:bg-blue-50 transition-all">
                    <Eye size={15} />
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
