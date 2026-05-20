export default function StatCard({ title, value, icon: Icon, trend, trendLabel, color }) {
  const colors = {
    blue:   { bg: "bg-blue-600",   light: "bg-blue-50",   text: "text-blue-600",   ring: "ring-blue-100" },
    green:  { bg: "bg-emerald-500", light: "bg-emerald-50", text: "text-emerald-600", ring: "ring-emerald-100" },
    purple: { bg: "bg-violet-500",  light: "bg-violet-50",  text: "text-violet-600",  ring: "ring-violet-100" },
    amber:  { bg: "bg-amber-500",   light: "bg-amber-50",   text: "text-amber-600",   ring: "ring-amber-100" },
  };
  const c = colors[color] || colors.blue;

  return (
    <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm hover:shadow-md transition-all duration-200 group">
      <div className="flex items-start justify-between mb-4">
        <div className={`w-11 h-11 rounded-xl ${c.light} ${c.text} flex items-center justify-center ring-4 ${c.ring}`}>
          <Icon size={20} />
        </div>
        <div className={`text-xs font-semibold px-2.5 py-1 rounded-full ${trend >= 0 ? "bg-emerald-50 text-emerald-600" : "bg-red-50 text-red-600"}`}>
          {trend >= 0 ? "+" : ""}{trend}%
        </div>
      </div>
      <p className="text-2xl font-bold text-slate-800 font-display mb-0.5">{value}</p>
      <p className="text-sm text-slate-500 font-medium">{title}</p>
      <p className="text-[11px] text-slate-400 mt-1">{trendLabel}</p>
    </div>
  );
}
