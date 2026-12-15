import { useState } from "react";
import { TEAM_MEMBERS } from "./teamMembers";

const TeamSection = () => {
  const [teamFilter, setTeamFilter] = useState("all");

  const filteredTeam =
    teamFilter === "all"
      ? TEAM_MEMBERS
      : TEAM_MEMBERS.filter((m) => m.group === teamFilter);

  return (
    <section
      id="team"
      className="py-20 sm:py-24 bg-[#F6F8FB] border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-primary">
            Leadership &amp; Internationally Trained Faculty
          </h2>
          <div className="inline-flex flex-wrap justify-center gap-2 mt-6">
            {[
              { key: "all", label: "All Members (12)" },
              { key: "leadership", label: "Leadership & Administration (4)" },
              {
                key: "faculty",
                label: "Culinary Instructors & Coordinators (8)",
              },
            ].map((pill) => (
              <button
                key={pill.key}
                onClick={() => setTeamFilter(pill.key)}
                className={`px-4 py-2 rounded text-xs font-bold uppercase tracking-wider border ${teamFilter === pill.key ? "bg-primary text-white border-primary" : "bg-white text-primary border-slate-200"}`}
              >
                {pill.label}
              </button>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filteredTeam.map((member) => (
            <div
              key={member.name}
              className="bg-white rounded-xl p-5 border border-slate-200 flex items-center gap-4"
            >
              <div className="w-12 h-12 rounded-lg bg-primary text-secondary flex items-center justify-center font-serif font-bold text-base shrink-0">
                {member.initials}
              </div>
              <div className="min-w-0">
                <span className="inline-block text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-primary/10 text-primary">
                  {member.badge}
                </span>
                <h3 className="font-serif text-base font-bold text-primary mt-1 truncate">
                  {member.name}
                </h3>
                <p className="text-xs text-slate-600 mt-0.5">{member.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamSection;
