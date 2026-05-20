import { Users, Calendar, Stethoscope, FlaskConical, TrendingUp, Clock, AlertCircle } from "lucide-react";
import StatCard from "../components/StatCard";
import PatientTable from "../components/PatientTable";
import { patients } from "../data/patients";
import { appointments } from "../data/appointments";
import { useAuth } from "../context/AuthContext";

const upcomingAppts = appointments.slice(0, 4);
const recentPatients = patients.slice(0, 5);

const statusConfig = {
  Confirmed: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  Pending:   "bg-amber-50 text-amber-700 ring-amber-200",
  Cancelled: "bg-red-50 text-red-700 ring-red-200",
};

const avatarColors = [
  "from-blue-400 to-blue-600", "from-violet-400 to-violet-600",
  "from-emerald-400 to-emerald-600", "from-amber-400 to-amber-600",
];

export default function Dashboard() {
  const { user } = useAuth();
  const now = new Date();
  const hour = now.getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 font-display">{greeting}, {user?.name?.split(" ")[1]} 👋</h2>
          <p className="text-slate-400 text-sm mt-0.5">Here's what's happening at your facility today.</p>
        </div>
        <div className="hidden sm:flex items-center gap-2 bg-white border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-500 shadow-sm">
          <Clock size={15} className="text-blue-500" />
          {now.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })}
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Patients" value="2,412" icon={Users} trend={8.2} trendLabel="vs last month" color="blue" />
        <StatCard title="Appointments" value="128" icon={Calendar} trend={5.1} trendLabel="this week" color="green" />
        <StatCard title="Active Doctors" value="34" icon={Stethoscope} trend={2.4} trendLabel="on duty today" color="purple" />
        <StatCard title="Lab Reports" value="89" icon={FlaskConical} trend={-1.2} trendLabel="pending review" color="amber" />
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        {/* Patient Table */}
        <div className="xl:col-span-2 bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
            <div>
              <h3 className="text-base font-bold text-slate-800 font-display">Recent Patients</h3>
              <p className="text-xs text-slate-400 mt-0.5">Last 5 registered patients</p>
            </div>
            <a href="/patients" className="text-xs font-semibold text-blue-600 hover:text-blue-700 transition-colors">View All →</a>
          </div>
          <PatientTable patients={recentPatients} />
        </div>

        {/* Upcoming Appointments */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
            <div>
              <h3 className="text-base font-bold text-slate-800 font-display">Upcoming</h3>
              <p className="text-xs text-slate-400 mt-0.5">Today's appointments</p>
            </div>
            <span className="bg-blue-50 text-blue-600 text-xs font-bold px-2.5 py-1 rounded-full">{upcomingAppts.length}</span>
          </div>
          <div className="divide-y divide-slate-50">
            {upcomingAppts.map((appt, i) => (
              <div key={appt.id} className="px-5 py-3.5 hover:bg-slate-50/70 transition-colors">
                <div className="flex items-center gap-3">
                  <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${avatarColors[i % avatarColors.length]} flex items-center justify-center text-white text-xs font-bold flex-shrink-0`}>
                    {appt.avatar}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-slate-800 truncate">{appt.patient}</p>
                    <p className="text-xs text-slate-400">{appt.doctor}</p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p className="text-xs font-semibold text-slate-600">{appt.time}</p>
                    <span className={`text-[10px] font-medium px-1.5 py-0.5 rounded-full ring-1 ${statusConfig[appt.status] || statusConfig.Pending}`}>
                      {appt.status}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Alert Banner */}
      <div className="bg-amber-50 border border-amber-200 rounded-2xl px-5 py-4 flex items-start gap-3">
        <AlertCircle size={18} className="text-amber-500 flex-shrink-0 mt-0.5" />
        <div>
          <p className="text-sm font-semibold text-amber-800">2 patients in critical condition</p>
          <p className="text-xs text-amber-600 mt-0.5">David Okonkwo and Nathan Brooks require immediate attention. Please review their latest medical records.</p>
        </div>
      </div>
    </div>
  );
}
