import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { Gallery } from "@/components/Gallery";
import { Hero } from "@/components/Hero";
import { Lineups } from "@/components/Lineups";
import { Marquee } from "@/components/Marquee";
import { Members } from "@/components/Members";
import { Music } from "@/components/Music";
import { Nav } from "@/components/Nav";
import { Setlist } from "@/components/Setlist";
import { Testimonial } from "@/components/Testimonial";
import { Videos } from "@/components/Videos";

export default function Home() {
  return (
    <>
      <Nav />
      <main className="flex-1">
        <Hero />
        <Marquee />
        <About />
        <Music />
        <Videos />
        <Gallery />
        <Testimonial />
        <Members />
        <Lineups />
        <Setlist />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
