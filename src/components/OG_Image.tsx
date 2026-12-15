const OG_Image = () => {
  return (
    <div className="h-[630px] w-[1200px] shrink-0 overflow-hidden bg-white grid place-items-center">
      <div className="h-max -mt-8 flex flex-col items-center justify-center">
        {/* Logo icon */}
        <svg
          className="block h-auto w-[150px] text-primary"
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

        {/* Brand name */}
        <span className="mt-3 font-serif text-[42px] font-bold leading-none tracking-[0.16em] text-primary">
          SHINE
        </span>

        {/* Brand subtitle */}
        <span className="mt-6 bg-primary px-6 py-2 font-serif text-[25px] uppercase tracking-[0.28em] text-white">
          academy
        </span>
      </div>
    </div>
  );
};

export default OG_Image;
