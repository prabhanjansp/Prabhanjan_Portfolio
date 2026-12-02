import PropTypes from "prop-types";
import { motion } from "framer-motion";
import { useState } from "react";
import { TypeAnimation } from "react-type-animation";
import { educationData, certificationsData } from "../data/EducationData";
import GridBackground from "./GridBackground";
import Tilt from "./Tilt";

// MUI Icons
import SchoolOutlinedIcon from "@mui/icons-material/SchoolOutlined";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import CalendarMonthOutlinedIcon from "@mui/icons-material/CalendarMonthOutlined";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import VerifiedOutlinedIcon from "@mui/icons-material/VerifiedOutlined";
import WorkspacePremiumOutlinedIcon from "@mui/icons-material/WorkspacePremiumOutlined";

const Education = ({ darkMode, id }) => {
    const [hoveredCard, setHoveredCard] = useState(null);

    return (
        <section
            id={id}
            className={`relative min-h-screen py-16 sm:py-20 px-4 sm:px-6 lg:px-8 overflow-hidden ${
                darkMode ? "bg-zinc-900" : "bg-zinc-50"
            }`}
        >
            {/* Background decoration — matches About / Experience / Projects */}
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
                        {"// learning path"}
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
                    Education{" "}
                    <span className="bg-gradient-to-r from-orange-500 via-rose-500 to-indigo-500 bg-clip-text text-transparent">
                        & Credentials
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
                    The academic foundation and professional certifications that
                    keep me sharp — formal training plus continuous learning.
                </motion.p>

                {/* ACADEMIC BACKGROUND */}
                <SectionLabel
                    icon={<SchoolOutlinedIcon sx={{ fontSize: 16 }} />}
                    label="Academic Background"
                    count={educationData.length}
                    darkMode={darkMode}
                />

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-12 items-stretch">
                    {educationData.map((edu, idx) => {
                        const isLatest = idx === 0;
                        return (
                            <motion.div
                                key={`edu-${idx}`}
                                initial={{ opacity: 0, y: 24 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-40px" }}
                                transition={{
                                    duration: 0.5,
                                    delay: idx * 0.08,
                                    ease: "easeOut",
                                }}
                                onMouseEnter={() => setHoveredCard(`edu-${idx}`)}
                                onMouseLeave={() => setHoveredCard(null)}
                            >
                                <Tilt max={5} scale={1.01} className="h-full">
                                    <div
                                        className={`group relative h-full flex flex-col rounded-2xl overflow-hidden border backdrop-blur-sm transition-all duration-300 ${
                                            darkMode
                                                ? "bg-zinc-800/80 border-zinc-700 hover:border-orange-500/50"
                                                : "bg-white border-zinc-200 hover:border-orange-400"
                                        } ${
                                            hoveredCard === `edu-${idx}`
                                                ? "shadow-2xl"
                                                : "shadow-md"
                                        }`}
                                    >
                                        {/* Hover gradient sheen */}
                                        <div
                                            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-orange-500 to-rose-500"
                                            style={{
                                                filter: "blur(40px)",
                                                opacity: 0.08,
                                            }}
                                        />

                                        {/* Latest badge */}
                                        {isLatest && (
                                            <div className="absolute top-3 right-3 z-10 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-gradient-to-r from-orange-500 to-rose-500 text-white text-[10px] font-bold uppercase tracking-wider shadow-lg">
                                                <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                                                Latest
                                            </div>
                                        )}

                                        <div className="relative p-5 sm:p-6 flex flex-col flex-1">
                                            {/* Top row: avatar + degree + institution */}
                                            <div className="flex items-start gap-3 mb-3">
                                                <div className="w-10 h-10 sm:w-12 sm:h-12 flex-shrink-0 rounded-xl flex items-center justify-center bg-gradient-to-br from-orange-500 to-rose-500 text-white shadow-md">
                                                    <SchoolOutlinedIcon
                                                        sx={{ fontSize: 22 }}
                                                    />
                                                </div>
                                                <div className="flex-1 min-w-0">
                                                    <h3
                                                        className={`text-base sm:text-lg font-bold leading-tight ${
                                                            darkMode
                                                                ? "text-white"
                                                                : "text-zinc-900"
                                                        }`}
                                                    >
                                                        <TypeAnimation
                                                            sequence={[edu.degree]}
                                                            wrapper="span"
                                                            cursor={false}
                                                            speed={40}
                                                            className="font-mono"
                                                        />
                                                    </h3>
                                                    <p
                                                        className={`text-xs sm:text-sm font-medium mt-0.5 ${
                                                            darkMode
                                                                ? "text-orange-400"
                                                                : "text-orange-600"
                                                        }`}
                                                    >
                                                        @ {edu.institution}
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
                                                    <CalendarMonthOutlinedIcon
                                                        sx={{ fontSize: 12 }}
                                                    />
                                                    {edu.duration}
                                                </span>
                                                <span
                                                    className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-[10px] font-mono ${
                                                        darkMode
                                                            ? "bg-zinc-900 text-zinc-300 border border-zinc-700"
                                                            : "bg-zinc-50 text-zinc-700 border border-zinc-200"
                                                    }`}
                                                >
                                                    <LocationOnOutlinedIcon
                                                        sx={{ fontSize: 12 }}
                                                    />
                                                    {edu.location}
                                                </span>
                                                {edu.level && (
                                                    <span
                                                        className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-[10px] font-mono ${
                                                            darkMode
                                                                ? "bg-orange-500/15 text-orange-300 border border-orange-500/30"
                                                                : "bg-orange-50 text-orange-700 border border-orange-200"
                                                        }`}
                                                    >
                                                        {edu.level}
                                                    </span>
                                                )}
                                            </div>

                                            {/* Key Learnings — fixed min-height for equal cards */}
                                            {edu.courses?.length > 0 && (
                                                <div className="flex-1">
                                                    <div
                                                        className={`text-[9px] sm:text-[10px] font-semibold uppercase tracking-widest mb-2 ${
                                                            darkMode
                                                                ? "text-zinc-500"
                                                                : "text-zinc-400"
                                                        }`}
                                                    >
                                                        Key Learnings
                                                    </div>
                                                    <ul className="space-y-1.5 min-h-[5rem]">
                                                        {edu.courses
                                                            .slice(0, 5)
                                                            .map((course, i) => (
                                                                <motion.li
                                                                    key={i}
                                                                    initial={{
                                                                        opacity: 0,
                                                                        x: -6,
                                                                    }}
                                                                    whileInView={{
                                                                        opacity: 1,
                                                                        x: 0,
                                                                    }}
                                                                    viewport={{
                                                                        once: true,
                                                                    }}
                                                                    transition={{
                                                                        delay: i * 0.04,
                                                                    }}
                                                                    className={`flex items-start gap-2 text-[11px] sm:text-xs leading-relaxed font-mono ${
                                                                        darkMode
                                                                            ? "text-zinc-300"
                                                                            : "text-zinc-700"
                                                                    }`}
                                                                >
                                                                    <ArrowForwardIcon
                                                                        sx={{
                                                                            fontSize: 12,
                                                                            mt: 0.4,
                                                                        }}
                                                                        className="text-orange-500 flex-shrink-0"
                                                                    />
                                                                    <span>{course}</span>
                                                                </motion.li>
                                                            ))}
                                                    </ul>
                                                </div>
                                            )}

                                            {/* Bottom row: course count pinned to bottom */}
                                            <div
                                                className={`mt-auto pt-4 border-t flex items-center justify-between ${
                                                    darkMode
                                                        ? "border-zinc-700/50"
                                                        : "border-zinc-200"
                                                }`}
                                            >
                                                <span
                                                    className={`text-[10px] font-mono uppercase tracking-wider ${
                                                        darkMode
                                                            ? "text-zinc-500"
                                                            : "text-zinc-400"
                                                    }`}
                                                >
                                                    {edu.courses?.length || 0} courses
                                                </span>
                                                <span
                                                    className={`text-[10px] font-mono ${
                                                        darkMode
                                                            ? "text-orange-400"
                                                            : "text-orange-600"
                                                    }`}
                                                >
                                                    #{idx + 1}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </Tilt>
                            </motion.div>
                        );
                    })}
                </div>

                {/* CERTIFICATIONS */}
                <SectionLabel
                    icon={<WorkspacePremiumOutlinedIcon sx={{ fontSize: 16 }} />}
                    label="Certifications"
                    count={certificationsData.length}
                    darkMode={darkMode}
                />

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
                    {certificationsData.map((cert, idx) => (
                        <motion.div
                            key={`cert-${idx}`}
                            initial={{ opacity: 0, y: 24 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-40px" }}
                            transition={{
                                duration: 0.5,
                                delay: idx * 0.06,
                                ease: "easeOut",
                            }}
                            onMouseEnter={() => setHoveredCard(`cert-${idx}`)}
                            onMouseLeave={() => setHoveredCard(null)}
                        >
                            <Tilt max={5} scale={1.01} className="h-full">
                                <div
                                    className={`group relative h-full flex flex-col rounded-2xl overflow-hidden border backdrop-blur-sm transition-all duration-300 ${
                                        darkMode
                                            ? "bg-zinc-800/80 border-zinc-700 hover:border-orange-500/50"
                                            : "bg-white border-zinc-200 hover:border-orange-400"
                                    } ${
                                        hoveredCard === `cert-${idx}`
                                            ? "shadow-2xl"
                                            : "shadow-md"
                                    }`}
                                >
                                    {/* Hover sheen */}
                                    <div
                                        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-orange-500 to-rose-500"
                                        style={{
                                            filter: "blur(40px)",
                                            opacity: 0.08,
                                        }}
                                    />

                                    <div className="relative p-5 sm:p-6 flex flex-col flex-1">
                                        {/* Top row */}
                                        <div className="flex items-start gap-3 mb-3">
                                            <div className="w-10 h-10 sm:w-12 sm:h-12 flex-shrink-0 rounded-xl flex items-center justify-center bg-gradient-to-br from-orange-500 to-rose-500 text-white shadow-md">
                                                <VerifiedOutlinedIcon
                                                    sx={{ fontSize: 22 }}
                                                />
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <h4
                                                    className={`text-base sm:text-base font-bold leading-tight ${
                                                        darkMode
                                                            ? "text-white"
                                                            : "text-zinc-900"
                                                    }`}
                                                >
                                                    <TypeAnimation
                                                        sequence={[cert.name]}
                                                        wrapper="span"
                                                        cursor={false}
                                                        speed={40}
                                                        className="font-mono"
                                                    />
                                                </h4>
                                                <p
                                                    className={`text-xs sm:text-sm font-medium mt-0.5 ${
                                                        darkMode
                                                            ? "text-orange-400"
                                                            : "text-orange-600"
                                                    }`}
                                                >
                                                    @ {cert.issuer}
                                                </p>
                                            </div>
                                        </div>

                                        {/* Meta badges */}
                                        <div className="flex flex-wrap gap-1.5 mb-3">
                                            <span
                                                className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-[10px] font-mono ${
                                                    darkMode
                                                        ? "bg-zinc-900 text-zinc-300 border border-zinc-700"
                                                        : "bg-zinc-50 text-zinc-700 border border-zinc-200"
                                                }`}
                                            >
                                                <CalendarMonthOutlinedIcon
                                                    sx={{ fontSize: 12 }}
                                                />
                                                {cert.date}
                                            </span>
                                            {cert.expires && (
                                                <span
                                                    className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-[10px] font-mono ${
                                                        darkMode
                                                            ? "bg-orange-500/15 text-orange-300 border border-orange-500/30"
                                                            : "bg-orange-50 text-orange-700 border border-orange-200"
                                                    }`}
                                                >
                                                    Expires {cert.expires}
                                                </span>
                                            )}
                                        </div>

                                        {/* Description */}
                                        <p
                                            className={`text-[11px] sm:text-xs leading-relaxed mb-4 font-mono min-h-[3rem] ${
                                                darkMode
                                                    ? "text-zinc-300"
                                                    : "text-zinc-700"
                                            }`}
                                        >
                                            {cert.description}
                                        </p>

                                        {/* Action row pinned to bottom */}
                                        <div className="mt-auto pt-4 border-t border-zinc-700/40 dark:border-zinc-700/40 flex items-center justify-between gap-2">
                                            {cert.credentialId ? (
                                                <span
                                                    className={`text-[10px] font-mono truncate ${
                                                        darkMode
                                                            ? "text-zinc-500"
                                                            : "text-zinc-400"
                                                    }`}
                                                >
                                                    ID: {cert.credentialId.slice(0, 14)}
                                                    {cert.credentialId.length > 14
                                                        ? "…"
                                                        : ""}
                                                </span>
                                            ) : (
                                                <span />
                                            )}
                                            {cert.link && (
                                                <a
                                                    href={cert.link}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-mono font-semibold bg-gradient-to-r from-orange-500 to-rose-500 text-white shadow-md hover:shadow-orange-500/30 hover:scale-[1.02] transition-all"
                                                >
                                                    Verify
                                                    <ArrowForwardIcon
                                                        sx={{ fontSize: 13 }}
                                                    />
                                                </a>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </Tilt>
                        </motion.div>
                    ))}
                </div>

                {/* Bottom CTA card — mirrors Experience / Projects */}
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
                        Always learning
                    </div>
                    <h3
                        className={`text-xl sm:text-2xl font-bold mb-2 ${
                            darkMode ? "text-white" : "text-zinc-900"
                        }`}
                    >
                        Education is a journey, not a destination
                    </h3>
                    <p
                        className={`text-sm sm:text-base max-w-xl mx-auto ${
                            darkMode ? "text-zinc-400" : "text-zinc-600"
                        }`}
                    >
                        Every project teaches me something new — and the
                        classroom keeps me honest about the fundamentals.
                    </p>
                </motion.div>
            </div>
        </section>
    );
};

