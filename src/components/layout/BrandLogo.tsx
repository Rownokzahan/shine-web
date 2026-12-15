const ShineBowtieCrest = ({ className = "w-9 h-9 text-primary" }) => {
  return (
    <svg
      className={className}
      viewBox="0 0 120 110"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M60 8 L76 23 C67 31 53 31 44 23 Z" fill="currentColor" />
      <path
        d="M16 42 L52 63 L43 69 L24 58 L24 88 L69 62 L75 67 L16 101 Z"
        fill="currentColor"
      />
      <path
        d="M104 42 L45 76 L51 81 L96 55 L96 85 L77 74 L68 80 L104 101 Z"
        fill="currentColor"
      />
    </svg>
  );
};

const ShineHorizontalLogo = () => {
  return (
    <div className="inline-flex items-center gap-3">
      <ShineBowtieCrest className="size-10 text-primary shrink-0" />
      <div className="flex flex-col items-center leading-none">
        <span className="font-serif text-2xl sm:text-[26px] font-bold tracking-[0.14em] text-primary">
          SHINE
        </span>
        <span className="mt-1 w-full bg-primary text-white text-[9px] sm:text-[10px] font-serif tracking-[0.34em] uppercase text-center py-0.5 px-2">
          academy
        </span>
      </div>
    </div>
  );
};

const ShineStackedEmblem = () => {
  return (
    <div className="shrink-0 bg-white border border-primary/15 rounded-xl px-6 py-4 flex flex-col items-center shadow-sm">
      <ShineBowtieCrest className="w-12 h-11 text-primary" />
      <span className="font-serif text-xl font-bold tracking-[0.16em] text-primary leading-none mt-1.5">
        SHINE
      </span>
      <span className="mt-1.5 bg-primary text-white text-[9px] font-serif tracking-[0.35em] uppercase px-3 py-0.5">
        academy
      </span>
    </div>
  );
};

export { ShineBowtieCrest, ShineHorizontalLogo, ShineStackedEmblem };
