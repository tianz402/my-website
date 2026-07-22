import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProjectSection from './components/ProjectSection';
import AboutSection from './components/AboutSection';

export default function App() {
  return (
    <>
      <Navbar />
      <div id="home" className="scroll-mt-14 md:scroll-mt-16">
        <Hero />
      </div>
      <section
        id="projects"
        className="min-h-screen bg-gray-50 dark:bg-gray-900 scroll-mt-14 md:scroll-mt-16"
        aria-label="项目展示"
      >
        <ProjectSection />
      </section>
      <section
        id="about"
        className="min-h-screen bg-white dark:bg-gray-950 scroll-mt-14 md:scroll-mt-16"
        aria-label="关于我"
      >
        <AboutSection />
      </section>
      <section
        id="contact"
        className="min-h-screen bg-white dark:bg-gray-950 scroll-mt-14 md:scroll-mt-16"
        aria-label="联系我"
      />
    </>
  );
}
