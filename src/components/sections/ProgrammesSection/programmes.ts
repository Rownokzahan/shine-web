export type ProgrammeType = "bsc" | "diploma" | "certificate";

export type Programme = {
  id: string;
  category: ProgrammeType;
  badge: string;
  title: string;
  partner: string;
  image: string;
  summary: string;
  career: string;
  modules: string[];
};

export const PROGRAMME_CATEGORIES: {
  key: ProgrammeType | "all";
  label: string;
}[] = [
  { key: "all", label: "All Programmes (10)" },
  { key: "bsc", label: "BSc & Masters (PAIU)" },
  { key: "diploma", label: "Diplomas (AHA & SHINE)" },
  { key: "certificate", label: "Certificates & Kitchen Mgmt" },
];

export const PROGRAMMES: Programme[] = [
  {
    id: "bsc-hospitality",
    category: "bsc",
    badge: "BSc Degree Programme",
    title: "Bachelor of Science in Hospitality and Tourism Management",
    partner: "Paris American International University (PAIU)",
    image:
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=80",
    summary:
      "Europe & France Education board approved International Graduation in Bangladesh covering hotel, tourism, aviation, retail, banking, and corporate hospitality.",
    career:
      "Hotel Operations Manager, Airline & Aviation Hospitality Lead, Luxury Retail & Corporate Manager",
    modules: [
      "International Hotel & Resort Operations",
      "Global Tourism & Destination Management",
      "Aviation, Hospital & Corporate Service Excellence",
      "Hospitality Accounting & Revenue Management",
      "Cross-Cultural Leadership & Communication",
      "International Credit Transfer Eligibility (Physical Classes)",
    ],
  },
  {
    id: "mba-hospitality",
    category: "bsc",
    badge: "Post-Graduate Degree",
    title: "Masters in Business Administration (MBA)",
    partner: "Paris American International University (PAIU)",
    image:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
    summary:
      "Europe & France Education board approved Masters programme tailored for culinary and hospitality leaders—strategic financial management, marketing, and global operations.",
    career:
      "General Manager, Director of Food & Beverage, Hospitality Consultant, Corporate Executive",
    modules: [
      "Strategic Hospitality & Service Marketing",
      "Corporate Financial Management & Asset Analysis",
      "Global Supply Chain & Operations Strategy",
      "Organizational Behavior & Executive Leadership",
      "Entrepreneurship in Hospitality & Gastronomy",
      "Capstone Executive Dissertation / Industry Project",
    ],
  },
  {
    id: "diploma-culinary-arts",
    category: "diploma",
    badge: "Diploma Programme",
    title: "Diploma in Culinary Arts",
    partner: "American Hospitality Academy (AHA) & SHINE",
    image:
      "https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=900&q=80",
    summary:
      "Comprehensive professional chef training mastering classical and modern culinary techniques, food science, hygienic kitchen operations, and contemporary menu development.",
    career:
      "Executive Sous Chef, Chef de Partie, Culinary Entrepreneur, Kitchen Operations Manager",
    modules: [
      "Classical & Modern Culinary Techniques",
      "Food Science, Safety & HACCP Hygiene",
      "International Cuisines & Garde Manger",
      "Commercial Kitchen Operations & Cost Control",
      "Menu Engineering & Development",
      "Supervised Star-Hotel Culinary Externship",
    ],
  },
  {
    id: "patisserie-diploma",
    category: "diploma",
    badge: "Diploma Programme",
    title: "Diploma in Patisserie Management",
    partner: "American Hospitality Academy (AHA) & SHINE",
    image:
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=80",
    summary:
      "Specialized pastry arts, baking science, artisan desserts, chocolatiering, and boutique patisserie business management.",
    career:
      "Pastry Chef, Boulangerie Specialist, Artisan Chocolatier, Patisserie Owner",
    modules: [
      "French Patisserie & Viennoiserie Mastery",
      "Baking Science & Ingredient Chemistry",
      "Artisan Breads & Boulangerie Craft",
      "Chocolate Tempering & Sugar Sculpting",
      "Plated Fine-Dining Desserts",
      "Patisserie Branding & Bakery Management",
    ],
  },
  {
    id: "cca",
    category: "certificate",
    badge: "Certificate (CCA)",
    title: "Certificate in Culinary Arts (CCA)",
    partner: "SHINE Academy Ltd.",
    image:
      "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=900&q=80",
    summary:
      "Foundational professional culinary arts certification covering knife skills, stocks, mother sauces, meat & seafood fabrication, and international cooking methods.",
    career: "Commis Chef, Line Cook, Bistro & Restaurant Culinary Associate",
    modules: [
      "Knife Skills, Cuts & Mise en Place",
      "Stocks, Soups & Classical Mother Sauces",
      "Poultry, Meat & Seafood Fabrication",
      "International Hot & Cold Kitchen Essentials",
      "Food Safety, Sanitation & Kitchen Discipline",
      "Practical Kitchen Assessment & Externship",
    ],
  },
  {
    id: "ccc",
    category: "certificate",
    badge: "Certificate (CCC)",
    title: "Certificate in Commercial Cookery (CCC)",
    partner: "SHINE Academy Ltd.",
    image:
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=80",
    summary:
      "Industry-focused commercial kitchen production programme built for high-volume hotel kitchens, catering operations, and institutional food service.",
    career: "Commercial Cook, Catering Chef, Banquet Kitchen Specialist",
    modules: [
      "High-Volume Commercial Food Production",
      "Banquet & Catering Menu Execution",
      "Commercial Kitchen Equipment & Safety",
      "Portion Control, Yield & Waste Management",
      "Multi-Cuisine Banquet Standards",
      "Hands-On Commercial Kitchen Externship",
    ],
  },
  {
    id: "cbp",
    category: "certificate",
    badge: "Certificate (CBP)",
    title: "Certificate in Bakery & Patisserie (CBP)",
    partner: "SHINE Academy Ltd.",
    image:
      "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=80",
    summary:
      "Essential hands-on foundation in artisan breads, cakes, tarts, pastries, and commercial bakery production taught by internationally trained pastry instructors.",
    career: "Junior Pastry Chef, Artisan Baker, Café & Bakery Specialist",
    modules: [
      "Bread Fermentation & Viennoiserie Basics",
      "Sponge Cakes, Gateaux & Tarts",
      "Custards, Creams & Pastry Fillings",
      "Bakery Hygiene & Oven Operations",
      "Dessert Finishing & Presentation",
      "Practical Bakery Production Lab",
    ],
  },
  {
    id: "acbp",
    category: "certificate",
    badge: "Advance Certificate (ACBP)",
    title: "Advance Certificate in Bakery & Patisserie (ACBP)",
    partner: "SHINE Academy Ltd.",
    image:
      "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=900&q=80",
    summary:
      "Advanced patisserie artistry featuring fine-dining plated desserts, artisanal chocolate work, entremets, sugar showpieces, and bakery menu innovation.",
    career: "Senior Pastry Chef, Chocolatier, Boutique Patisserie Lead",
    modules: [
      "Modern French Entremets & Petit Gateaux",
      "Artisanal Chocolate Tempering & Pralines",
      "Sugar Work & Artistic Showpieces",
      "Fine-Dining Plated Dessert Architecture",
      "Sourdough & Specialty Artisan Breads",
      "Bakery Costing & Quality Assurance",
    ],
  },
  {
    id: "ackm",
    category: "certificate",
    badge: "Advance Certificate (ACKM)",
    title: "Advance Certificate in Kitchen Management (ACKM)",
    partner: "SHINE Academy Ltd.",
    image:
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=80",
    summary:
      "Leadership-oriented culinary management programme bridging kitchen brigade supervision, food cost engineering, inventory control, and HACCP compliance.",
    career: "Kitchen Manager, Sous Chef, Food Production Supervisor",
    modules: [
      "Kitchen Brigade Leadership & Shift Rostering",
      "Food Cost Engineering & Menu Pricing",
      "Procurement, Inventory & Vendor Control",
      "HACCP & International Food Safety Audits",
      "Kitchen Workflow & Productivity Optimization",
      "Executive Kitchen Management Project",
    ],
  },
  {
    id: "ikm",
    category: "certificate",
    badge: "Global Culinary Track (IKM)",
    title: "International Kitchen Management (IKM)",
    partner: "SHINE & Global Hospitality Partners",
    image:
      "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=900&q=80",
    summary:
      "Globally benchmarked kitchen management programme designed for aspiring chefs targeting international five-star hotels, cruise lines, and overseas culinary careers.",
    career:
      "International Sous Chef, Cruise Line Culinary Lead, Global Hotel Chef",
    modules: [
      "Global 5-Star Hotel Culinary Standards",
      "Multi-Cultural Gastronomy & Dietary Compliance",
      "International Kitchen Financial & P&L Control",
      "Cross-Cultural Brigade Management",
      "Global Hygiene, Allergen & ISO Food Standards",
      "International Placement & Career Readiness",
    ],
  },
];
