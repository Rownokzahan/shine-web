import SiteFooter from "./components/layout/SiteFooter";
import SiteHeader from "./components/layout/SiteHeader";
import UtilityBar from "./components/layout/UtilityBar";
import AboutSection from "./components/sections/AboutSection";
import EnquirySection from "./components/sections/EnquirySection";
import HeroSection from "./components/sections/HeroSection";
import ProgrammesSection from "./components/sections/ProgrammesSection";
import RecognitionSection from "./components/sections/RecognitionSection";
import TeamSection from "./components/sections/TeamSection";
import WhyChooseSection from "./components/sections/WhyChooseSection";
import EnquiryProvider from "./conext/EnquiryProvider";

const App = () => {
  return (
    <div className="min-h-screen bg-white text-[#1E293B] font-sans antialiased selection:bg-primary selection:text-white overflow-x-hidden">
      <UtilityBar />
      <SiteHeader />

      <main>
        <EnquiryProvider>
          <HeroSection />
          <ProgrammesSection />
          <AboutSection />
          <WhyChooseSection />
          <RecognitionSection />
          <TeamSection />
          <EnquirySection />
        </EnquiryProvider>
      </main>

      <SiteFooter />
    </div>
  );
};

export default App;
