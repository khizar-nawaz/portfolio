import { Navbar } from "@/sections/Navbar";
import { Hero } from "@/sections/Hero";
import { TechStack } from "@/sections/TechStack";
import { TechnicalArsenal } from "@/sections/TechnicalArsenal";
import { Process } from "@/sections/Process";
import { Projects } from "@/sections/Projects";
import { Experience } from "@/sections/Experience";
import { Contact } from "@/sections/Contact";
import { Footer } from "@/sections/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <TechStack />
        <TechnicalArsenal />
        <Process />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
