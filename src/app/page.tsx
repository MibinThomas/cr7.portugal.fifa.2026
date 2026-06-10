import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import OverviewSection from '@/components/OverviewSection';
import CR7Hero from '@/components/CR7Hero';
import CR7Journey from '@/components/CR7Journey';
import SquadSection from '@/components/SquadSection';
import FormationSection from '@/components/FormationSection';
import FixturesSection from '@/components/FixturesSection';
import AchievementsSection from '@/components/AchievementsSection';
import GallerySection from '@/components/GallerySection';
import FanZone from '@/components/FanZone';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      {/* Navigation Header */}
      <Navbar />

      {/* Main Content Sections */}
      <main className="flex-1 bg-navy-dark">
        {/* Hero Landing Banner */}
        <Hero />

        {/* Overview & Team Stats Section */}
        <OverviewSection />

        {/* CR7 Main Hero Segment */}
        <CR7Hero />

        {/* CR7 Journey Storytelling Timeline Section */}
        <CR7Journey />

        {/* Squad Members Directory Section */}
        <SquadSection />

        {/* Interactive Pitch Layout (Tactical Formation) */}
        <FormationSection />

        {/* Upcoming and Completed Fixtures Section */}
        <FixturesSection />

        {/* Legacy Honours and Historical achievements Section */}
        <AchievementsSection />

        {/* Team Activity and Press Photo Gallery Section */}
        <GallerySection />

        {/* Community MotM Poll and Newsletter Signup Section */}
        <FanZone />
      </main>

      {/* Campaign Footer */}
      <Footer />
    </>
  );
}
