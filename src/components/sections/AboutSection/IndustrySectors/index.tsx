import { CheckCircle2 } from "lucide-react";
import { INDUSTRY_SECTORS } from "./industrySectors";

const IndustrySectors = () => {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
      {INDUSTRY_SECTORS.map((sector) => (
        <div
          key={sector}
          className="px-4 py-3 rounded-lg bg-[#F6F8FB] border border-slate-200 flex items-center gap-2.5"
        >
          <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />

          <span className="text-xs sm:text-sm font-bold text-primary">
            {sector}
          </span>
        </div>
      ))}
    </div>
  );
};

export default IndustrySectors;
