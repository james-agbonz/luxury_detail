import HeroSlider from '@/components/HeroSlider';
import ServiceCards from '@/components/ServiceCards';
import HowItWorks from '@/components/HowItWorks';
import Locations from '@/components/Locations';
import EmailCapture from '@/components/EmailCapture';
import Footer from '@/components/Footer';
import LanguageToggle from '@/components/LanguageToggle';
import AssistantBot from '@/components/AssistantBot';

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <LanguageToggle />
      <HeroSlider />
      <ServiceCards />
      <HowItWorks />
      <Locations />
      <EmailCapture />
      <Footer />
      <AssistantBot />
    </main>
  );
}
