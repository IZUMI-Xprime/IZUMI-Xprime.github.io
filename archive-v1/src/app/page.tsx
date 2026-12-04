import { Hero } from "@/components/hero/Hero";
import { CareerConstellation3D } from "@/components/three/CareerConstellation3D";
import { About } from "@/components/about/About";
import { Skills } from "@/components/skills/Skills";
import { Projects } from "@/components/projects/Projects";
import { Workflow } from "@/components/workflow/Workflow";
import { Experience, Education } from "@/components/background/Background";
import { GithubSection } from "@/components/github/Github";
import { Contact } from "@/components/contact/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <CareerConstellation3D />
      <About />
      <Skills />
      <Projects />
      <Workflow />
      <Experience />
      <Education />
      <GithubSection />
      <Contact />
    </>
  );
}
