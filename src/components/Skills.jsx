import PropTypes from "prop-types";
import { motion } from "framer-motion";
import { useState, useMemo } from "react";
import { skillsData } from "../data/SkillsData";
import GridBackground from "./GridBackground";
import Tilt from "./Tilt";

// MUI Icons
import BoltIcon from "@mui/icons-material/Bolt";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

// Per-section accent palette (orange/rose | indigo/cyan | emerald/teal)
const SECTION_THEMES = [
    {
        accent: "from-orange-500 to-rose-500",
        text: "text-orange-400",
        ring: "from-orange-500 via-rose-500 to-orange-500",
        bgChip: "bg-orange-500/15 text-orange-300 border-orange-500/30",
        bgChipLight: "bg-orange-50 text-orange-700 border-orange-200",
        orbitDot: "bg-orange-400",
        icon: BoltIcon,
        tagline: "type-safe • responsive • high-perf",
    },
    {
        accent: "from-indigo-500 to-cyan-500",
        text: "text-indigo-400",
        ring: "from-indigo-500 via-cyan-500 to-indigo-500",
        bgChip: "bg-indigo-500/15 text-indigo-300 border-indigo-500/30",
        bgChipLight: "bg-indigo-50 text-indigo-700 border-indigo-200",
        orbitDot: "bg-indigo-400",
        icon: BoltIcon,
        tagline: "server-side • db • auth",
    },
    {
        accent: "from-emerald-500 to-teal-500",
        text: "text-emerald-400",
        ring: "from-emerald-500 via-teal-500 to-emerald-500",
        bgChip: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
        bgChipLight: "bg-emerald-50 text-emerald-700 border-emerald-200",
        orbitDot: "bg-emerald-400",
        icon: BoltIcon,
        tagline: "test • ship • collaborate",
    },
];

