import {
  FaBriefcase,
  FaCode,
  FaDownload,
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaMapMarkerAlt,
} from 'react-icons/fa';
import { motion } from 'framer-motion';
import ppAnimated from '@/assets/pp-animated.jpg';
import resume from '@/assets/Prabhanjan_CV.pdf';
import { aboutData } from '@/data/AboutData';
import { usePrefersReducedMotion } from '@/hooks';

export interface ProfileCardProps {
  darkMode: boolean;
}

const ProfileCard = ({ darkMode }: ProfileCardProps) => {
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <div
      className={`group rounded-2xl overflow-hidden shadow-2xl ${
        darkMode ? 'bg-zinc-800' : 'bg-white'
      } border ${
        darkMode ? 'border-zinc-700' : 'border-zinc-200'
      } transition-all duration-300 hover:shadow-3xl`}
    >
      {/* Animated Stylized Profile Image Section */}
      <div className="relative h-72 overflow-hidden">
        <div className="h-full w-full transition-transform duration-700 group-hover:scale-105">
          <motion.img
            src={ppAnimated}
            alt="Prabhanjan Puranik — animated 3D developer portrait"
            className="h-full w-full object-cover object-[50%_28%]"
            animate={
              prefersReducedMotion
                ? undefined
                : {
                    scale: [1.02, 1.075, 1.02],
                    x: [0, -6, 0],
                    y: [0, -3, 0],
                  }
            }
            transition={{
              duration: 12,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        </div>

        {/* Ambient Studio Glow Shimmer */}
        {!prefersReducedMotion && (
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-orange-500/15 via-transparent to-indigo-500/20"
            animate={{ opacity: [0.35, 0.75, 0.35] }}
            transition={{
              duration: 5.5,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        )}

        {/* Gradient Overlay */}
        <div
          className={`absolute inset-0 bg-gradient-to-t ${
            darkMode
              ? 'from-zinc-900 via-zinc-900/55 to-transparent'
              : 'from-white via-white/35 to-transparent'
          }`}
        />

        {/* Decorative Badge */}
        <div className="absolute top-4 right-4">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-600/90 px-3 py-1 text-xs font-semibold text-white shadow-lg backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-300 animate-pulse" />
            Available
          </span>
        </div>
      </div>

      {/* Profile Info */}
      <div className="px-6 pb-6 relative">
        {/* Animated Avatar Overlay */}
        <div className="relative -mt-12 mb-4 inline-block">
          {!prefersReducedMotion && (
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-1 rounded-2xl bg-gradient-to-tr from-orange-500/60 via-rose-500/40 to-indigo-500/60 blur-md"
              animate={{ opacity: [0.45, 0.85, 0.45] }}
              transition={{
                duration: 3.8,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          )}
          <motion.div
            animate={prefersReducedMotion ? undefined : { y: [0, -3, 0] }}
            transition={{
              duration: 4.5,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            whileHover={
              prefersReducedMotion ? undefined : { scale: 1.06, rotate: -1.5 }
            }
            className={`relative w-24 h-24 rounded-2xl border-4 ${
              darkMode ? 'border-zinc-800' : 'border-white'
            } shadow-xl overflow-hidden bg-gradient-to-br from-orange-500 to-orange-600`}
          >
            <div className="h-full w-full scale-[1.55] origin-[76%_28%]">
              <img
                src={ppAnimated}
                alt="Prabhanjan Puranik avatar"
                className="h-full w-full object-cover object-right-top"
              />
            </div>
          </motion.div>
        </div>

        <div className="space-y-3">
          {/* Name & Title */}
          <div>
            <h2
              className={`text-2xl font-bold ${
                darkMode ? 'text-white' : 'text-zinc-900'
              }`}
            >
              Prabhanjan Puranik
            </h2>
            <div className="flex items-center gap-2 mt-1">
              <FaCode className="text-orange-500 text-sm" />
              <p className="text-sm font-medium text-orange-600">
                {aboutData.tagline || 'Full Stack Developer'}
              </p>
            </div>
          </div>

          {/* Info Grid */}
          <div
            className={`grid grid-cols-1 gap-2 pt-2 border-t ${
              darkMode ? 'border-zinc-700' : 'border-zinc-200'
            }`}
          >
            <div className="flex items-center gap-3 text-sm">
              <div
                className={`p-1.5 rounded-lg ${
                  darkMode ? 'bg-zinc-700' : 'bg-zinc-100'
                }`}
              >
                <FaMapMarkerAlt className="text-orange-500" />
              </div>
              <span className={darkMode ? 'text-zinc-300' : 'text-zinc-600'}>
                Bangalore, India
              </span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <div
                className={`p-1.5 rounded-lg ${
                  darkMode ? 'bg-zinc-700' : 'bg-zinc-100'
                }`}
              >
                <FaBriefcase className="text-orange-500" />
              </div>
              <span className={darkMode ? 'text-zinc-300' : 'text-zinc-600'}>
                3+ Years Experience
              </span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <div
                className={`p-1.5 rounded-lg ${
                  darkMode ? 'bg-zinc-700' : 'bg-zinc-100'
                }`}
              >
                <FaEnvelope className="text-orange-500" />
              </div>
              <span
                className={`truncate ${
                  darkMode ? 'text-zinc-300' : 'text-zinc-600'
                }`}
              >
                puranikchetan97@gmail.com
              </span>
            </div>
          </div>

          {/* Social & Action Buttons */}
          <div className="flex items-center gap-3 pt-3">
            <div className="flex gap-2">
              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.95 }}
                href="https://github.com/prabhanjansp"
                target="_blank"
                rel="noopener noreferrer"
                className={`p-2.5 rounded-xl transition-all ${
                  darkMode
                    ? 'bg-zinc-700 hover:bg-zinc-600'
                    : 'bg-zinc-100 hover:bg-zinc-200'
                } text-orange-600`}
              >
                <FaGithub size={18} />
              </motion.a>
              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.95 }}
                href="https://www.linkedin.com/in/prabhanjanpuranik/"
                target="_blank"
                rel="noopener noreferrer"
                className={`p-2.5 rounded-xl transition-all ${
                  darkMode
                    ? 'bg-zinc-700 hover:bg-zinc-600'
                    : 'bg-zinc-100 hover:bg-zinc-200'
                } text-orange-600`}
              >
                <FaLinkedin size={18} />
              </motion.a>
            </div>

            <div className="flex-1">
              <motion.a
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                href={resume}
                download
                className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl font-semibold transition-all bg-gradient-to-r from-orange-600 to-orange-500 hover:from-orange-700 hover:to-orange-600 text-white shadow-lg shadow-orange-500/25"
              >
                <FaDownload size={16} />
                Download CV
              </motion.a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileCard;
