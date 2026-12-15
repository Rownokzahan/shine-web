import { WHY_CHOOSE_ITEMS } from "./whyChooseItems";

const WhyChooseSection = () => {
  return (
    <section
      id="why-shine"
      className="py-20 sm:py-24 bg-[#F6F8FB] border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#C59B27]">
            Institutional Excellence
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-primary mt-2">
            Why Choose SHINE Academy?
          </h2>
          <div className="w-16 h-1 bg-[#C59B27] mx-auto mt-4" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {WHY_CHOOSE_ITEMS.map((item) => {
            const IconComponent = item.icon;
            return (
              <div
                key={item.num}
                className="bg-white rounded-xl p-7 border border-slate-200 shadow-sm"
              >
                <div className="w-12 h-12 rounded-lg bg-primary text-secondary flex items-center justify-center mb-5">
                  <IconComponent className="w-6 h-6" />
                </div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-primary">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 mt-3 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseSection;
