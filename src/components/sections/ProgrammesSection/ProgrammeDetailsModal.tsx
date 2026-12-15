import { CheckCircle2, X } from "lucide-react";
import type { Programme } from "./programmes";
import { useEnquiry } from "../../../conext/useEnquiry";

interface ProgrammeDetailsModalProps {
  selectedProgramme: Programme;
  closeModal: () => void;
}

const ProgrammeDetailsModal = ({
  selectedProgramme,
  closeModal,
}: ProgrammeDetailsModalProps) => {
  const { title, badge, summary, modules } = selectedProgramme || {};

  const { setEnquiryProgramme } = useEnquiry();

  return (
    <div
      onClick={closeModal}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white text-[#1E293B] rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl border border-slate-200"
      >
        <div className="bg-primary text-white px-6 py-5 flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-widest text-secondary">
              {badge}
            </span>
            <h3 className="font-serif text-2xl font-bold mt-0.5">{title}</h3>
          </div>
          <button
            onClick={closeModal}
            className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-4">
          <p className="text-sm text-slate-700">{summary}</p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700">
            {modules.map((mod) => (
              <li
                key={mod}
                className="flex items-start gap-2 bg-[#F6F8FB] p-2.5 rounded-lg border border-slate-200"
              >
                <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                <span>{mod}</span>
              </li>
            ))}
          </ul>
          <div className="flex justify-end gap-3 pt-3 border-t border-slate-200">
            <button
              onClick={closeModal}
              className="px-4 py-2 rounded-lg border text-xs font-bold uppercase"
            >
              Close
            </button>

            <button
              onClick={() => {
                setEnquiryProgramme(title, title);
                closeModal();
              }}
              className="px-5 py-2 rounded-lg bg-primary text-white text-xs font-bold uppercase"
            >
              Apply Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProgrammeDetailsModal;
