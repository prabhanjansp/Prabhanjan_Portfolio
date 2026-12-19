import { useState } from 'react';
import { motion } from 'framer-motion';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import CalendarMonthOutlinedIcon from '@mui/icons-material/CalendarMonthOutlined';
import GitHubIcon from '@mui/icons-material/GitHub';
import LaunchIcon from '@mui/icons-material/Launch';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import RocketLaunchIcon from '@mui/icons-material/RocketLaunch';
import type { IconType } from 'react-icons';
import {
  SiFirebase,
  SiGraphql,
  SiJavascript,
  SiMongodb,
  SiMui,
  SiNextdotjs,
  SiNodedotjs,
  SiReact,
  SiRedux,
  SiTailwindcss,
  SiTypescript,
  SiVite,
  SiVuedotjs,
} from 'react-icons/si';
import { TypeAnimation } from 'react-type-animation';
import { projectsData } from '@/data/ProjectsData';
import type { ClassicProjectItem } from '@/types';
import GridBackground from './GridBackground';
import Tilt from './Tilt';

interface TechBadgeMeta {
  icon: IconType;
  color: string;
}

const TECH_ICONS: Record<string, TechBadgeMeta> = {
  React: { icon: SiReact, color: '#61DAFB' },
  'React.js': { icon: SiReact, color: '#61DAFB' },
  'React js': { icon: SiReact, color: '#61DAFB' },
  'React Native': { icon: SiReact, color: '#61DAFB' },
  Redux: { icon: SiRedux, color: '#764ABC' },
  TypeScript: { icon: SiTypescript, color: '#3178C6' },
  Typescript: { icon: SiTypescript, color: '#3178C6' },
  JavaScript: { icon: SiJavascript, color: '#F7DF1E' },
  'Node.js': { icon: SiNodedotjs, color: '#339933' },
  Nodejs: { icon: SiNodedotjs, color: '#339933' },
  Firebase: { icon: SiFirebase, color: '#FFCA28' },
  'Tailwind CSS': { icon: SiTailwindcss, color: '#06B6D4' },
  TailwindCSS: { icon: SiTailwindcss, color: '#06B6D4' },
  Tailwindcss: { icon: SiTailwindcss, color: '#06B6D4' },
  'Next.js': { icon: SiNextdotjs, color: '#FFFFFF' },
  'Apollo GraphQL': { icon: SiGraphql, color: '#E10098' },
  GraphQL: { icon: SiGraphql, color: '#E10098' },
  Vite: { icon: SiVite, color: '#646CFF' },
  Vue: { icon: SiVuedotjs, color: '#4FC08D' },
  MongoDB: { icon: SiMongodb, color: '#47A248' },
  'Material UI': { icon: SiMui, color: '#007FFF' },
  'Material-UI': { icon: SiMui, color: '#007FFF' },
  'Material ui': { icon: SiMui, color: '#007FFF' },
  'Material Ui': { icon: SiMui, color: '#007FFF' },
};

interface ProjectProps {
  project: ClassicProjectItem;
  darkMode: boolean;
  idx: number;
}

