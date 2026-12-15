import { ChevronRight } from "lucide-react";
import type { Programme } from "./programmes";

interface ProgrammeCardProps {
  programme: Programme;
  handleOpenModal: (programme: Programme) => void;
}

const ProgrammeCard = ({ programme, handleOpenModal }: ProgrammeCardProps) => {
  const { image, title, badge, partner, summary } = programme || {};

  return (
    <article className="bg-white rounded-xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between group">
      <div>
        <div className="relative h-48 overflow-hidden bg-primary">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded bg-primary text-secondary text-[10px] font-bold uppercase tracking-wider">
            {badge}
          </span>
        </div>

        <div className="p-6">
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#C59B27]">
            {partner}
          </p>
          <h3 className="font-serif text-xl font-bold text-primary mt-1.5">
            {title}
          </h3>
          <p className="text-sm text-slate-600 mt-3 leading-relaxed">
            {summary}
          </p>
        </div>
      </div>

      <div className="px-6 py-4 bg-[#F6F8FB] border-t border-slate-200">
        <button
          onClick={() => handleOpenModal(programme)}
          className="w-max ms-auto p-2 text-xs font-bold uppercase tracking-wider text-primary hover:text-[#C59B27] flex items-center gap-1.5 cursor-pointer"
        >
          <span>Learn More</span>
          <ChevronRight className="size-4" />
        </button>
      </div>
    </article>
  );
};

export default ProgrammeCard;
