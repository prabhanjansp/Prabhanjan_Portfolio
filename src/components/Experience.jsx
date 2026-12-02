import { motion } from "framer-motion";
import PropTypes from "prop-types";
import { useState } from "react";
import { TypeAnimation } from "react-type-animation";
import { experienceData } from "../data/ExperienceData";
import Tilt from "./Tilt";
import GridBackground from "./GridBackground";

// MUI Icons
import WorkOutlineIcon from "@mui/icons-material/WorkOutline";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import CalendarMonthOutlinedIcon from "@mui/icons-material/CalendarMonthOutlined";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

import {
    SiReact,
    SiRedux,
    SiTypescript,
    SiJavascript,
    SiNodedotjs,
    SiFirebase,
    SiTailwindcss,
    SiGraphql,
    SiNextdotjs,
} from "react-icons/si";

// Map tech strings → brand color (icon optional)
const TECH_ICONS = {
    React: { icon: SiReact, color: "#61DAFB" },
    "React.js": { icon: SiReact, color: "#61DAFB" },
    Redux: { icon: SiRedux, color: "#764ABC" },
    TypeScript: { icon: SiTypescript, color: "#3178C6" },
    Typescript: { icon: SiTypescript, color: "#3178C6" },
    JavaScript: { icon: SiJavascript, color: "#F7DF1E" },
    "Node.js": { icon: SiNodedotjs, color: "#339933" },
    Nodejs: { icon: SiNodedotjs, color: "#339933" },
    Firebase: { icon: SiFirebase, color: "#FFCA28" },
    TailwindCSS: { icon: SiTailwindcss, color: "#06B6D4" },
    "Next.js": { icon: SiNextdotjs, color: "#FFFFFF" },
    "Apollo GraphQL": { icon: SiGraphql, color: "#E10098" },
    GraphQL: { icon: SiGraphql, color: "#E10098" },
    "E-Charts": { color: "#AA344D" },
    ECharts: { color: "#AA344D" },
};