const Project = ({ project, darkMode, idx }: ProjectProps) => {
  const [hoveredCard, setHoveredCard] = useState(false);
  const isFeatured = Boolean(project.featured);

  const features =
    project.highlights && project.highlights.length > 0
      ? project.highlights
      : (() => {
          const desc = project.description || '';
          const sentences = desc
              .split(/(?<=[.!?])\s+/)
              .map((s) => s.trim())
              .filter(Boolean);
          return sentences.slice(0, 4);
        })();

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{
        duration: 0.5,
        delay: idx * 0.08,
        ease: 'easeOut',
      }}
      onMouseEnter={() => setHoveredCard(true)}
      onMouseLeave={() => setHoveredCard(false)}
    >
      <Tilt max={5} scale={1.01} className="h-full">
        <div
          className={`group relative h-full flex flex-col rounded-2xl overflow-hidden border backdrop-blur-sm transition-all duration-300 ${
            darkMode
              ? 'bg-zinc-800/80 border-zinc-700 hover:border-orange-500/50'
              : 'bg-white border-zinc-200 hover:border-orange-400'
          } ${hoveredCard ? 'shadow-2xl' : 'shadow-md'}`}
        >
          <div
            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-orange-500 to-rose-500"
            style={{ filter: 'blur(40px)', opacity: 0.08 }}
          />

          {isFeatured && (
            <div className="absolute top-3 right-3 z-10 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-gradient-to-r from-orange-500 to-rose-500 text-white text-[10px] font-bold uppercase tracking-wider shadow-lg">
              <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
              Featured
            </div>
          )}

          <div className="relative p-5 sm:p-6 flex flex-col flex-1">
            <div className="flex items-start gap-3 mb-3">
              <div className="w-10 h-10 sm:w-12 sm:h-12 flex-shrink-0 rounded-xl flex items-center justify-center bg-gradient-to-br from-orange-500 to-rose-500 text-white shadow-md">
                <RocketLaunchIcon sx={{ fontSize: 22 }} />
              </div>
              <div className="flex-1 min-w-0">
                <h3
                  className={`text-base sm:text-lg font-bold leading-tight ${
                    darkMode ? 'text-white' : 'text-zinc-900'
                  }`}
                >
                  <TypeAnimation
                    sequence={[project.title]}
                    wrapper="span"
                    cursor={false}
                    speed={40}
                    className="font-mono"
                  />
                </h3>
                <p
                  className={`text-xs sm:text-sm font-medium mt-0.5 ${
                    darkMode ? 'text-orange-400' : 'text-orange-600'
                  }`}
                >
                  @ {project.subtitle || project.category || 'Open Source'}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5 mb-4">
              {project.year && (
                <span
                  className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-[10px] font-mono ${
                    darkMode
                      ? 'bg-zinc-900 text-zinc-300 border border-zinc-700'
                      : 'bg-zinc-50 text-zinc-700 border border-zinc-200'
                  }`}
                >
                  <CalendarMonthOutlinedIcon sx={{ fontSize: 12 }} />
                  {project.year}
                </span>
              )}
              {project.role && (
                <span
                  className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-[10px] font-mono ${
                    darkMode
                      ? 'bg-zinc-900 text-zinc-300 border border-zinc-700'
                      : 'bg-zinc-50 text-zinc-700 border border-zinc-200'
                  }`}
                >
                  <LocationOnOutlinedIcon sx={{ fontSize: 12 }} />
                  {project.role}
                </span>
              )}
              {project.category && (
                <span
                  className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-[10px] font-mono ${
                    darkMode
                      ? 'bg-orange-500/15 text-orange-300 border border-orange-500/30'
                      : 'bg-orange-50 text-orange-700 border border-orange-200'
                  }`}
                >
                  {project.category}
                </span>
              )}
            </div>

            {features.length > 0 && (
              <ul className="space-y-1.5 mb-4 min-h-[5.5rem]">
                {features.slice(0, 4).map((item, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -6 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.04 }}
                    className={`flex items-start gap-2 text-[11px] sm:text-xs leading-relaxed font-mono ${
                      darkMode ? 'text-zinc-300' : 'text-zinc-700'
                    }`}
                  >
                    <ArrowForwardIcon
                      sx={{ fontSize: 12, mt: 0.4 }}
                      className="text-orange-500 flex-shrink-0"
                    />
                    <span>{item}</span>
                  </motion.li>
                ))}
              </ul>
            )}

            {project.technologies.length > 0 && (
              <div className="flex-1">
                <div
                  className={`text-[9px] sm:text-[10px] font-semibold uppercase tracking-widest mb-2 ${
                    darkMode ? 'text-zinc-500' : 'text-zinc-400'
                  }`}
                >
                  Tech Stack
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {project.technologies.map((tech, i) => {
                    const mapped = TECH_ICONS[tech];
                    const Icon = mapped?.icon;
                    return (
                      <motion.div
                        key={i}
                        whileHover={{ y: -2, scale: 1.06 }}
                        whileTap={{ scale: 0.95 }}
                        title={tech}
                        className={`flex items-center gap-1 px-2 py-1 rounded-md text-[10px] font-mono font-medium border transition-all ${
                          darkMode
                            ? 'bg-zinc-900 border-zinc-700 text-zinc-300 hover:border-orange-500/60 hover:text-orange-300'
                            : 'bg-white border-zinc-200 text-zinc-700 hover:border-orange-400 hover:text-orange-600'
                        }`}
                      >
                        {Icon && mapped && (
                          <Icon style={{ color: mapped.color }} size={11} />
                        )}
                        {tech}
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            )}

            {(project.github || project.live) && (
              <div className="flex items-center gap-2 mt-auto pt-4 border-t border-zinc-700/40">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-mono font-medium border transition-all ${
                      darkMode
                        ? 'bg-zinc-900 border-zinc-700 text-zinc-300 hover:border-orange-500/60 hover:text-orange-300'
                        : 'bg-white border-zinc-200 text-zinc-700 hover:border-orange-400 hover:text-orange-600'
                    }`}
                  >
                    <GitHubIcon sx={{ fontSize: 13 }} />
                    Code
                  </a>
                )}
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-mono font-semibold bg-gradient-to-r from-orange-500 to-rose-500 text-white shadow-md hover:shadow-orange-500/30 hover:scale-[1.02] transition-all"
                  >
                    <LaunchIcon sx={{ fontSize: 13 }} />
                    Live
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      </Tilt>
    </motion.div>
  );
};

