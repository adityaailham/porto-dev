import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Expertise } from "@/components/Expertise";
import { Projects } from "@/components/Projects";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex flex-1 flex-col gap-20 sm:gap-28 md:gap-32 pt-24 sm:pt-32 md:pt-36 pb-16 sm:pb-24">
        <Hero />
        <Expertise />
        <Projects />
      </main>
      <Footer />
    </div>
  );
}
