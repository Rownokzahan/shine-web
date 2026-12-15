import { ShineStackedEmblem } from "../../layout/BrandLogo";

const AboutHeader = () => {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
      <div>
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#C59B27]">
          Empower Your Future
        </span>

        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-primary mt-1">
          SHINE Academy Ltd.
        </h2>

        <p className="text-sm font-semibold text-slate-600 mt-1">
          School of Hospitality Integrated Education (SHINE)
        </p>
      </div>

      <ShineStackedEmblem />
    </div>
  );
};

export default AboutHeader;
