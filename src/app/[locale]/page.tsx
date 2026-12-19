import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Classes } from "@/components/sections/Classes";
import { Benefits } from "@/components/sections/Benefits";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { Contact } from "@/components/sections/Contact";
import { Gallery } from "@/components/sections/Gallery";

/** 1:1 Wix Fitness Studio (wh-1057) landing composition. */
export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Classes limit={3} minimal />
      <Benefits />
      <CtaBanner />
      <Contact />
      <Gallery />
    </>
  );
}
