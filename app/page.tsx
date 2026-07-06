import Hero from "@/components/Hero";
import Collection from "@/components/Collection";
import Engineering from "@/components/Engineering";
import Technology from "@/components/Technology";
import AboutTeaser from "@/components/AboutTeaser";

export default function Home() {
  return (
    <main>
      <Hero />
      <Collection />
      <Engineering />
      <Technology />
      <AboutTeaser />
    </main>
  );
}
