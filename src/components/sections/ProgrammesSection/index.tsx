import { useState } from "react";
import { PROGRAMME_CATEGORIES, PROGRAMMES, type Programme } from "./programmes";
import ProgrammeDetailsModal from "./ProgrammeDetailsModal";
import ProgrammeCard from "./ProgrammeCard";

const ProgrammesSection = () => {
  const [programFilter, setProgramFilter] = useState("all");
  const [selectedProgramme, setSelectedProgramme] = useState<Programme | null>(
    null,
  );
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpenModal = (programme: Programme) => {
    setIsModalOpen(true);
    setSelectedProgramme(programme);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedProgramme(null);
  };

  const filteredProgrammes =
    programFilter === "all"
      ? PROGRAMMES
      : PROGRAMMES.filter((p) => p.category === programFilter);

  return (
    <>
      <section
        id="programmes"
        className="py-20 sm:py-24 bg-[#F6F8FB] border-b border-slate-200"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#C59B27]">
              Academic &amp; Culinary Qualifications
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-bold text-primary mt-2">
              Our Internationally Approved Programmes
            </h2>
            <div className="w-16 h-1 bg-[#C59B27] mx-auto mt-4 mb-4" />
          </div>

          {/* Tabs */}
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {PROGRAMME_CATEGORIES.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setProgramFilter(tab.key)}
                className={`px-5 py-2.5 rounded text-xs font-bold uppercase tracking-wider transition-all border ${programFilter === tab.key ? "bg-primary text-white border-primary" : "bg-white text-primary border-slate-200"}`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Programmes Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredProgrammes.map((programme) => (
              <ProgrammeCard
                key={programme.id}
                programme={programme}
                handleOpenModal={handleOpenModal}
              />
            ))}
          </div>
        </div>
      </section>

      {isModalOpen && selectedProgramme && (
        <ProgrammeDetailsModal
          selectedProgramme={selectedProgramme}
          closeModal={handleCloseModal}
        />
      )}
    </>
  );
};

export default ProgrammesSection;
