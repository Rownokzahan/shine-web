import AboutHeader from "./AboutHeader";
import AdmissionsCard from "./AdmissionsCard";
import IndustrySectors from "./IndustrySectors";

const AboutSection = () => {
  return (
    <section
      id="about"
      className="py-20 sm:py-24 bg-white border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* About Content */}
        <div className="lg:col-span-7 space-y-6">
          <AboutHeader />
          <IndustrySectors />
        </div>

        {/* Admissions */}
        <AdmissionsCard />
      </div>
    </section>
  );
};

export default AboutSection;
