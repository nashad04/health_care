import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { User, Mail, Building2, Shield, Bell, Lock, Edit2, CheckCircle } from "lucide-react";

export default function Profile() {
  const { user } = useAuth();
  const [saved, setSaved] = useState(false);
  const [form, setForm] = useState({
    name: user?.name || "", email: user?.email || "",
    department: user?.department || "", phone: "+1-555-0001",
    bio: "Experienced healthcare administrator with 10+ years managing patient care systems and clinical operations."
  });

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-5">
      <div>
        <h2 className="text-xl font-bold text-slate-800 font-display">Profile Settings</h2>
        <p className="text-sm text-slate-400">Manage your account information and preferences</p>
      </div>

      {saved && (
        <div className="flex items-center gap-2.5 bg-emerald-50 border border-emerald-200 text-emerald-700 px-4 py-3 rounded-xl text-sm">
          <CheckCircle size={16} className="flex-shrink-0" />
          Profile updated successfully!
        </div>
      )}

      {/* Profile Card */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
        <div className="flex items-start gap-5 mb-6">
          <div className="relative">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-400 to-indigo-500 flex items-center justify-center text-white text-2xl font-bold font-display">
              {user?.avatar}
            </div>
            <button className="absolute -bottom-1 -right-1 w-7 h-7 bg-white rounded-xl border-2 border-slate-200 flex items-center justify-center text-slate-500 hover:text-blue-600 hover:border-blue-300 transition-colors shadow-sm">
              <Edit2 size={12} />
            </button>
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-800 font-display">{user?.name}</h3>
            <p className="text-sm text-slate-400 mt-0.5">{user?.role} • {user?.department}</p>
            <div className="flex items-center gap-1.5 mt-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span className="text-xs text-emerald-600 font-medium">Active</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {[
            { label: "Full Name", key: "name", icon: User },
            { label: "Email Address", key: "email", icon: Mail, type: "email" },
            { label: "Department", key: "department", icon: Building2 },
            { label: "Phone Number", key: "phone", icon: User },
          ].map(({ label, key, icon: Icon, type = "text" }) => (
            <div key={key}>
              <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1.5">{label}</label>
              <div className="relative">
                <Icon size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type={type}
                  value={form[key]}
                  onChange={e => setForm({ ...form, [key]: e.target.value })}
                  className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 transition-all"
                />
              </div>
            </div>
          ))}
          <div className="md:col-span-2">
            <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1.5">Bio</label>
            <textarea
              value={form.bio}
              onChange={e => setForm({ ...form, bio: e.target.value })}
              rows={3}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 transition-all resize-none"
            />
          </div>
        </div>

        <div className="flex justify-end mt-5">
          <button onClick={handleSave}
            className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition-colors">
            Save Changes
          </button>
        </div>
      </div>

      {/* Preferences */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 space-y-4">
        <h3 className="text-sm font-bold text-slate-700 font-display flex items-center gap-2 border-b border-slate-100 pb-3">
          <Bell size={16} className="text-blue-500" /> Notification Preferences
        </h3>
        {[
          ["Email notifications for new appointments", true],
          ["SMS alerts for critical patient updates", true],
          ["Weekly summary reports", false],
          ["System maintenance alerts", true],
        ].map(([label, def]) => {
          const [on, setOn] = useState(def);
          return (
            <div key={label} className="flex items-center justify-between py-1">
              <span className="text-sm text-slate-600">{label}</span>
              <button onClick={() => setOn(!on)}
                className={`w-11 h-6 rounded-full transition-colors duration-150 flex items-center ${on ? "bg-blue-600" : "bg-slate-200"}`}>
                <span className={`w-4 h-4 bg-white rounded-full mx-1 shadow-sm transition-transform duration-150 ${on ? "translate-x-5" : "translate-x-0"}`} />
              </button>
            </div>
          );
        })}
      </div>

      {/* Security */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 space-y-4">
        <h3 className="text-sm font-bold text-slate-700 font-display flex items-center gap-2 border-b border-slate-100 pb-3">
          <Shield size={16} className="text-blue-500" /> Security
        </h3>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-slate-700">Password</p>
            <p className="text-xs text-slate-400">Last changed 30 days ago</p>
          </div>
          <button className="flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-700 transition-colors">
            <Lock size={14} /> Change Password
          </button>
        </div>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-slate-700">Two-Factor Authentication</p>
            <p className="text-xs text-slate-400">Add an extra layer of security</p>
          </div>
          <button className="text-sm font-semibold text-blue-600 hover:text-blue-700 transition-colors">Enable</button>
        </div>
      </div>
    </div>
  );
}
