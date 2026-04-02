import TopBar from './components/TopBar';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ImpactSection from './components/ImpactSection';
import ApproachesSection from './components/ApproachesSection';
import SustainingSection from './components/SustainingSection';
import DigitSection from './components/DigitSection';
import LatestSection from './components/LatestSection';
import SupportersSection from './components/SupportersSection';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen font-sans">
      <TopBar />
      <Navbar />
      <HeroSection />
      <ImpactSection />
      <ApproachesSection />
      <SustainingSection />
      <DigitSection />
      <LatestSection />
      <SupportersSection />
      <Footer />
    </div>
  );
}
