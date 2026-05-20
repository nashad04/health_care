import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronLeft, UserPlus, CheckCircle } from "lucide-react";

const initialForm = {
  fullName: "", dob: "", gender: "", contact: "",
  address: "", bloodType: "", doctor: "", medicalHistory: ""
};

export default function AddPatient() {
  const navigate = useNavigate();
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.fullName.trim()) e.fullName = "Full name is required";
    if (!form.dob) e.dob = "Date of birth is required";
    if (!form.gender) e.gender = "Gender is required";
    if (!form.contact.trim()) e.contact = "Contact number is required";
    if (!form.address.trim()) e.address = "Address is required";
    return e;
  };

  const handleSubmit = (ev) => {
    ev.preventDefault();
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    setSubmitted(true);
    setTimeout(() => navigate("/patients"), 2000);
  };

  if (submitted) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center space-y-4">
          <div className="w-20 h-20 rounded-full bg-emerald-50 flex items-center justify-center mx-auto">
            <CheckCircle size={40} className="text-emerald-500" />
          </div>
          <h2 className="text-xl font-bold text-slate-800 font-display">Patient Added!</h2>
          <p className="text-slate-400 text-sm">Redirecting to patient registry...</p>
        </div>
      </div>
    );
  }

  const Field = ({ label, name, type = "text", required, children, ...props }) => (
    <div>
      <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1.5">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      {children || (
        <input
          type={type}
          value={form[name]}
          onChange={e => { setForm({ ...form, [name]: e.target.value }); setErrors({ ...errors, [name]: "" }); }}
          className={`w-full px-4 py-2.5 rounded-xl border ${errors[name] ? "border-red-300 bg-red-50" : "border-slate-200 bg-slate-50"} text-slate-800 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 transition-all`}
          {...props}
        />
      )}
      {errors[name] && <p className="text-red-500 text-xs mt-1">{errors[name]}</p>}
    </div>
  );

  return (
    <div className="max-w-3xl mx-auto space-y-5">
      <button onClick={() => navigate("/patients")}
        className="flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-700 transition-colors">
        <ChevronLeft size={17} /> Back to Patients
      </button>

      <div>
        <h2 className="text-xl font-bold text-slate-800 font-display">Register New Patient</h2>
        <p className="text-sm text-slate-400">Fill in the details below to add a new patient record.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Personal Info */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 space-y-5">
          <h3 className="text-sm font-bold text-slate-700 font-display border-b border-slate-100 pb-3">Personal Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <Field label="Full Name" name="fullName" placeholder="e.g. John Smith" required />
            <Field label="Date of Birth" name="dob" type="date" required />
            <div>
              <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1.5">
                Gender <span className="text-red-500">*</span>
              </label>
              <select
                value={form.gender}
                onChange={e => { setForm({ ...form, gender: e.target.value }); setErrors({ ...errors, gender: "" }); }}
                className={`w-full px-4 py-2.5 rounded-xl border ${errors.gender ? "border-red-300 bg-red-50" : "border-slate-200 bg-slate-50"} text-slate-800 text-sm outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 transition-all cursor-pointer`}>
                <option value="">Select gender</option>
                <option>Male</option>
                <option>Female</option>
                <option>Other</option>
              </select>
              {errors.gender && <p className="text-red-500 text-xs mt-1">{errors.gender}</p>}
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1.5">Blood Type</label>
              <select
                value={form.bloodType}
                onChange={e => setForm({ ...form, bloodType: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 text-sm outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 transition-all cursor-pointer">
                <option value="">Select blood type</option>
                {["A+","A-","B+","B-","AB+","AB-","O+","O-"].map(bt => <option key={bt}>{bt}</option>)}
              </select>
            </div>
            <Field label="Contact Number" name="contact" placeholder="+1-555-0000" required />
            <div>
              <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1.5">Assigned Doctor</label>
              <select
                value={form.doctor}
                onChange={e => setForm({ ...form, doctor: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 text-sm outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 transition-all cursor-pointer">
                <option value="">Select doctor</option>
                {["Dr. Sarah Chen","Dr. James Patel","Dr. Elena Vasquez"].map(d => <option key={d}>{d}</option>)}
              </select>
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1.5">
              Address <span className="text-red-500">*</span>
            </label>
            <textarea
              value={form.address}
              onChange={e => { setForm({ ...form, address: e.target.value }); setErrors({ ...errors, address: "" }); }}
              rows={2}
              placeholder="Street address, city, state"
              className={`w-full px-4 py-2.5 rounded-xl border ${errors.address ? "border-red-300 bg-red-50" : "border-slate-200 bg-slate-50"} text-slate-800 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 transition-all resize-none`}
            />
            {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address}</p>}
          </div>
        </div>

        {/* Medical History */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 space-y-4">
          <h3 className="text-sm font-bold text-slate-700 font-display border-b border-slate-100 pb-3">Medical Background</h3>
          <div>
            <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1.5">Medical History</label>
            <textarea
              value={form.medicalHistory}
              onChange={e => setForm({ ...form, medicalHistory: e.target.value })}
              rows={4}
              placeholder="Past conditions, surgeries, allergies, current medications..."
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 transition-all resize-none"
            />
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3 justify-end">
          <button type="button" onClick={() => navigate("/patients")}
            className="px-5 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-colors">
            Cancel
          </button>
          <button type="submit"
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-colors">
            <UserPlus size={16} />
            Register Patient
          </button>
        </div>
      </form>
    </div>
  );
}
