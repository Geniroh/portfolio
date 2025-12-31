import ValueProps from "../components/ValueProps";
import Skills from "../components/Skills";
import Process from "../components/Process";
import Projects from "../components/Projects";
import Certifications from "../components/Certifications";
import CTA from "../components/CTA";
import AnimatedIntro from "@/components/AnimatedIntro";
import Hero from "@/components/Hero";

export default function Home() {
  return (
    <AnimatedIntro
      primaryLines={[
        "Hi there 👋",
        "My name is Chibuzor.",
        "I help turn ideas into reliable digital products.",
        "From concept → system design → deployment.",
        "Let's get started",
      ]}
      secondaryLines={[
        "Welcome back 👋",
        "Ready to build something great?",
        "Let's continue...",
      ]}
      lineDelay={2500}
      storageKey="hasSeenMainAnimation"
    >
      <main className="flex flex-col">
        <Hero />
        <ValueProps />
        <Skills />
        <Process />
        <Projects />
        <Certifications />
        <CTA />
      </main>
    </AnimatedIntro>
  );
}
