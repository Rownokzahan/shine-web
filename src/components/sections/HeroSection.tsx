import { ArrowRight, GraduationCap } from "lucide-react";
import { useEffect, useState } from "react";

const HeroSection = () => {
  const [heroLoaded, setHeroLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setHeroLoaded(true), 80);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="relative bg-linear-to-br from-[#0A1D3B] via-primary to-[#153870] text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-22 lg:py-26 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded bg-white/10 border border-white/20 text-xs font-semibold tracking-wider uppercase text-secondary">
              <GraduationCap className="w-4 h-4" />
              <span>SHINE Academy Ltd. • PAIU &amp; AHA Academic Partner</span>
            </div>
            <h1 className="font-serif text-3xl sm:text-5xl lg:text-[52px] font-bold leading-[1.15] text-white">
              Global Education for a Global Culinary &amp; Hospitality Career at{" "}
              <span className="text-secondary">SHINE</span>
            </h1>
            <p className="text-base sm:text-lg text-white/85 leading-relaxed max-w-2xl">
              Attain the status of a{" "}
              <strong className="text-white">Professional Chef</strong> &amp;
              international hospitality executive at{" "}
              <strong className="text-white">
                SHINE — School of Hospitality Integrated Education
              </strong>
              . Earn Europe &amp; France Education Board approved degrees from{" "}
              <strong className="text-secondary">
                Paris American International University (PAIU)
              </strong>{" "}
              and globally recognized credentials from{" "}
              <strong className="text-secondary">
                American Hospitality Academy (AHA)
              </strong>
              .
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#enquire"
                className="px-8 py-4 rounded bg-[#C59B27] hover:bg-[#D9AE3B] text-primary font-bold text-xs sm:text-sm uppercase tracking-wider shadow-lg transition-all inline-flex items-center gap-2"
              >
                <span>Apply Now</span>
                <ArrowRight className="size-4" />
              </a>
              <a
                href="#programmes"
                className="px-8 py-4 rounded bg-white/10 hover:bg-white/20 text-white border border-white/30 font-bold text-xs sm:text-sm uppercase tracking-wider transition-all"
              >
                Explore Our Programmes
              </a>
            </div>
          </div>

          <div className="lg:col-span-5" style={{ perspective: "1400px" }}>
            <div
              style={{
                transformStyle: "preserve-3d",
                transform: heroLoaded
                  ? "scale(1) rotateY(-5deg) rotateX(1.5deg)"
                  : "scale(1.15) rotateY(0deg) rotateX(0deg)",
                opacity: heroLoaded ? 1 : 0.35,
                transition:
                  "transform 1.6s cubic-bezier(0.16, 1, 0.3, 1), opacity 1.2s ease",
              }}
              className="relative rounded-2xl overflow-hidden bg-white p-2.5 shadow-2xl border border-white/20"
            >
              <div className="relative rounded-xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=900&q=85"
                  alt="SHINE Culinary & Patisserie Faculty Team"
                  className="w-full h-102.5 sm:h-117.5 object-cover object-top"
                />
                <div className="absolute inset-0 bg-linear-to-t from-primary via-primary/20 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md text-primary p-4 rounded-xl shadow-lg border-l-4 border-[#C59B27]">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-[#C59B27]">
                    6 Global Industry Verticals
                  </p>
                  <p className="font-serif text-lg font-bold text-primary mt-0.5">
                    Integrated Hospitality &amp; Culinary Mastery
                  </p>
                  <p className="text-xs text-slate-600 mt-1">
                    Hotel • Hospital • Retail • Banking • Corporates • Aviation
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
