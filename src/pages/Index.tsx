import Header from "@/components/Header";
import ExploreSection from "@/components/ExploreSection";
import DestinationsSection from "@/components/DestinationsSection";
import FestivalsSection from "@/components/FestivalsSection";
import TipsAndContactSection from "@/components/TipsAndContactSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <ExploreSection />
      <DestinationsSection />
      <FestivalsSection />
      <TipsAndContactSection />
      <Footer />
    </div>
  );
};

export default Index;
