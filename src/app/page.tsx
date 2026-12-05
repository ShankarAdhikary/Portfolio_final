import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Education from "@/components/Education";
import Certifications from "@/components/Certifications";
import TryHackMe from "@/components/TryHackMe";
import Contact from "@/components/Contact";
import Blog from "@/components/Blog";
import Header from "@/components/Header";
import BackToTop from "@/components/BackToTop";
import Preloader from "@/components/Preloader";
import { PageTransition } from "@/components/PageTransition";
import ScrollProgress from "@/components/ScrollProgress";

export default function Home() {
  return (
    <>
      <Preloader />
      <PageTransition>
        <ScrollProgress />
        <main id="main-content" className="min-h-screen bg-background text-white selection:bg-primary/30">
          <Header />
          <Hero />
          <About />
          <Projects />
          <Experience />
          <Skills />
          <TryHackMe />
          <Education />
          <Certifications />
          <Blog />
          <Contact />
          <BackToTop />
        </main>
      </PageTransition>
    </>
  );
}