export interface ProjectsProps {
  darkMode: boolean;
  id: string;
}

const Projects = ({ darkMode, id }: ProjectsProps) => {
  return (
    <section
      id={id}
      className={`relative min-h-screen py-16 sm:py-20 px-4 sm:px-6 lg:px-8 overflow-hidden ${
        darkMode ? 'bg-zinc-900' : 'bg-zinc-50'
      }`}
    >
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className={`absolute -top-32 -right-32 w-[28rem] h-[28rem] rounded-full blur-3xl ${
            darkMode ? 'bg-orange-500/10' : 'bg-orange-300/20'
          }`}
        />
        <div
          className={`absolute -bottom-32 -left-32 w-[28rem] h-[28rem] rounded-full blur-3xl ${
            darkMode ? 'bg-indigo-500/10' : 'bg-indigo-300/20'
          }`}
        />
        <GridBackground darkMode={darkMode} />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="flex items-center gap-3 mb-4"
        >
          <span
            className={`inline-flex items-center gap-2 text-[10px] sm:text-xs font-mono font-semibold uppercase tracking-[0.25em] ${
              darkMode ? 'text-orange-400' : 'text-orange-600'
            }`}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse" />
            {'// selected work'}
          </span>
          <span
            className={`flex-1 h-px ${
              darkMode ? 'bg-zinc-700' : 'bg-zinc-200'
            }`}
          />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className={`text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight mb-3 ${
            darkMode ? 'text-white' : 'text-zinc-900'
          }`}
        >
          Featured{' '}
          <span className="bg-gradient-to-r from-orange-500 via-rose-500 to-indigo-500 bg-clip-text text-transparent">
            Projects
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className={`max-w-2xl text-sm sm:text-base mb-10 ${
            darkMode ? 'text-zinc-400' : 'text-zinc-600'
          }`}
        >
          A curated collection of products I&apos;ve shipped — from full-stack
          web apps to quick-commerce mobile experiences.
        </motion.p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-stretch">
          {projectsData.map((project, idx) => (
            <Project
              key={project.title + idx}
              project={project}
              darkMode={darkMode}
              idx={idx}
            />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className={`mt-16 text-center rounded-2xl p-6 sm:p-8 border ${
            darkMode
              ? 'bg-zinc-800/50 border-zinc-700'
              : 'bg-white border-zinc-200'
          }`}
        >
          <div
            className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-[10px] font-mono font-semibold uppercase tracking-widest mb-3 ${
              darkMode
                ? 'bg-orange-500/15 text-orange-300 border border-orange-500/30'
                : 'bg-orange-50 text-orange-700 border border-orange-200'
            }`}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse" />
            More on GitHub
          </div>
          <h3
            className={`text-xl sm:text-2xl font-bold mb-2 ${
              darkMode ? 'text-white' : 'text-zinc-900'
            }`}
          >
            Want to see the rest?
          </h3>
          <p
            className={`text-sm sm:text-base mb-5 max-w-xl mx-auto ${
              darkMode ? 'text-zinc-400' : 'text-zinc-600'
            }`}
          >
            These are the highlights — there&apos;s more in the repos, including
            smaller experiments and contributions.
          </p>
          <a
            href="https://github.com/prabhanjansp"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-orange-500 to-rose-500 text-white text-sm font-semibold shadow-lg shadow-orange-500/30 hover:shadow-orange-500/50 hover:scale-[1.03] transition-all"
          >
            Visit my GitHub
            <ArrowForwardIcon sx={{ fontSize: 16 }} />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