const Experience = ({ darkMode, id }) => {
    const [hoveredCard, setHoveredCard] = useState(null);

    const isCurrent = (duration) => {
        const d = (duration || "").toLowerCase();
        return d.includes("present") || d.includes("current");
    };

    return (
        <section
            id={id}
            className={`relative min-h-screen py-16 sm:py-20 px-4 sm:px-6 lg:px-8 overflow-hidden ${
                darkMode ? "bg-zinc-900" : "bg-zinc-50"
            }`}
        >
            {/* Background decoration */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div
                    className={`absolute -top-32 -right-32 w-[28rem] h-[28rem] rounded-full blur-3xl ${
                        darkMode ? "bg-orange-500/10" : "bg-orange-300/20"
                    }`}
                />
                <div
                    className={`absolute -bottom-32 -left-32 w-[28rem] h-[28rem] rounded-full blur-3xl ${
                        darkMode ? "bg-indigo-500/10" : "bg-indigo-300/20"
                    }`}
                />
                {/* Faint grid */}
                <GridBackground darkMode={darkMode} />
            </div>

            <div className="max-w-6xl mx-auto relative z-10">
                {/* Eyebrow */}
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4 }}
                    className="flex items-center gap-3 mb-4"
                >
                    <span
                        className={`inline-flex items-center gap-2 text-[10px] sm:text-xs font-mono font-semibold uppercase tracking-[0.25em] ${
                            darkMode ? "text-orange-400" : "text-orange-600"
                        }`}
                    >
                        <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse" />
                        {"// career path"}
                    </span>
                    <span className={`flex-1 h-px ${darkMode ? "bg-zinc-700" : "bg-zinc-200"}`} />
                </motion.div>

                {/* Title */}
                <motion.h1
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className={`text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight mb-3 ${
                        darkMode ? "text-white" : "text-zinc-900"
                    }`}
                >
                    Professional{" "}
                    <span className="bg-gradient-to-r from-orange-500 via-rose-500 to-indigo-500 bg-clip-text text-transparent">
                        Journey
                    </span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    className={`max-w-2xl text-sm sm:text-base mb-12 ${
                        darkMode ? "text-zinc-400" : "text-zinc-600"
                    }`}
                >
                    Four years of building, breaking, and shipping — a curated
                    timeline of roles where I turned complex problems into measurable
                    impact.
                </motion.p>

                {/* Stat row removed — cards below carry the full info */}

                {/* Cards — same grid feel, redesigned like About/StatsGrid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                    {experienceData.map((exp, idx) => {
                        const current = isCurrent(exp.duration);

                        return (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 24 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-40px" }}
                                transition={{
                                    duration: 0.5,
                                    delay: idx * 0.08,
                                    ease: "easeOut",
                                }}
                                onMouseEnter={() => setHoveredCard(idx)}
                                onMouseLeave={() => setHoveredCard(null)}
                            >
                                <Tilt max={5} scale={1.01}>
                                    <div
                                        className={`group relative rounded-2xl overflow-hidden border backdrop-blur-sm transition-all duration-300 ${
                                            darkMode
                                                ? "bg-zinc-800/80 border-zinc-700 hover:border-orange-500/50"
                                                : "bg-white border-zinc-200 hover:border-orange-400"
                                        } ${
                                            hoveredCard === idx
                                                ? "shadow-2xl"
                                                : "shadow-md"
                                        }`}
                                    >
                                        {/* Hover gradient sheen */}
                                        <div
                                            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-orange-500 to-rose-500"
                                            style={{ filter: "blur(40px)", opacity: 0.08 }}
                                        />

                                        {/* Current badge */}
                                        {current && (
                                            <div className="absolute top-3 right-3 z-10 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-gradient-to-r from-orange-500 to-rose-500 text-white text-[10px] font-bold uppercase tracking-wider shadow-lg">
                                                <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                                                Now
                                            </div>
                                        )}

                                        <div className="relative p-5 sm:p-6">
                                            {/* Top row: position + company */}
                                            <div className="flex items-start gap-3 mb-3">
                                                <div
                                                    className={`w-10 h-10 sm:w-12 sm:h-12 flex-shrink-0 rounded-xl flex items-center justify-center bg-gradient-to-br from-orange-500 to-rose-500 text-white shadow-md`}
                                                >
                                                    <WorkOutlineIcon sx={{ fontSize: 22 }} />
                                                </div>
                                                <div className="flex-1 min-w-0">
                                                    <h3
                                                        className={`text-base sm:text-lg font-bold leading-tight ${
                                                            darkMode ? "text-white" : "text-zinc-900"
                                                        }`}
                                                    >
                                                        <TypeAnimation
                                                            sequence={[exp.position]}
                                                            wrapper="span"
                                                            cursor={false}
                                                            speed={40}
                                                            className="font-mono"
                                                        />
                                                    </h3>
                                                    <p
                                                        className={`text-xs sm:text-sm font-medium mt-0.5 ${
                                                            darkMode ? "text-orange-400" : "text-orange-600"
                                                        }`}
                                                    >
                                                        @ {exp.company}
                                                    </p>
                                                </div>
                                            </div>

                                            {/* Meta badges */}
                                            <div className="flex flex-wrap gap-1.5 mb-4">
                                                <span
                                                    className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-[10px] font-mono ${
                                                        darkMode
                                                            ? "bg-zinc-900 text-zinc-300 border border-zinc-700"
                                                            : "bg-zinc-50 text-zinc-700 border border-zinc-200"
                                                    }`}
                                                >
                                                    <CalendarMonthOutlinedIcon sx={{ fontSize: 12 }} />
                                                    {exp.duration}
                                                </span>
                                                <span
                                                    className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-[10px] font-mono ${
                                                        darkMode
                                                            ? "bg-zinc-900 text-zinc-300 border border-zinc-700"
                                                            : "bg-zinc-50 text-zinc-700 border border-zinc-200"
                                                    }`}
                                                >
                                                    <LocationOnOutlinedIcon sx={{ fontSize: 12 }} />
                                                    {exp.location}
                                                </span>
                                                {exp.type && (
                                                    <span
                                                        className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-[10px] font-mono ${
                                                            darkMode
                                                                ? "bg-orange-500/15 text-orange-300 border border-orange-500/30"
                                                                : "bg-orange-50 text-orange-700 border border-orange-200"
                                                        }`}
                                                    >
                                                        {exp.type}
                                                    </span>
                                                )}
                                            </div>

                                            {/* Responsibilities — all visible */}
                                            <ul className="space-y-1.5 mb-4">
                                                {exp.responsibilities.map((item, i) => (
                                                    <motion.li
                                                        key={i}
                                                        initial={{ opacity: 0, x: -6 }}
                                                        whileInView={{ opacity: 1, x: 0 }}
                                                        viewport={{ once: true }}
                                                        transition={{ delay: i * 0.04 }}
                                                        className={`flex items-start gap-2 text-[11px] sm:text-xs leading-relaxed font-mono ${
                                                            darkMode ? "text-zinc-300" : "text-zinc-700"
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

                                            {/* Tech stack with brand-colored icons */}
                                            {exp.technologies?.length > 0 && (
                                                <div>
                                                    <div
                                                        className={`text-[9px] sm:text-[10px] font-semibold uppercase tracking-widest mb-2 ${
                                                            darkMode ? "text-zinc-500" : "text-zinc-400"
                                                        }`}
                                                    >
                                                        Tech Stack
                                                    </div>
                                                    <div className="flex flex-wrap gap-1.5">
                                                        {exp.technologies.map((tech, i) => {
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
                                                                            ? "bg-zinc-900 border-zinc-700 text-zinc-300 hover:border-orange-500/60 hover:text-orange-300"
                                                                            : "bg-white border-zinc-200 text-zinc-700 hover:border-orange-400 hover:text-orange-600"
                                                                    }`}
                                                                >
                                                                    {Icon && (
                                                                        <Icon
                                                                            style={{ color: mapped.color }}
                                                                            size={11}
                                                                        />
                                                                    )}
                                                                    {tech}
                                                                </motion.div>
                                                            );
                                                        })}
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </Tilt>
                            </motion.div>
                        );
                    })}
                </div>

                {/* Bottom CTA card */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className={`mt-16 text-center rounded-2xl p-6 sm:p-8 border ${
                        darkMode
                            ? "bg-zinc-800/50 border-zinc-700"
                            : "bg-white border-zinc-200"
                    }`}
                >
                    <div
                        className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-[10px] font-mono font-semibold uppercase tracking-widest mb-3 ${
                            darkMode
                                ? "bg-orange-500/15 text-orange-300 border border-orange-500/30"
                                : "bg-orange-50 text-orange-700 border border-orange-200"
                        }`}
                    >
                        <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse" />
                        Open to opportunities
                    </div>
                    <h3
                        className={`text-xl sm:text-2xl font-bold mb-2 ${
                            darkMode ? "text-white" : "text-zinc-900"
                        }`}
                    >
                        Like what you see?
                    </h3>
                    <p
                        className={`text-sm sm:text-base mb-5 max-w-xl mx-auto ${
                            darkMode ? "text-zinc-400" : "text-zinc-600"
                        }`}
                    >
                        I&apos;m always looking for ambitious teams and interesting problems. Let&apos;s build something that matters.
                    </p>
                    <a
                        href="#contact"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-orange-500 to-rose-500 text-white text-sm font-semibold shadow-lg shadow-orange-500/30 hover:shadow-orange-500/50 hover:scale-[1.03] transition-all"
                    >
                        Get in touch
                        <ArrowForwardIcon sx={{ fontSize: 16 }} />
                    </a>
                </motion.div>
            </div>
        </section>
    );
};

Experience.propTypes = {
    darkMode: PropTypes.bool.isRequired,
    id: PropTypes.string.isRequired,
};

export default Experience;
