import { ShieldCheck, Sparkles } from "lucide-react";
import { useState } from "react";
import StudentPortalModal from "./StudentPortalModal";

const UtilityBar = () => {
  const [isPortalOpen, setIsPortalOpen] = useState(false);

  return (
    <>
      <div className="bg-primary text-white text-xs border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col md:flex-row items-center justify-between gap-2">
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-white/90">
            <span className="inline-flex items-center gap-1.5 font-medium">
              <Sparkles className="w-3.5 h-3.5 text-secondary" />
              <span>
                Admissions Full On:{" "}
                <strong className="text-secondary">
                  Rajshahi &amp; Bogura Campuses
                </strong>{" "}
                Heavy Discounts
              </span>
            </span>
            <span className="hidden lg:inline text-white/30">|</span>
            <span className="hidden lg:inline-flex items-center gap-1.5 text-white/80">
              <ShieldCheck className="w-3.5 h-3.5 text-secondary" />
              <span>PAIU UAI Code: 0756468Y &amp; AHA Global Partner</span>
            </span>
          </div>
          <div className="flex items-center gap-4">
            <a
              href="#recognition"
              className="text-nowrap text-white/90 hover:text-secondary font-medium transition-colors"
            >
              Student Verification
            </a>
            <span className="text-white/25">|</span>

            <button
              onClick={() => setIsPortalOpen(true)}
              className="text-nowrap text-white/90 hover:text-secondary font-medium transition-colors"
            >
              Student Login
            </button>
          </div>
        </div>
      </div>

      {isPortalOpen && (
        <StudentPortalModal closePortal={() => setIsPortalOpen(false)} />
      )}
    </>
  );
};

export default UtilityBar;
