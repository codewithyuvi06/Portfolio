import { MotionConfig } from "framer-motion";
import { MainLayout } from "./layouts/MainLayout";
import { About } from "./sections/About";
import { Contact } from "./sections/Contact";
import { Experience } from "./sections/Experience";
import { Exploring } from "./sections/Exploring";
import { Hero } from "./sections/Hero";
import { Projects } from "./sections/Projects";
import { Skills } from "./sections/Skills";

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <MainLayout>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Exploring />
        <Contact />
      </MainLayout>
    </MotionConfig>
  );
}
