import { useEnquiry } from "../../../conext/useEnquiry";

const AdmissionsCard = () => {
  const { setEnquiryProgramme } = useEnquiry();

  return (
    <div className="lg:col-span-5 bg-primary text-white rounded-2xl p-7 sm:p-8 shadow-xl space-y-5">
      <span className="px-3 py-1 rounded bg-[#C59B27] text-primary text-xs font-bold uppercase tracking-wider">
        Admissions Open
      </span>

      <h3 className="font-serif text-2xl sm:text-3xl font-bold">
        Rajshahi &amp; Bogura Campuses
      </h3>

      <p className="text-sm text-white/85 leading-relaxed">
        Join our <strong className="text-secondary">Rajshahi Campus</strong> or{" "}
        <strong className="text-secondary">Bogura Campus</strong> and enjoy{" "}
        <strong className="text-white">heavy tuition discounts</strong> on
        Europe and France Education Board approved BSc &amp; MBA programmes.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
        <button
          onClick={() =>
            setEnquiryProgramme(
              "Rajshahi Campus Discount Intake",
              "Rajshahi Campus",
            )
          }
          className="py-3 px-4 rounded bg-[#C59B27] text-primary font-bold text-xs uppercase tracking-wider"
        >
          Apply Rajshahi
        </button>

        <button
          onClick={() =>
            setEnquiryProgramme(
              "Bogura Campus Discount Intake",
              "Bogura Campus",
            )
          }
          className="py-3 px-4 rounded bg-white/10 border border-white/30 text-white font-bold text-xs uppercase tracking-wider"
        >
          Apply Bogura
        </button>
      </div>
    </div>
  );
};

export default AdmissionsCard;
