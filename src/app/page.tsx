import { Hero } from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";
import { Doctors } from "@/components/sections/Doctors";
import { Advantages } from "@/components/sections/Advantages";
import { Reviews } from "@/components/sections/Reviews";
import { BeforeAfter } from "@/components/sections/BeforeAfter";
import { TreatmentSteps } from "@/components/sections/TreatmentSteps";
import { FAQ } from "@/components/sections/FAQ";
import { Contacts } from "@/components/sections/Contacts";
import { AboutProject } from "@/components/sections/AboutProject";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Services />
      <Advantages />
      <Doctors />
      <BeforeAfter />
      <TreatmentSteps />
      <Reviews />
      <FAQ />
      <Contacts />
      <AboutProject />
    </>
  );
}
