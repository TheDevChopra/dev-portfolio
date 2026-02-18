import { Hero } from "@/sections/Hero";
import { Philosophy } from "@/sections/Philosophy";
import { OperatingStack } from "@/sections/OperatingStack";
import { SelectedWork } from "@/sections/SelectedWork";
import { SystemsThinking } from "@/sections/SystemsThinking";
import { Growth } from "@/sections/Growth";
import { FounderFit } from "@/sections/FounderFit";
import { About } from "@/sections/About";
import { CallToAction } from "@/sections/CallToAction";
import { Footer } from "@/components/layout/Footer";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col bg-black text-white">
      <Hero />
      <Philosophy />
      <OperatingStack />
      <SelectedWork />
      <SystemsThinking />
      <Growth />
      <FounderFit />
      <About />
      <CallToAction />
      <Footer />
    </main>
  );
}
