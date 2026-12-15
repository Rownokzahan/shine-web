import { useState } from "react";
import { ShineHorizontalLogo } from "../BrandLogo";
import { Menu, X } from "lucide-react";
import MobileMenu from "./MobileMenu";

const SiteHeader = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <a
              href="#"
              className="flex items-center gap-3.5 group focus:outline-none"
            >
              <ShineHorizontalLogo />
              <div className="hidden xl:block border-l border-slate-200 pl-3.5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-primary leading-snug max-w-51.25">
                  School of Hospitality Integrated Education
                </p>
              </div>
            </a>
            <nav className="px-2 hidden lg:flex items-center gap-7 text-[13px] font-semibold text-primary text-center">
              <a
                href="#about"
                className="hover:text-[#C59B27] transition-colors py-2"
              >
                About SHINE
              </a>
              <a
                href="#programmes"
                className="hover:text-[#C59B27] transition-colors py-2"
              >
                Our Programmes
              </a>
              <a
                href="#why-shine"
                className="hover:text-[#C59B27] transition-colors py-2"
              >
                Why Choose Us
              </a>
              <a
                href="#recognition"
                className="hover:text-[#C59B27] transition-colors py-2"
              >
                Recognition
              </a>
              <a
                href="#team"
                className="hover:text-[#C59B27] transition-colors py-2"
              >
                Faculty &amp; Leadership
              </a>
              <a
                href="#enquire"
                className="hover:text-[#C59B27] transition-colors py-2"
              >
                Contact Us
              </a>
            </nav>

            <div className="hidden ms-auto sm:flex items-center gap-3">
              <a
                href="#enquire"
                className="px-6 py-2.5 rounded bg-primary hover:bg-[#173A73] text-white text-xs text-nowrap font-bold uppercase tracking-wider shadow-sm transition-all"
              >
                Apply Now
              </a>
            </div>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle Menu"
              className="lg:hidden p-2.5 rounded-lg text-primary hover:bg-slate-100 transition-colors"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <MobileMenu closeMenu={() => setMobileMenuOpen(false)} />
        )}
      </header>
    </>
  );
};

export default SiteHeader;
