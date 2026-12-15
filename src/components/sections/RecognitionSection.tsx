import { BadgeCheck } from "lucide-react";
import { useState } from "react";

type VerificationResult = { code: string; status: string; note: string };

const RecognitionSection = () => {
  const [verifyId, setVerifyId] = useState("");
  const [verifyResult, setVerifyResult] = useState<VerificationResult | null>(
    null,
  );

    const handleVerifySubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
      e.preventDefault();
      if (!verifyId.trim()) return;
      setVerifyResult({
        code: verifyId.trim().toUpperCase(),
        status: "Registry Lookup Ready",
        note: "All BSc and MBA degrees awarded in partnership with Paris American International University (PAIU) are verifiable under French Ministry of Higher Education UAI Code: 0756468Y and SHINE Academy Ltd. Academic Registry.",
      });
    };

  return (
    <section id="recognition" className="py-20 sm:py-24 bg-primary text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-7 space-y-5">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-secondary">
            Official Recognition
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold">
            Globally Recognized &amp; Professionally Authorised
          </h2>
          <p className="text-sm sm:text-base text-white/85 leading-relaxed">
            In partnership with{" "}
            <strong>
              Paris American International University (PAIU — UAI Code:
              0756468Y)
            </strong>{" "}
            and <strong>American Hospitality Academy (AHA)</strong>, SHINE
            delivers globally respected qualifications in Bangladesh.
          </p>
        </div>

        <div className="lg:col-span-5 bg-white text-primary rounded-2xl p-7 shadow-2xl">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-11 h-11 rounded-lg bg-primary text-secondary flex items-center justify-center">
              <BadgeCheck className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-2xl font-bold">
              Student Verification
            </h3>
          </div>

          <form onSubmit={handleVerifySubmit} className="space-y-3">
            <input
              type="text"
              value={verifyId}
              onChange={(e) => setVerifyId(e.target.value)}
              placeholder="Enter Student ID (e.g. SHINE-2026-001)"
              className="w-full px-4 py-3 rounded-lg bg-[#F6F8FB] border border-slate-300 text-sm"
            />
            <button
              type="submit"
              className="w-full py-3 rounded-lg bg-primary text-white text-xs font-bold uppercase tracking-wider"
            >
              Verify Student Record
            </button>
          </form>

          {verifyResult && (
            <div className="mt-4 p-3.5 rounded-lg bg-[#F6F8FB] border border-primary/20 text-xs text-slate-700">
              <p className="font-bold text-primary">
                Reference: {verifyResult.code} — {verifyResult.status}
              </p>
              <p className="mt-1">{verifyResult.note}</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default RecognitionSection;
