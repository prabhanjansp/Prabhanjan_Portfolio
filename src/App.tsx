import { Suspense, lazy, useEffect, useState } from 'react';
import Navbar from '@/components/Navbar';
import { useWebGLSupport } from '@/hooks';
import { usePortfolioStore } from '@/store/usePortfolioStore';
import { ambientMusic } from '@/utils/ambientMusic';

const About = lazy(() => import('@/components/About'));
const Experience = lazy(() => import('@/components/Experience'));
const Projects = lazy(() => import('@/components/Projects'));
const Skills = lazy(() => import('@/components/Skills'));
const Education = lazy(() => import('@/components/Education'));
const Contact = lazy(() => import('@/components/Contact'));
const World3DExperience = lazy(
  () => import('@/components/world3d/World3DExperience'),
);

function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [webglWarning, setWebglWarning] = useState(false);

  const webgl = useWebGLSupport();
  const mode = usePortfolioStore((state) => state.mode);
  const setMode = usePortfolioStore((state) => state.setMode);

  const toggleDarkMode = () => {
    setDarkMode((prev) => !prev);
  };

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('view') === '3d' && webgl.supported) {
      setMode('3d');
    }
  }, [webgl.supported, setMode]);

  const handleLaunch3D = () => {
    if (!webgl.supported) {
      setWebglWarning(true);
      window.setTimeout(() => setWebglWarning(false), 4500);
      return;
    }
    setWebglWarning(false);
    ambientMusic.unlock();
    setMode('3d');
  };

  if (mode === '3d' && webgl.supported) {
    return (
      <Suspense
        fallback={
          <div className="flex h-[100dvh] w-screen flex-col items-center justify-center bg-zinc-950 text-zinc-200">
            <div className="h-10 w-10 animate-spin rounded-full border-2 border-zinc-700 border-t-orange-500" />
            <p className="mt-4 font-mono text-sm font-medium text-zinc-300">
              Loading 3D Portfolio World...
            </p>
          </div>
        }
      >
        <World3DExperience />
      </Suspense>
    );
  }

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        darkMode ? 'bg-zinc-900 text-zinc-100' : 'bg-zinc-50 text-zinc-900'
      }`}
    >
      <Navbar
        darkMode={darkMode}
        toggleDarkMode={toggleDarkMode}
        onLaunch3D={handleLaunch3D}
        webglSupported={webgl.supported}
      />

      {webglWarning && (
        <div
          role="status"
          className="fixed top-20 right-4 z-50 max-w-sm rounded-2xl border border-orange-500/40 bg-zinc-900/95 px-4 py-3 font-mono text-xs text-zinc-200 shadow-2xl backdrop-blur-md"
        >
          WebGL is unavailable on this browser or device. Staying in classic 2D
          portfolio mode.
        </div>
      )}

      <main className="container mx-auto px-4 pt-24">
        <Suspense
          fallback={
            <div className="flex justify-center items-center py-20 text-sm opacity-70">
              Loading content...
            </div>
          }
        >
          <About darkMode={darkMode} id="about" />
          <Experience darkMode={darkMode} id="experience" />
          <Projects darkMode={darkMode} id="projects" />
          <Skills darkMode={darkMode} id="skills" />
          <Education darkMode={darkMode} id="education" />
          <Contact darkMode={darkMode} id="contact" />
        </Suspense>
      </main>
    </div>
  );
}

export default App;
