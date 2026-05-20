import { useNavigate } from "react-router-dom";
import { Home, ArrowLeft } from "lucide-react";

export default function NotFound() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-[#f0f4f8] flex items-center justify-center p-6">
      <div className="text-center space-y-5 max-w-md">
        <div className="text-[120px] font-black text-blue-100 font-display leading-none select-none">404</div>
        <div className="-mt-4 space-y-2">
          <h1 className="text-2xl font-bold text-slate-800 font-display">Page Not Found</h1>
          <p className="text-slate-400 text-sm">The page you're looking for doesn't exist or has been moved.</p>
        </div>
        <div className="flex items-center justify-center gap-3">
          <button onClick={() => navigate(-1)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-colors bg-white">
            <ArrowLeft size={16} /> Go Back
          </button>
          <button onClick={() => navigate("/dashboard")}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-colors">
            <Home size={16} /> Dashboard
          </button>
        </div>
      </div>
    </div>
  );
}
