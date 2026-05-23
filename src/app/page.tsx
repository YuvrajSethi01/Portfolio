import Hero from "@/components/Hero";
import AboutSection from "@/components/AboutSection";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col bg-[#0A0D14]">
      <Hero />
      <AboutSection />
    </main>
  );
}
