interface MobileMenuProps {
  closeMenu: () => void;
}

const MobileMenu = ({ closeMenu }: MobileMenuProps) => {
  return (
    <div className="lg:hidden bg-white border-t border-slate-200 px-4 pt-3 pb-6 space-y-1.5 shadow-lg">
      <a
        href="#about"
        onClick={closeMenu}
        className="block px-3 py-2.5 rounded-lg text-sm font-semibold text-primary hover:bg-[#F6F8FB]"
      >
        About SHINE Academy Ltd.
      </a>
      <a
        href="#programmes"
        onClick={closeMenu}
        className="block px-3 py-2.5 rounded-lg text-sm font-semibold text-primary hover:bg-[#F6F8FB]"
      >
        Our Programmes
      </a>
      <a
        href="#why-shine"
        onClick={closeMenu}
        className="block px-3 py-2.5 rounded-lg text-sm font-semibold text-primary hover:bg-[#F6F8FB]"
      >
        Why Choose SHINE
      </a>
      <a
        href="#recognition"
        onClick={closeMenu}
        className="block px-3 py-2.5 rounded-lg text-sm font-semibold text-primary hover:bg-[#F6F8FB]"
      >
        Global Recognition
      </a>
      <a
        href="#team"
        onClick={closeMenu}
        className="block px-3 py-2.5 rounded-lg text-sm font-semibold text-primary hover:bg-[#F6F8FB]"
      >
        Leadership &amp; Faculty
      </a>
      <a
        href="#enquire"
        onClick={closeMenu}
        className="block px-3 py-2.5 rounded-lg text-sm font-semibold text-primary hover:bg-[#F6F8FB]"
      >
        Contact Us
      </a>
    </div>
  );
};

export default MobileMenu;
