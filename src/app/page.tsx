import Header from '@/components/landing/header';
import Hero from '@/components/landing/hero';
import VisionMission from '@/components/landing/vision-mission';
import CorePillars from '@/components/landing/core-pillars';
import Offerings from '@/components/landing/offerings';
import EmailCapture from '@/components/landing/email-capture';
import Footer from '@/components/landing/footer';

export default function Home() {
  return (
    <div className="flex min-h-dvh flex-col bg-background text-foreground">
      <Header />
      <main className="flex-1">
        <Hero />
        <VisionMission />
        <CorePillars />
        <Offerings />
        <EmailCapture />
      </main>
      <Footer />
    </div>
  );
}
