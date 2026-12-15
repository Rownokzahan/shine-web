import {
  ChefHat,
  Gift,
  Award,
  BarChart3,
  GraduationCap,
  Users,
} from "lucide-react";
import type { ComponentType } from "react";

export const WHY_CHOOSE_ITEMS: {
  num: string;
  title: string;
  desc: string;
  icon: ComponentType<{ className?: string }>;
}[] = [
  {
    num: "01",
    title: "TECHNICAL EXPERTISE & HANDS-ON CRAFT",
    desc: "Master classical and contemporary culinary techniques, food science, hygienic kitchen operations, artisan patisserie, and menu engineering in modern training labs.",
    icon: ChefHat,
  },
  {
    num: "02",
    title: "AFFORDABLE TUITION & CAMPUS SCHOLARSHIPS",
    desc: "Heavy tuition discounts and scholarship grants available at our Rajshahi & Bogura Campuses so every ambitious student can access international hospitality education.",
    icon: Gift,
  },
  {
    num: "03",
    title: "INTERNATIONALLY RECOGNISED FRENCH & US EDUCATION",
    desc: "Authorized academic pathways in partnership with Paris American International University (PAIU — Rectorate of Paris Academy approved) and American Hospitality Academy (AHA).",
    icon: Award,
  },
  {
    num: "04",
    title: "BUSINESS ACUMEN & EXECUTIVE LEADERSHIP",
    desc: "Develop strong commercial and management skills—including financial analysis, strategic marketing, and global operations—combining BSc/MBA rigor with culinary mastery.",
    icon: BarChart3,
  },
  {
    num: "05",
    title: "EXPERIENCED GLOBAL INSTRUCTORS",
    desc: "Learn directly from internationally trained instructors and executive chefs with verified experience in star-category hotels across the globe.",
    icon: GraduationCap,
  },
  {
    num: "06",
    title: "PROFESSIONAL NETWORKING & PLACEMENTS",
    desc: "Connect with hospitality executives across 6 major industry sectors—Hotels, Hospitals, Retail, Banking, Corporates, and Aviation—with dedicated placement support.",
    icon: Users,
  },
];
