import PropTypes from "prop-types";
import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaMoon,
  FaSun,
  FaBars,
  FaTimes,
  FaChevronDown,
  FaUser,
  FaBriefcase,
  FaCode,
  FaTools,
  FaGraduationCap,
  FaEnvelope,
} from "react-icons/fa";
import { useLocation } from "react-router-dom";

const Navbar = ({ darkMode, toggleDarkMode }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [hoveredItem, setHoveredItem] = useState(null);
  const [showScrollIndicator, setShowScrollIndicator] = useState(true);
  const [navbarHeight, setNavbarHeight] = useState(80);
  const location = useLocation();
  const mobileMenuRef = useRef(null);
  const navbarRef = useRef(null);
  const scrollTimeoutRef = useRef(null);
  const sectionRefs = useRef({});

  const navItems = [
    { name: "about", label: "About", icon: <FaUser /> },
    { name: "experience", label: "Experience", icon: <FaBriefcase /> },
    { name: "projects", label: "Projects", icon: <FaCode /> },
    { name: "skills", label: "Skills", icon: <FaTools /> },
    { name: "education", label: "Education", icon: <FaGraduationCap /> },
    { name: "contact", label: "Contact", icon: <FaEnvelope /> },
  ];

  // Calculate navbar height dynamically
  useEffect(() => {
    const updateNavbarHeight = () => {
      if (navbarRef.current) {
        const height = navbarRef.current.offsetHeight;
        setNavbarHeight(height);
      }
    };

    updateNavbarHeight();
    window.addEventListener("resize", updateNavbarHeight);

    return () => window.removeEventListener("resize", updateNavbarHeight);
  }, [mobileMenuOpen]);

  // Initialize section refs
  useEffect(() => {
    navItems.forEach((item) => {
      const element = document.getElementById(item.name);
      if (element) {
        sectionRefs.current[item.name] = element;
      }
    });
  }, []);

  // Enhanced section detection with Intersection Observer
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: `-${navbarHeight}px 0px -70% 0px`,
      threshold: 0.1,
    };

    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const sectionId = entry.target.id;
          setActiveSection(sectionId);
          window.history.replaceState(null, null, `#${sectionId}`);
        }
      });
    };

    const observer = new IntersectionObserver(
      observerCallback,
      observerOptions,
    );

    Object.values(sectionRefs.current).forEach((section) => {
      if (section) {
        observer.observe(section);
      }
    });

    return () => observer.disconnect();
  }, [navbarHeight]);

  // Handle scroll for navbar transparency and scroll indicator
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      setShowScrollIndicator(window.scrollY < 100);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Handle initial hash on page load
  useEffect(() => {
    if (location.hash) {
      const sectionId = location.hash.replace("#", "");
      setTimeout(() => {
        scrollToSection(sectionId, true);
      }, 300);
    }
  }, [location]);

  // Enhanced scroll to section function with better mobile handling
  const scrollToSection = useCallback(
    (sectionId, isInitialLoad = false) => {
      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current);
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
        let startTime = null;

        const animateScroll = (currentTime) => {
          if (!startTime) startTime = currentTime;
          const timeElapsed = currentTime - startTime;
          const progress = Math.min(timeElapsed / duration, 1);

          const easeInOutCubic = (t) => {
            return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
          };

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
          window.history.replaceState(null, null, `#${sectionId}`);
        }

        if (mobileMenuOpen) {
          scrollTimeoutRef.current = setTimeout(() => {
            setMobileMenuOpen(false);
          }, 300);
        }
      }
    },
    [mobileMenuOpen, navbarHeight],
  );

  // Scroll to top
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
    setActiveSection("");
    window.history.replaceState(null, null, "#");
    setMobileMenuOpen(false);
  };

  // Close mobile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        mobileMenuRef.current &&
        !mobileMenuRef.current.contains(event.target)
      ) {
        const menuButton = document.querySelector("[data-menu-button]");
        if (!menuButton || !menuButton.contains(event.target)) {
          setMobileMenuOpen(false);
        }
      }
    };

    if (mobileMenuOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      document.addEventListener("touchstart", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("touchstart", handleClickOutside);
    };
  }, [mobileMenuOpen]);

  // Handle mobile nav click
  const handleMobileNavClick = (sectionId) => {
    scrollToSection(sectionId);
  };

  // Handle desktop nav click
  const handleDesktopNavClick = (e, sectionId) => {
    e.preventDefault();
    scrollToSection(sectionId);
  };

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [mobileMenuOpen]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current);
      }
    };
  }, []);

  return (
    <>
      {/* Scroll Progress Indicator */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: scrolled ? 1 : 0 }}
        className="fixed top-0 left-0 right-0 h-0.5 z-50 origin-left"
        style={{
          background: darkMode
            ? "linear-gradient(90deg, #f97316, #fb923c, #f59e0b)"
            : "linear-gradient(90deg, #f59e0b, #fbbf24, #f97316)",
        }}
      />

      {/* Main Navbar */}
      <motion.nav
        ref={navbarRef}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 100, damping: 20 }}
        className={`fixed w-full z-40 transition-all duration-300 ${
          scrolled
            ? darkMode
              ? "bg-zinc-900/95 backdrop-blur-xl shadow-2xl border-b border-zinc-800"
              : "bg-white/95 backdrop-blur-xl shadow-xl border-b border-zinc-100"
            : "bg-transparent"
        }`}
      >
        <div className="container mx-auto px-4 py-3">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="relative group cursor-pointer"
              onClick={scrollToTop}
            >
              <div
                className={`absolute inset-0 rounded-2xl blur-xl transition-opacity duration-300 ${
                  darkMode ? "bg-orange-500/30" : "bg-orange-500/20"
                } group-hover:opacity-100 opacity-0`}
              />
              <div
                className={`relative flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-lg ${
                  darkMode
                    ? "bg-zinc-800/80 text-white border border-zinc-700"
                    : "bg-white/90 text-zinc-900 border border-zinc-200"
                } backdrop-blur-sm shadow-md hover:shadow-lg transition-shadow`}
              >
                {/* Terminal-style prompt */}
                <span
                  className={`text-base font-mono ${
                    darkMode ? "text-green-400" : "text-green-600"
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
                      ? "bg-orange-500/20 text-orange-300 border border-orange-500/30"
                      : "bg-orange-50 text-orange-600 border border-orange-200"
                  }`}
                >
                  Dev
                </span>
              </div>
            </motion.div>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-1">
              {navItems.map((item, index) => (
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
                    className={`relative flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-mono font-medium transition-all duration-300 ${
                      activeSection === item.name
                        ? darkMode
                          ? "text-orange-300 bg-orange-500/10 border border-orange-500/30"
                          : "text-orange-600 bg-orange-50 border border-orange-200"
                        : darkMode
                          ? "text-zinc-300 hover:text-white hover:bg-zinc-800/50"
                          : "text-zinc-600 hover:text-zinc-900 hover:bg-orange-50"
                    }`}
                  >
                    <span
                      className={`text-xs ${
                        darkMode ? "text-green-400" : "text-green-600"
                      }`}
                    >
                      $~/
                    </span>
                    {item.label}

                    {/* Active indicator */}
                    {activeSection === item.name && (
                      <motion.div
                        layoutId="activeIndicator"
                        className={`absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-6 h-0.5 rounded-full ${
                          darkMode
                            ? "bg-gradient-to-r from-orange-400 to-rose-500"
                            : "bg-gradient-to-r from-orange-500 to-rose-500"
                        }`}
                      />
                    )}
                  </a>

                  {/* Hover effect */}
                  {hoveredItem === item.name && (
                    <motion.div
                      layoutId="hoverEffect"
                      className={`absolute inset-0 rounded-xl -z-10 ${
                        darkMode
                          ? "bg-gradient-to-r from-orange-500/5 to-rose-500/5"
                          : "bg-gradient-to-r from-orange-500/5 to-rose-500/5"
                      }`}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                    />
                  )}
                </motion.div>
              ))}

              {/* Theme Toggle */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 }}
                className="ml-2 relative"
              >
                <motion.button
                  whileHover={{ scale: 1.1, rotate: 180 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={toggleDarkMode}
                  className={`relative p-2.5 rounded-xl overflow-hidden font-mono text-xs transition-all ${
                    darkMode
                      ? "bg-zinc-800/80 text-orange-300 border border-zinc-700 hover:border-orange-500/50"
                      : "bg-white text-orange-600 border border-zinc-200 hover:border-orange-400"
                  } shadow-md hover:shadow-lg`}
                >
                  <div className="relative z-10 flex items-center gap-2">
                    <span className="text-[10px] font-mono opacity-50">
                      {darkMode ? "🌙" : "☀️"}
                    </span>
                    {darkMode ? <FaSun /> : <FaMoon />}
                  </div>
                  <motion.div
                    initial={false}
                    animate={{
                      scale: darkMode ? 1 : 0,
                    }}
                    className={`absolute inset-0 ${
                      darkMode
                        ? "bg-gradient-to-br from-orange-500/10 to-rose-500/10"
                        : "bg-gradient-to-br from-blue-500/10 to-indigo-500/10"
                    }`}
                  />
                </motion.button>
              </motion.div>
            </div>

            {/* Mobile Menu Button */}
            <div className="lg:hidden flex items-center gap-2">
              {/* Theme Toggle - Mobile */}
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={toggleDarkMode}
                className={`p-2.5 rounded-xl text-sm font-mono ${
                  darkMode
                    ? "bg-zinc-800/80 text-orange-300 border border-zinc-700"
                    : "bg-white text-orange-600 border border-zinc-200"
                }`}
              >
                {darkMode ? <FaSun /> : <FaMoon />}
              </motion.button>

              {/* Mobile Menu Toggle */}
              <motion.button
                data-menu-button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className={`p-2.5 rounded-xl relative font-mono ${
                  darkMode
                    ? "bg-zinc-800/80 text-white border border-zinc-700 hover:border-orange-500/50"
                    : "bg-white text-zinc-800 border border-zinc-200 hover:border-orange-400"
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
                      repeatType: "loop",
                    }}
                    className={`absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full ${
                      darkMode ? "bg-orange-400" : "bg-orange-500"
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
                animate={{ opacity: 1, height: "auto", marginTop: 12 }}
                exit={{ opacity: 0, height: 0, marginTop: 0 }}
                transition={{ duration: 0.3 }}
                className={`lg:hidden rounded-2xl overflow-hidden border ${
                  darkMode
                    ? "bg-zinc-900/95 backdrop-blur-xl border-zinc-800"
                    : "bg-white/95 backdrop-blur-xl border-zinc-200"
                } shadow-2xl`}
              >
                <div className="p-3 space-y-1">
                  {navItems.map((item, index) => (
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
                            ? "bg-gradient-to-r from-orange-500/10 to-rose-500/10 text-orange-300 border border-orange-500/30"
                            : "bg-gradient-to-r from-orange-50 to-rose-50 text-orange-600 border border-orange-200"
                          : darkMode
                            ? "text-zinc-300 hover:bg-zinc-800/50"
                            : "text-zinc-600 hover:bg-orange-50"
                      }`}
                    >
                      <span
                        className={`text-xs ${
                          activeSection === item.name
                            ? darkMode
                              ? "text-orange-400"
                              : "text-orange-600"
                            : darkMode
                              ? "text-zinc-400"
                              : "text-zinc-500"
                        }`}
                      >
                        $~/
                      </span>
                      <span
                        className={`text-base ${
                          activeSection === item.name
                            ? darkMode
                              ? "text-orange-400"
                              : "text-orange-600"
                            : darkMode
                              ? "text-zinc-400"
                              : "text-zinc-500"
                        }`}
                      >
                        {item.icon}
                      </span>
                      <span className="flex-1 text-left">{item.label}</span>
                      {activeSection === item.name && (
                        <motion.div
                          layoutId="mobileActive"
                          className={`ml-auto w-1.5 h-1.5 rounded-full ${
                            darkMode ? "bg-orange-400" : "bg-orange-500"
                          }`}
                        />
                      )}
                    </motion.button>
                  ))}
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
                darkMode ? "text-orange-400" : "text-orange-600"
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
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={scrollToTop}
            className={`fixed bottom-8 right-8 z-30 p-3.5 rounded-2xl shadow-xl font-mono ${
              darkMode
                ? "bg-gradient-to-r from-orange-500 to-rose-500 text-white border border-orange-500/30"
                : "bg-gradient-to-r from-orange-500 to-rose-500 text-white"
            } hover:shadow-orange-500/30 transition-shadow`}
          >
            <FaChevronDown className="rotate-180 text-sm" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
};

Navbar.propTypes = {
  darkMode: PropTypes.bool.isRequired,
  toggleDarkMode: PropTypes.func.isRequired,
};

export default Navbar;