import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Experience from './components/Experience';
import ProjectPreview from './components/ProjectPreview';
import Projects from './components/Projects';
import Advantages from './components/Advantages';
import CreativeMotionLab from './components/CreativeMotionLab';
import Contact from './components/Contact';
import ProjectDetail from './components/ProjectDetail';
import CustomCursor from './components/CustomCursor';

export default function App() {
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);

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
    <div className="bg-[#050508] min-h-screen text-zinc-100 selection:bg-[#0038FF]/30 selection:text-blue-200">
      {/* Sleek Dynamic Custom Trailing Cursor */}
      <CustomCursor />

      {/* Dynamic top-level gradient glow behind entire layout */}
      <div className="fixed top-0 left-0 w-full h-full radial-dark-glow pointer-events-none z-0" />
      
      {/* Background Grid Pattern Overlay */}
      <div className="fixed inset-0 bg-[linear-gradient(rgba(255,255,255,0.007)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.007)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none z-0" />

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
            {/* Home Hero Section */}
            <Hero />

            {/* Experience Section */}
            <Experience />

            {/* Project Preview Section */}
            <ProjectPreview />

            {/* Selected Projects */}
            <Projects 
              onSelectProject={(id) => {
                window.scrollTo(0, 0);
                setSelectedProjectId(id);
              }} 
            />

            {/* Personal Advantages */}
            <Advantages />

            {/* Creative Motion Lab (The 5 HTML template containers) */}
            <CreativeMotionLab />

            {/* Contact/Footer Ending Block */}
            <Contact />
          </>
        )}
      </div>
    </div>
  );
}