// Small section header used between Education + Certifications blocks.
const SectionLabel = ({ icon, label, count, darkMode }) => (
    <motion.div
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
        className="flex items-center gap-3 mb-5"
    >
        <span
            className={`inline-flex items-center gap-2 text-[10px] sm:text-xs font-mono font-semibold uppercase tracking-[0.25em] ${
                darkMode ? "text-orange-400" : "text-orange-600"
            }`}
        >
            {icon}
            {label}
        </span>
        <span
            className={`inline-flex items-center justify-center min-w-[1.5rem] h-6 px-2 rounded-full text-[10px] font-mono font-bold ${
                darkMode
                    ? "bg-zinc-900 text-zinc-300 border border-zinc-700"
                    : "bg-zinc-50 text-zinc-700 border border-zinc-200"
            }`}
        >
            {count}
        </span>
        <span
            className={`flex-1 h-px ${
                darkMode ? "bg-zinc-700" : "bg-zinc-200"
            }`}
        />
    </motion.div>
);

SectionLabel.propTypes = {
    icon: PropTypes.node.isRequired,
    label: PropTypes.string.isRequired,
    count: PropTypes.number.isRequired,
    darkMode: PropTypes.bool.isRequired,
};

Education.propTypes = {
    darkMode: PropTypes.bool.isRequired,
    id: PropTypes.string.isRequired,
};

export default Education;
