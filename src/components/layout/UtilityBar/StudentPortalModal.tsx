import { X } from "lucide-react";
import { useState } from "react";

interface StudentPortalModalProps {
  closePortal: () => void;
}

const StudentPortalModal = ({ closePortal }: StudentPortalModalProps) => {
  const [portalFeedback, setPortalFeedback] = useState("");

  const handlePortalSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setPortalFeedback(
      "Portal authentication is connected to SHINE Academic ERP. Please use your registered SHINE/PAIU student email or contact admissions for credentials.",
    );
  };

  return (
    <div
      onClick={closePortal}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white text-[#1E293B] rounded-2xl max-w-md w-full overflow-hidden shadow-2xl border border-slate-200"
      >
        <div className="bg-primary text-white px-6 py-4 flex items-center justify-between">
          <h3 className="font-serif text-xl font-bold">SHINE Student Portal</h3>
          <button
            onClick={closePortal}
            className="p-1.5 rounded-lg bg-white/10 text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handlePortalSubmit} className="p-6 space-y-4">
          <input
            type="email"
            required
            placeholder="student@shine.com.bd"
            className="w-full px-4 py-3 rounded-lg bg-[#F6F8FB] border border-slate-300 text-sm"
          />
          <input
            type="password"
            required
            placeholder="Password"
            className="w-full px-4 py-3 rounded-lg bg-[#F6F8FB] border border-slate-300 text-sm"
          />
          {portalFeedback && (
            <div className="p-3 rounded-lg bg-amber-50 border border-amber-300 text-amber-900 text-xs">
              {portalFeedback}
            </div>
          )}
          <button
            type="submit"
            className="w-full py-3 rounded-lg bg-primary text-white font-bold text-xs uppercase tracking-wider"
          >
            Sign In
          </button>
        </form>
      </div>
    </div>
  );
};

export default StudentPortalModal;
