import { useEffect, useRef, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Experience from './components/Experience';
import ProjectPreview from './components/ProjectPreview';
import Projects from './components/Projects';
import CreativeMotionLab from './components/CreativeMotionLab';
import Contact from './components/Contact';
import ProjectDetail from './components/ProjectDetail';
import CustomCursor from './components/CustomCursor';
import { useStickyHeight } from './useStickyHeight';
import { useTransitionScroll } from './useTransitionScroll';

export default function App() {
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const works = useRef<HTMLDivElement>(null);
  const labTrack = useRef<HTMLDivElement>(null);
  useStickyHeight(works, !selectedProjectId);
  useTransitionScroll(!selectedProjectId);

  useEffect(() => {
    const target = document.getElementById(window.location.hash.slice(1));
    target?.scrollIntoView({ behavior: 'instant' });
  }, []);

  const handleBackToWorks = () => {
    setSelectedProjectId(null);
    setTimeout(() => {
      const el = document.getElementById('projects');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }, 50);
  };

  const handleNavSection = (sectionId?: string) => {
    setSelectedProjectId(null);
    setTimeout(() => {
      if (sectionId) {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
          return;
        }
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 50);
  };

  return (
    <div className="bg-black min-h-screen overflow-x-clip text-zinc-100 selection:bg-accent/30 selection:text-violet-200">
      {/* Sleek Dynamic Custom Trailing Cursor */}
      <CustomCursor />

      <div className="relative z-10 flex flex-col min-h-screen">
        {/* Navigation Bar */}
        <Navbar 
          onBrandClick={() => handleNavSection()}
          onNavigate={(targetId) => handleNavSection(targetId)} 
        />

        {selectedProjectId ? (
          <div className="pt-20">
            <ProjectDetail 
              projectId={selectedProjectId} 
              onBack={handleBackToWorks} 
            />
          </div>
        ) : (
          <>
            <div className="intro-stack">
              <div className="intro-hero"><Hero /></div>
              <Experience />
            </div>

            <div className="gallery-lab-stack">
              <div ref={works} className="works-stack">
                <ProjectPreview />
                <Projects
                  onSelectProject={(id) => {
                    window.scrollTo(0, 0);
                    setSelectedProjectId(id);
                  }}
                />
              </div>

              <div ref={labTrack} className="lab-outro">
                <CreativeMotionLab entryTrack={labTrack} />
                <Contact />
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