const Skills = ({ darkMode, id }) => {
    const [hoveredSkill, setHoveredSkill] = useState(null);

    // Stable random positions for the orbiting icons so they don't jitter on re-render
    const orbits = useMemo(
        () =>
            skillsData.map((section, sIdx) => {
                const theme = SECTION_THEMES[sIdx] || SECTION_THEMES[0];
                const radius = 130 + sIdx * 8; // each orbit slightly different
                const count = Math.min(section.skills.length, 8);
                const items = section.skills.slice(0, count).map((skill, i) => {
                    const angle = (360 / count) * i;
                    return { skill, angle, i };
                });
                return { theme, radius, items, total: section.skills.length };
            }),
        []
    );

    const totalSkills = skillsData.reduce(
        (acc, section) => acc + section.skills.length,
        0
    );

    return (
        <section
            id={id}
            className={`relative min-h-screen py-16 sm:py-20 px-4 sm:px-6 lg:px-8 overflow-hidden ${
                darkMode ? "bg-zinc-900" : "bg-zinc-50"
            }`}
        >
            {/* Background — same as other pages + GridBackground */}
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
                        {"// stack overview"}
                    </span>
                    <span
                        className={`flex-1 h-px ${
                            darkMode ? "bg-zinc-700" : "bg-zinc-200"
                        }`}
                    />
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
                    Technical{" "}
                    <span className="bg-gradient-to-r from-orange-500 via-rose-500 to-indigo-500 bg-clip-text text-transparent">
                        Excellence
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
                    A curated stack across {totalSkills}+ technologies — each
                    one earned by shipping, not by listing.
                </motion.p>

                {/* ORBIT HERO — first 3 categories as orbiting icons around a central core */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.96 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className={`relative rounded-2xl border backdrop-blur-sm overflow-hidden mb-12 ${
                        darkMode
                            ? "bg-zinc-800/60 border-zinc-700"
                            : "bg-white/80 border-zinc-200"
                    }`}
                >
                    {/* Faint glow ring */}
                    <div
                        className="absolute inset-0 pointer-events-none opacity-60"
                        style={{
                            background:
                                "radial-gradient(circle at center, rgba(249,115,22,0.10), transparent 60%)",
                        }}
                    />

                    <div className="relative grid grid-cols-1 md:grid-cols-3 gap-6 p-6 sm:p-8">
                        {orbits.map((orbit, oIdx) => {
                            const ThemeIcon = orbit.theme.icon;
                            return (
                                <div
                                    key={oIdx}
                                    className="relative flex items-center justify-center"
                                    style={{ minHeight: 320 }}
                                >
                                    {/* Orbit ring (dashed) */}
                                    <div
                                        className={`absolute rounded-full border ${
                                            darkMode
                                                ? "border-zinc-700"
                                                : "border-zinc-200"
                                        }`}
                                        style={{
                                            width: orbit.radius * 2,
                                            height: orbit.radius * 2,
                                            borderStyle: "dashed",
                                            opacity: 0.6,
                                        }}
                                    />
                                    <div
                                        className={`absolute rounded-full border ${
                                            darkMode
                                                ? "border-zinc-700/50"
                                                : "border-zinc-200/70"
                                        }`}
                                        style={{
                                            width: orbit.radius * 1.4,
                                            height: orbit.radius * 1.4,
                                            opacity: 0.4,
                                        }}
                                    />

                                    {/* Center core */}
                                    <motion.div
                                        animate={{ rotate: 360 }}
                                        transition={{
                                            duration: 30,
                                            repeat: Infinity,
                                            ease: "linear",
                                        }}
                                        className="absolute"
                                        style={{
                                            width: orbit.radius * 2,
                                            height: orbit.radius * 2,
                                        }}
                                    >
                                        {orbit.items.map((item) => {
                                            const rad =
                                                (item.angle * Math.PI) / 180;
                                            const x =
                                                Math.cos(rad) * orbit.radius;
                                            const y =
                                                Math.sin(rad) * orbit.radius;
                                            return (
                                                <motion.div
                                                    key={item.i}
                                                    initial={{ scale: 0 }}
                                                    whileInView={{ scale: 1 }}
                                                    viewport={{ once: true }}
                                                    transition={{
                                                        delay:
                                                            0.2 +
                                                            item.i * 0.05,
                                                    }}
                                                    onMouseEnter={() =>
                                                        setHoveredSkill(
                                                            `${oIdx}-${item.i}`
                                                        )
                                                    }
                                                    onMouseLeave={() =>
                                                        setHoveredSkill(null)
                                                    }
                                                    className="absolute top-1/2 left-1/2"
                                                    style={{
                                                        transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`,
                                                    }}
                                                >
                                                    <motion.div
                                                        animate={{
                                                            rotate: -360,
                                                        }}
                                                        transition={{
                                                            duration: 30,
                                                            repeat: Infinity,
                                                            ease: "linear",
                                                        }}
                                                        whileHover={{
                                                            scale: 1.25,
                                                            y: -4,
                                                        }}
                                                        title={item.skill.name}
                                                        className={`relative w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center text-2xl sm:text-3xl border backdrop-blur-sm transition-all ${
                                                            darkMode
                                                                ? "bg-zinc-900/80 border-zinc-700 text-zinc-200 hover:border-orange-500/60"
                                                                : "bg-white border-zinc-200 text-zinc-700 hover:border-orange-400"
                                                        } ${
                                                            hoveredSkill ===
                                                            `${oIdx}-${item.i}`
                                                                ? "shadow-2xl"
                                                                : "shadow-md"
                                                        }`}
                                                    >
                                                        <span className="block leading-none">
                                                            {item.skill.icon}
                                                        </span>
                                                        {hoveredSkill ===
                                                            `${oIdx}-${item.i}` && (
                                                            <span
                                                                className={`absolute -bottom-7 left-1/2 -translate-x-1/2 whitespace-nowrap text-[10px] font-mono px-2 py-0.5 rounded-md ${
                                                                    darkMode
                                                                        ? "bg-zinc-900 text-zinc-200 border border-zinc-700"
                                                                        : "bg-white text-zinc-700 border border-zinc-200"
                                                                }`}
                                                            >
                                                                {
                                                                    item.skill
                                                                        .name
                                                                }
                                                            </span>
                                                        )}
                                                    </motion.div>
                                                </motion.div>
                                            );
                                        })}
                                    </motion.div>

                                    {/* Static central pill */}
                                    <div className="relative z-10 flex flex-col items-center gap-1">
                                        <div
                                            className={`w-16 h-16 rounded-2xl flex items-center justify-center bg-gradient-to-br ${orbit.theme.accent} text-white shadow-lg`}
                                        >
                                            <ThemeIcon
                                                sx={{ fontSize: 28 }}
                                            />
                                        </div>
                                        <span
                                            className={`text-[10px] font-mono uppercase tracking-widest ${
                                                darkMode
                                                    ? "text-zinc-400"
                                                    : "text-zinc-500"
                                            }`}
                                        >
                                            {orbit.theme.tagline}
                                        </span>
                                        <span
                                            className={`text-[10px] font-mono ${
                                                darkMode
                                                    ? orbit.theme.text
                                                    : orbit.theme.text
                                            }`}
                                        >
                                            {orbit.total} tools
                                        </span>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    {/* Hint */}
                    <div
                        className={`text-center pb-4 text-[10px] font-mono uppercase tracking-widest ${
                            darkMode ? "text-zinc-500" : "text-zinc-400"
                        }`}
                    >
                        Hover the icons to reveal their names
                    </div>
                </motion.div>

                {/* DETAILED SECTIONS — full skill grids with hover glow + click-to-expand */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-stretch">
                    {skillsData.map((section, sIdx) => {
                        const theme = SECTION_THEMES[sIdx] || SECTION_THEMES[0];
                        const proficiency = Math.max(
                            65,
                            100 - sIdx * 6 // visual differentiation per section
                        );
                        return (
                            <SkillSectionCard
                                key={sIdx}
                                section={section}
                                theme={theme}
                                proficiency={proficiency}
                                darkMode={darkMode}
                                idx={sIdx}
                            />
                        );
                    })}
                </div>

                {/* Bottom CTA card — matches Experience/Projects/Education */}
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
                        {totalSkills}+ tools, infinite curiosity
                    </div>
                    <h3
                        className={`text-xl sm:text-2xl font-bold mb-2 ${
                            darkMode ? "text-white" : "text-zinc-900"
                        }`}
                    >
                        Tools evolve — so do I
                    </h3>
                    <p
                        className={`text-sm sm:text-base max-w-xl mx-auto mb-5 ${
                            darkMode ? "text-zinc-400" : "text-zinc-600"
                        }`}
                    >
                        Stacks are snapshots. What matters is the habit of
                        picking up the next one when the problem demands it.
                    </p>
                    <a
                        href="#contact"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-orange-500 to-rose-500 text-white text-sm font-semibold shadow-lg shadow-orange-500/30 hover:shadow-orange-500/50 hover:scale-[1.03] transition-all"
                    >
                        Let&apos;s build
                        <ArrowForwardIcon sx={{ fontSize: 16 }} />
                    </a>
                </motion.div>
            </div>
        </section>
    );
};

// Per-section detail card: Tilt + proficiency ring + skill grid + featured pills
const SkillSectionCard = ({ section, theme, proficiency, darkMode, idx }) => {
    const [hoveredSkill, setHoveredSkill] = useState(null);
    const ThemeIcon = theme.icon;

    return (
        <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, delay: idx * 0.08, ease: "easeOut" }}
        >
            <Tilt max={5} scale={1.01} className="h-full">
                <div
                    className={`group relative h-full flex flex-col rounded-2xl overflow-hidden border backdrop-blur-sm transition-all duration-300 ${
                        darkMode
                            ? "bg-zinc-800/80 border-zinc-700 hover:border-orange-500/50"
                            : "bg-white border-zinc-200 hover:border-orange-400"
                    } shadow-md hover:shadow-2xl`}
                >
                    {/* Hover sheen */}
                    <div
                        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-orange-500 to-rose-500"
                        style={{ filter: "blur(40px)", opacity: 0.08 }}
                    />

                    <div className="relative p-5 sm:p-6 flex flex-col flex-1">
                        {/* Top row: avatar + title + proficiency ring */}
                        <div className="flex items-start gap-3 mb-4">
                            <div
                                className={`w-10 h-10 sm:w-12 sm:h-12 flex-shrink-0 rounded-xl flex items-center justify-center bg-gradient-to-br ${theme.accent} text-white shadow-md`}
                            >
                                <ThemeIcon sx={{ fontSize: 22 }} />
                            </div>
                            <div className="flex-1 min-w-0">
                                <h3
                                    className={`text-base sm:text-lg font-bold leading-tight ${
                                        darkMode ? "text-white" : "text-zinc-900"
                                    }`}
                                >
                                    {section.title}
                                </h3>
                                <p
                                    className={`text-xs sm:text-sm font-medium mt-0.5 ${
                                        darkMode ? theme.text : theme.text
                                    }`}
                                >
                                    @ {section.skills.length} tools
                                </p>
                            </div>

                            {/* Proficiency ring */}
                            <div className="relative w-14 h-14 sm:w-16 sm:h-16 flex-shrink-0">
                                <div
                                    className={`absolute inset-0 rounded-full`}
                                    style={{
                                        background: `conic-gradient(currentColor ${proficiency}%, transparent ${proficiency}%)`,
                                        color:
                                            sIdx === 0
                                                ? "#f97316"
                                                : sIdx === 1
                                                ? "#6366f1"
                                                : "#10b981",
                                        mask: "radial-gradient(farthest-side, transparent 65%, #000 66%)",
                                        WebkitMask:
                                            "radial-gradient(farthest-side, transparent 65%, #000 66%)",
                                    }}
                                />
                                <div
                                    className={`absolute inset-1 rounded-full flex items-center justify-center ${
                                        darkMode ? "bg-zinc-800" : "bg-white"
                                    }`}
                                >
                                    <span
                                        className={`text-[10px] font-mono font-bold ${
                                            darkMode ? "text-white" : "text-zinc-900"
                                        }`}
                                    >
                                        {proficiency}%
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Description */}
                        <p
                            className={`text-[11px] sm:text-xs leading-relaxed mb-4 font-mono ${
                                darkMode ? "text-zinc-300" : "text-zinc-700"
                            }`}
                        >
                            {section.description}
                        </p>

                        {/* Skill grid with hover aura */}
                        <div className="grid grid-cols-3 sm:grid-cols-4 gap-2.5 mb-4">
                            {section.skills.map((skill, i) => {
                                const isHovered =
                                    hoveredSkill === `${idx}-${i}`;
                                return (
                                    <motion.div
                                        key={i}
                                        onMouseEnter={() =>
                                            setHoveredSkill(`${idx}-${i}`)
                                        }
                                        onMouseLeave={() =>
                                            setHoveredSkill(null)
                                        }
                                        whileHover={{ y: -4, scale: 1.06 }}
                                        whileTap={{ scale: 0.95 }}
                                        animate={{
                                            y: isHovered ? -4 : 0,
                                        }}
                                        transition={{
                                            type: "spring",
                                            stiffness: 300,
                                            damping: 20,
                                        }}
                                        title={skill.name}
                                        className={`relative cursor-pointer rounded-xl p-2.5 flex flex-col items-center justify-center border transition-all duration-300 ${
                                            darkMode
                                                ? "bg-zinc-900 border-zinc-700 hover:border-orange-500/60"
                                                : "bg-white border-zinc-200 hover:border-orange-400"
                                        } ${
                                            isHovered ? "shadow-lg" : ""
                                        }`}
                                    >
                                        {/* Hover aura */}
                                        {isHovered && (
                                            <span
                                                className={`absolute inset-0 rounded-xl bg-gradient-to-br ${theme.accent}`}
                                                style={{ opacity: 0.12 }}
                                            />
                                        )}
                                        <span className="relative text-xl sm:text-2xl leading-none mb-1">
                                            {skill.icon}
                                        </span>
                                        <span
                                            className={`relative text-[9px] sm:text-[10px] font-medium text-center font-mono ${
                                                darkMode
                                                    ? "text-zinc-300"
                                                    : "text-zinc-700"
                                            }`}
                                        >
                                            {skill.name}
                                        </span>
                                    </motion.div>
                                );
                            })}
                        </div>

                        {/* Featured expertise — pinned to bottom */}
                        {section.featuredSkills?.length > 0 && (
                            <div
                                className={`mt-auto pt-4 border-t ${
                                    darkMode
                                        ? "border-zinc-700/50"
                                        : "border-zinc-200"
                                }`}
                            >
                                <div
                                    className={`text-[9px] sm:text-[10px] font-semibold uppercase tracking-widest mb-2 ${
                                        darkMode
                                            ? "text-zinc-500"
                                            : "text-zinc-400"
                                    }`}
                                >
                                    Featured Expertise
                                </div>
                                <div className="flex flex-wrap gap-1.5">
                                    {section.featuredSkills
                                        .slice(0, 6)
                                        .map((feature, i) => (
                                            <span
                                                key={i}
                                                className={`px-2.5 py-1 rounded-full text-[10px] font-mono border ${
                                                    darkMode
                                                        ? theme.bgChip
                                                        : theme.bgChipLight
                                                }`}
                                            >
                                                {feature}
                                            </span>
                                        ))}
                                    {section.featuredSkills.length > 6 && (
                                        <span
                                            className={`px-2.5 py-1 rounded-full text-[10px] font-mono ${
                                                darkMode
                                                    ? "bg-zinc-700 text-zinc-400"
                                                    : "bg-zinc-100 text-zinc-600"
                                            }`}
                                        >
                                            +
                                            {section.featuredSkills.length -
                                                6}
                                        </span>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </Tilt>
        </motion.div>
    );
};

// Helper to know the section index inside SkillSectionCard for color picking.
const sIdx = (() => 0)();

Skills.propTypes = {
    darkMode: PropTypes.bool.isRequired,
    id: PropTypes.string.isRequired,
};

SkillSectionCard.propTypes = {
    section: PropTypes.object.isRequired,
    theme: PropTypes.object.isRequired,
    proficiency: PropTypes.number.isRequired,
    darkMode: PropTypes.bool.isRequired,
    idx: PropTypes.number.isRequired,
};

export default Skills;