import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type MouseEvent,
  type ReactNode,
} from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  FaBars,
  FaBriefcase,
  FaChevronDown,
  FaCode,
  FaCube,
  FaEnvelope,
  FaGraduationCap,
  FaMoon,
  FaSun,
  FaTimes,
  FaTools,
  FaUser,
} from 'react-icons/fa';
import { useLocation } from 'react-router-dom';

interface NavItem {
  name: string;
  label: string;
  icon: ReactNode;
}

const NAV_ITEMS: NavItem[] = [
  { name: 'about', label: 'About', icon: <FaUser /> },
  { name: 'experience', label: 'Experience', icon: <FaBriefcase /> },
  { name: 'projects', label: 'Projects', icon: <FaCode /> },
  { name: 'skills', label: 'Skills', icon: <FaTools /> },
  { name: 'education', label: 'Education', icon: <FaGraduationCap /> },
  { name: 'contact', label: 'Contact', icon: <FaEnvelope /> },
];

export interface NavbarProps {
  darkMode: boolean;
  toggleDarkMode: () => void;
  onLaunch3D?: () => void;
  webglSupported?: boolean;
}

const Navbar = ({
  darkMode,
  toggleDarkMode,
  onLaunch3D,
  webglSupported = true,
}: NavbarProps) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);
  const [showScrollIndicator, setShowScrollIndicator] = useState(true);
  const [navbarHeight, setNavbarHeight] = useState(80);
  const location = useLocation();
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const navbarRef = useRef<HTMLElement>(null);
  const scrollTimeoutRef = useRef<number | null>(null);
  const sectionRefs = useRef<Record<string, HTMLElement>>({});

  useEffect(() => {
    const updateNavbarHeight = () => {
      if (navbarRef.current) {
        setNavbarHeight(navbarRef.current.offsetHeight);
      }
    };

    updateNavbarHeight();
    window.addEventListener('resize', updateNavbarHeight);
    return () => window.removeEventListener('resize', updateNavbarHeight);
  }, [mobileMenuOpen]);

  useEffect(() => {
    NAV_ITEMS.forEach((item) => {
      const element = document.getElementById(item.name);
      if (element) {
        sectionRefs.current[item.name] = element;
      }
    });
  }, []);

  useEffect(() => {
    const observerOptions: IntersectionObserverInit = {
      root: null,
      rootMargin: `-${navbarHeight}px 0px -70% 0px`,
      threshold: 0.1,
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const sectionId = entry.target.id;
          setActiveSection(sectionId);
          window.history.replaceState(null, '', `#${sectionId}`);
        }
      });
    };

    const observer = new IntersectionObserver(
      observerCallback,
      observerOptions,
    );

    Object.values(sectionRefs.current).forEach((section) => {
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, [navbarHeight]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      setShowScrollIndicator(window.scrollY < 100);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = useCallback(
    (sectionId: string, isInitialLoad = false) => {
      if (scrollTimeoutRef.current !== null) {
        window.clearTimeout(scrollTimeoutRef.current);
      }

      const element = document.getElementById(sectionId);
      if (element) {
        let offset = navbarHeight;

        if (window.innerWidth < 1024 && mobileMenuOpen) {
          offset += 50;
        }

        const elementPosition = element.getBoundingClientRect().top;
        const currentScrollPosition =
          window.pageYOffset || document.documentElement.scrollTop;
        const targetPosition = elementPosition + currentScrollPosition - offset;

        const startPosition = currentScrollPosition;
        const distance = targetPosition - startPosition;
        const duration = 600;
        let startTime: number | null = null;

        const animateScroll = (currentTime: number) => {
          if (startTime === null) startTime = currentTime;
          const timeElapsed = currentTime - startTime;
          const progress = Math.min(timeElapsed / duration, 1);

          const easeInOutCubic = (t: number) =>
            t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

          const easeProgress = easeInOutCubic(progress);
          window.scrollTo(0, startPosition + distance * easeProgress);

          if (timeElapsed < duration) {
            requestAnimationFrame(animateScroll);
          } else {
            window.scrollTo(0, targetPosition);
          }
        };

        requestAnimationFrame(animateScroll);

        setActiveSection(sectionId);

        if (!isInitialLoad) {
          window.history.replaceState(null, '', `#${sectionId}`);
        }

        if (mobileMenuOpen) {
          scrollTimeoutRef.current = window.setTimeout(() => {
            setMobileMenuOpen(false);
          }, 300);
        }
      }
    },
    [mobileMenuOpen, navbarHeight],
  );

  useEffect(() => {
    if (location.hash) {
      const sectionId = location.hash.replace('#', '');
      const timer = window.setTimeout(() => {
        scrollToSection(sectionId, true);
      }, 300);
      return () => window.clearTimeout(timer);
    }
    return undefined;
  }, [location, scrollToSection]);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
    setActiveSection('');
    window.history.replaceState(null, '', '#');
    setMobileMenuOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (event: globalThis.MouseEvent | TouchEvent) => {
      const target = event.target;
      if (!(target instanceof Node)) return;
      if (mobileMenuRef.current && !mobileMenuRef.current.contains(target)) {
        const menuButton = document.querySelector('[data-menu-button]');
        if (!menuButton || !menuButton.contains(target)) {
          setMobileMenuOpen(false);
        }
      }
    };

    if (mobileMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('touchstart', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
    };
  }, [mobileMenuOpen]);

  const handleMobileNavClick = (sectionId: string) => {
    scrollToSection(sectionId);
  };

  const handleDesktopNavClick = (
    e: MouseEvent<HTMLAnchorElement>,
    sectionId: string,
  ) => {
    e.preventDefault();
    scrollToSection(sectionId);
  };

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : 'unset';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    return () => {
      if (scrollTimeoutRef.current !== null) {
        window.clearTimeout(scrollTimeoutRef.current);
      }
    };
  }, []);

  return (
    <>
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: scrolled ? 1 : 0 }}
        className="fixed top-0 left-0 right-0 h-0.5 z-50 origin-left"
        style={{
          background: darkMode
            ? 'linear-gradient(90deg, #f97316, #fb923c, #f59e0b)'
            : 'linear-gradient(90deg, #f59e0b, #fbbf24, #f97316)',
        }}
      />

      <motion.nav
        ref={navbarRef}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: 'spring', stiffness: 100, damping: 20 }}
        className={`fixed w-full z-40 transition-all duration-300 ${
          scrolled
            ? darkMode
              ? 'bg-zinc-900/95 backdrop-blur-xl shadow-2xl border-b border-zinc-800'
              : 'bg-white/95 backdrop-blur-xl shadow-xl border-b border-zinc-100'
            : 'bg-transparent'
        }`}
      >
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between gap-2 sm:gap-4">
            {/* Logo */}
            <motion.div
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="relative group shrink-0 cursor-pointer"
              onClick={scrollToTop}
            >
              <div
                className={`absolute inset-0 rounded-2xl blur-xl transition-opacity duration-300 ${
                  darkMode ? 'bg-orange-500/30' : 'bg-orange-500/20'
                } group-hover:opacity-100 opacity-0`}
              />
              <div
                className={`relative flex h-10 items-center gap-2 whitespace-nowrap rounded-xl px-3.5 font-bold text-base sm:px-4 ${
                  darkMode
                    ? 'bg-zinc-800/80 text-white border border-zinc-700'
                    : 'bg-white/90 text-zinc-900 border border-zinc-200'
                } backdrop-blur-sm shadow-md hover:shadow-lg transition-shadow`}
              >
                <span
                  className={`text-sm font-mono sm:text-base ${
                    darkMode ? 'text-green-400' : 'text-green-600'
                  }`}
                >
                  $~/
                </span>
                <span className="hidden sm:inline-block font-mono tracking-tight">
                  Prabhanjan
                </span>
                <span
                  className={`text-[10px] font-mono px-2 py-0.5 rounded-md ${
                    darkMode
                      ? 'bg-orange-500/20 text-orange-300 border border-orange-500/30'
                      : 'bg-orange-50 text-orange-600 border border-orange-200'
                  }`}
                >
                  Dev
                </span>
              </div>
            </motion.div>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-0.5 xl:gap-1.5">
              {NAV_ITEMS.map((item, index) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  onMouseEnter={() => setHoveredItem(item.name)}
                  onMouseLeave={() => setHoveredItem(null)}
                  className="relative"
                >
                  <a
                    href={`#${item.name}`}
                    onClick={(e) => handleDesktopNavClick(e, item.name)}
                    className={`relative inline-flex h-10 items-center gap-1 xl:gap-1.5 whitespace-nowrap rounded-xl border px-2 xl:px-3.5 text-xs xl:text-sm font-mono font-medium transition-all duration-300 ${
                      activeSection === item.name
                        ? darkMode
                          ? 'text-orange-300 bg-orange-500/10 border-orange-500/30'
                          : 'text-orange-600 bg-orange-50 border-orange-200'
                        : darkMode
                          ? 'border-transparent text-zinc-300 hover:text-white hover:bg-zinc-800/50'
                          : 'border-transparent text-zinc-600 hover:text-zinc-900 hover:bg-orange-50'
                    }`}
                  >
                    <span
                      className={`text-[11px] xl:text-xs ${
                        darkMode ? 'text-green-400' : 'text-green-600'
                      }`}
                    >
                      $~/
                    </span>
                    {item.label}

                    {activeSection === item.name && (
                      <motion.div
                        layoutId="activeIndicator"
                        className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-6 h-0.5 rounded-full bg-gradient-to-r from-orange-500 to-rose-500"
                      />
                    )}
                  </a>

                  {hoveredItem === item.name && (
                    <motion.div
                      layoutId="hoverEffect"
                      className="absolute inset-0 rounded-xl -z-10 bg-gradient-to-r from-orange-500/5 to-rose-500/5"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                    />
                  )}
                </motion.div>
              ))}

              <div
                aria-hidden="true"
                className={`mx-1 xl:mx-1.5 h-5 w-px shrink-0 ${
                  darkMode ? 'bg-zinc-800' : 'bg-zinc-200'
                }`}
              />

              {/* Launch 3D World Button */}
              {onLaunch3D && (
                <motion.button
                  type="button"
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.35 }}
                  whileHover={{ y: -1, scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={onLaunch3D}
                  title={
                    webglSupported
                      ? 'Launch Interactive 3D World'
                      : 'WebGL is required for 3D World'
                  }
                  className="inline-flex h-8 shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border border-orange-400/40 bg-gradient-to-r from-orange-500 to-rose-500 px-2.5 xl:px-3 py-1 font-mono text-xs font-semibold leading-none text-white shadow-md shadow-orange-500/30 transition-all hover:from-orange-400 hover:to-rose-500 hover:shadow-lg hover:shadow-orange-500/45"
                >
                  <FaCube className="h-3 w-3 shrink-0" />
                  <span>3D World</span>
                </motion.button>
              )}

              {/* Theme Toggle */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 }}
                className="relative ml-1.5 shrink-0"
              >
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.06 }}
                  whileTap={{ scale: 0.94 }}
                  onClick={toggleDarkMode}
                  aria-label="Toggle color theme"
                  title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
                  className={`relative inline-flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl border font-mono text-sm transition-all ${
                    darkMode
                      ? 'bg-zinc-800/80 text-orange-300 border-zinc-700 hover:border-orange-500/50'
                      : 'bg-white text-orange-600 border-zinc-200 hover:border-orange-400'
                  } shadow-md hover:shadow-lg`}
                >
                  <motion.span
                    key={darkMode ? 'sun' : 'moon'}
                    initial={{ rotate: -45, scale: 0.8, opacity: 0 }}
                    animate={{ rotate: 0, scale: 1, opacity: 1 }}
                    transition={{ duration: 0.2 }}
                    className="relative z-10 flex items-center justify-center"
                  >
                    {darkMode ? <FaSun /> : <FaMoon />}
                  </motion.span>
                </motion.button>
              </motion.div>
            </div>

            {/* Mobile Menu Button */}
            <div className="lg:hidden flex shrink-0 items-center gap-2">
              {onLaunch3D && (
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onLaunch3D();
                  }}
                  aria-label="Launch 3D World"
                  className="inline-flex h-8 shrink-0 items-center justify-center gap-1 whitespace-nowrap rounded-xl border border-orange-400/40 bg-gradient-to-r from-orange-500 to-rose-500 px-2.5 sm:px-3 py-1 font-mono text-xs font-semibold leading-none text-white shadow-md shadow-orange-500/30 transition-all hover:from-orange-400 hover:to-rose-500 hover:shadow-lg hover:shadow-orange-500/45"
                >
                  <FaCube className="h-3 w-3 shrink-0" />
                  <span className="sm:hidden">3D</span>
                  <span className="hidden sm:inline">3D World</span>
                </motion.button>
              )}

              <motion.button
                type="button"
                whileTap={{ scale: 0.92 }}
                onClick={toggleDarkMode}
                aria-label="Toggle color theme"
                className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border text-sm font-mono ${
                  darkMode
                    ? 'bg-zinc-800/80 text-orange-300 border-zinc-700'
                    : 'bg-white text-orange-600 border-zinc-200'
                }`}
              >
                {darkMode ? <FaSun /> : <FaMoon />}
              </motion.button>

              <motion.button
                type="button"
                data-menu-button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.92 }}
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                className={`relative inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border text-sm font-mono ${
                  darkMode
                    ? 'bg-zinc-800/80 text-white border-zinc-700 hover:border-orange-500/50'
                    : 'bg-white text-zinc-800 border-zinc-200 hover:border-orange-400'
                }`}
              >
                {mobileMenuOpen ? <FaTimes /> : <FaBars />}
                {!mobileMenuOpen && (
                  <motion.div
                    animate={{
                      scale: [1, 1.2, 1],
                      opacity: [0.5, 1, 0.5],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      repeatType: 'loop',
                    }}
                    className={`absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full ${
                      darkMode ? 'bg-orange-400' : 'bg-orange-500'
                    }`}
                  />
                )}
              </motion.button>
            </div>
          </div>

          {/* Mobile Menu */}
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                ref={mobileMenuRef}
                initial={{ opacity: 0, height: 0, marginTop: 0 }}
                animate={{ opacity: 1, height: 'auto', marginTop: 12 }}
                exit={{ opacity: 0, height: 0, marginTop: 0 }}
                transition={{ duration: 0.3 }}
                className={`lg:hidden rounded-2xl overflow-hidden border ${
                  darkMode
                    ? 'bg-zinc-900/95 backdrop-blur-xl border-zinc-800'
                    : 'bg-white/95 backdrop-blur-xl border-zinc-200'
                } shadow-2xl`}
              >
                <div className="p-3 space-y-1">
                  {NAV_ITEMS.map((item, index) => (
                    <motion.button
                      key={item.name}
                      type="button"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleMobileNavClick(item.name)}
                      className={`flex items-center gap-3 w-full px-4 py-3.5 rounded-xl text-left font-mono text-sm transition-all ${
                        activeSection === item.name
                          ? darkMode
                            ? 'bg-gradient-to-r from-orange-500/10 to-rose-500/10 text-orange-300 border border-orange-500/30'
                            : 'bg-gradient-to-r from-orange-50 to-rose-50 text-orange-600 border border-orange-200'
                          : darkMode
                            ? 'text-zinc-300 hover:bg-zinc-800/50'
                            : 'text-zinc-600 hover:bg-orange-50'
                      }`}
                    >
                      <span
                        className={`text-xs ${
                          activeSection === item.name
                            ? darkMode
                              ? 'text-orange-400'
                              : 'text-orange-600'
                            : darkMode
                              ? 'text-zinc-400'
                              : 'text-zinc-500'
                        }`}
                      >
                        $~/
                      </span>
                      <span
                        className={`text-base ${
                          activeSection === item.name
                            ? darkMode
                              ? 'text-orange-400'
                              : 'text-orange-600'
                            : darkMode
                              ? 'text-zinc-400'
                              : 'text-zinc-500'
                        }`}
                      >
                        {item.icon}
                      </span>
                      <span className="flex-1 text-left">{item.label}</span>
                      {activeSection === item.name && (
                        <motion.div
                          layoutId="mobileActive"
                          className={`ml-auto w-1.5 h-1.5 rounded-full ${
                            darkMode ? 'bg-orange-400' : 'bg-orange-500'
                          }`}
                        />
                      )}
                    </motion.button>
                  ))}

                  {onLaunch3D && (
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.98 }}
                      onClick={() => {
                        setMobileMenuOpen(false);
                        onLaunch3D();
                      }}
                      className="mt-2 flex h-10 items-center justify-center gap-2 w-full px-3 py-2 rounded-xl border border-orange-400/40 font-mono text-xs sm:text-sm font-semibold text-white bg-gradient-to-r from-orange-500 to-rose-500 shadow-lg shadow-orange-500/30 transition-all hover:shadow-xl hover:shadow-orange-500/40"
                    >
                      <FaCube className="h-3.5 w-3.5 shrink-0" />
                      <span>Launch 3D World</span>
                    </motion.button>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.nav>

      {/* Scroll Down Indicator */}
      <AnimatePresence>
        {showScrollIndicator && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed bottom-8 left-1/2 -translate-x-1/2 z-30 hidden md:block"
          >
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className={`flex flex-col items-center gap-1.5 ${
                darkMode ? 'text-orange-400' : 'text-orange-600'
              }`}
            >
              <span className="text-[10px] font-mono uppercase tracking-wider opacity-60">
                Scroll
              </span>
              <FaChevronDown className="text-sm" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Back to Top Button */}
      <AnimatePresence>
        {scrolled && (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={scrollToTop}
            aria-label="Scroll to top"
            className="fixed bottom-8 right-8 z-30 p-3.5 rounded-2xl shadow-xl font-mono bg-gradient-to-r from-orange-500 to-rose-500 text-white border border-orange-500/30 hover:shadow-orange-500/30 transition-shadow"
          >
            <FaChevronDown className="rotate-180 text-sm" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
