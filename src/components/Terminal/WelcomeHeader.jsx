import PropTypes from "prop-types";
import { motion } from "framer-motion";
import { FaMapMarkerAlt, FaRocket, FaUser, FaCode } from "react-icons/fa";

// Compact ASCII art that fits terminal width without horizontal scroll
const ASCII_NAME = [
  "██████╗  ██████╗  █████╗  ██████╗  ██╗  ██╗  █████╗  ███╗   ██╗     ██╗ █████╗  ███╗   ██╗",
  "██╔══██╗ ██╔══██╗ ██╔══██╗ ██╔══██╗ ██║  ██║ ██╔══██╗ ████╗  ██║     ██║ ██╔══██╗ ████╗  ██║",
  "██████╔╝ ██████╔╝ ███████║ ██████╔╝ ███████║ ███████║ ██╔██╗ ██║     ██║ ███████║ ██╔██╗ ██║",
  "██╔═══╝  ██╔══██╗ ██╔══██║ ██╔══██╗ ██╔══██║ ██╔══██║ ██║╚██╗██║ ██  ██║ ██╔══██║ ██║╚██╗██║",
  "██║      ██║  ██║ ██║  ██║ ██████╔╝ ██║  ██║ ██║  ██║ ██║ ╚████║ ╚█████╔╝ ██║  ██║ ██║ ╚████║",
  "╚═╝      ╚═╝  ╚═╝ ╚═╝  ╚═╝ ╚═════╝  ╚═╝  ╚═╝ ╚═╝  ╚═╝ ╚═╝  ╚═══╝  ╚════╝  ╚═╝  ╚═╝ ╚═╝  ╚═══╝"
];
const Pill = ({ icon: Icon, label, darkMode, accent = "orange" }) => {
    const accentMap = {
        orange: darkMode
            ? "bg-orange-500/10 text-orange-400 border-orange-500/30"
            : "bg-orange-50 text-orange-700 border-orange-200",
        emerald: darkMode
            ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30"
            : "bg-emerald-50 text-emerald-700 border-emerald-200",
        blue: darkMode
            ? "bg-sky-500/10 text-sky-400 border-sky-500/30"
            : "bg-sky-50 text-sky-700 border-sky-200",
    };
    return (
        <span
            className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-mono font-medium border ${accentMap[accent]}`}
            style={{ fontFamily: "'JetBrains Mono', monospace" }}
        >
            <Icon size={9} />
            {label}
        </span>
    );
};

Pill.propTypes = {
    icon: PropTypes.elementType.isRequired,
    label: PropTypes.string.isRequired,
    darkMode: PropTypes.bool.isRequired,
    accent: PropTypes.string,
};

const AsciiName = ({ darkMode }) => {
    const lines = ASCII_NAME;
    return (
        <div className="relative mb-3 select-none">
            {/* Gradient sweep background */}
            <motion.div
                initial={{ x: "-100%", opacity: 0 }}
                animate={{ x: "100%", opacity: [0, 0.35, 0] }}
                transition={{ duration: 2.4, ease: "easeInOut", delay: 0.2 }}
                className="pointer-events-none absolute inset-0"
                style={{
                    background:
                        "linear-gradient(90deg, transparent 0%, rgba(251,146,60,0.4) 50%, transparent 100%)",
                    mixBlendMode: darkMode ? "screen" : "multiply",
                }}
            />

            {/* ASCII lines with subtle flicker */}
            <pre
                className={`relative text-[8px] sm:text-[9px] leading-[1.15] font-bold overflow-hidden ${
                    darkMode ? "text-orange-400" : "text-orange-600"
                }`}
                style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    textShadow: darkMode
                        ? "0 0 10px rgba(251,146,60,0.35)"
                        : "0 0 6px rgba(234,88,12,0.15)",
                }}
            >
                {lines.map((line, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -4 }}
                        animate={{
                            opacity: [0, 1, 0.92, 1],
                            x: 0,
                        }}
                        transition={{
                            duration: 0.45,
                            delay: i * 0.07,
                            ease: "easeOut",
                        }}
                    >
                        {line}
                    </motion.div>
                ))}
            </pre>

            {/* Gradient ribbon under the name */}
            <div className="relative mt-1.5 h-[2px] overflow-hidden rounded-full">
                <div
                    className={`absolute inset-0 ${
                        darkMode ? "bg-zinc-800" : "bg-zinc-200"
                    }`}
                />
                <motion.div
                    initial={{ x: "-100%" }}
                    animate={{ x: "100%" }}
                  transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-orange-500 to-transparent"
                />
            </div>

            {/* Role ribbon */}
            <div className="mt-2 flex items-center gap-2">
                <span
                    className={`flex items-center gap-1.5 text-[10px] font-mono font-semibold ${
                        darkMode ? "text-orange-300" : "text-orange-700"
                    }`}
                    style={{ fontFamily: "'JetBrains Mono', monospace" }}
                >
                    <FaCode size={10} />
                    Frontend Developer · React
                </span>
                <span
                    className={`flex-1 h-px ${darkMode ? "bg-zinc-800" : "bg-zinc-200"}`}
                />
            </div>
        </div>
    );
};

AsciiName.propTypes = {
    darkMode: PropTypes.bool.isRequired,
};

const WelcomeHeader = ({ darkMode }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="mb-4"
        >
            {/* ASCII Name banner */}
            <AsciiName darkMode={darkMode} />

            {/* Subtitle */}
            <div
                className={`text-[11px] mb-3 leading-relaxed ${
                    darkMode ? "text-zinc-400" : "text-zinc-600"
                }`}
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
            >
                Crafting interfaces that feel alive — one component at a time.
            </div>

            {/* Status pills */}
            <div className="flex flex-wrap gap-1.5 mb-3">
                <Pill
                    icon={FaUser}
                    label="prabhanjan"
                    darkMode={darkMode}
                    accent="orange"
                />
                <Pill
                    icon={FaMapMarkerAlt}
                    label="Bangalore, IN"
                    darkMode={darkMode}
                    accent="blue"
                />
                <Pill
                    icon={FaRocket}
                    label="available for work"
                    darkMode={darkMode}
                    accent="emerald"
                />
            </div>

            {/* Suggested commands */}
            <div
                className={`text-[10px] font-mono mb-1.5 ${
                    darkMode ? "text-zinc-500" : "text-zinc-500"
                }`}
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
            >
                try one of these:
            </div>
            <div className="flex flex-wrap gap-1.5">
                {["cat about", "ls", "help", "download cv"].map((cmd, i) => (
                    <motion.span
                        key={cmd}
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 + i * 0.05 }}
                        className={`text-[10px] font-mono px-2 py-0.5 rounded border ${
                            darkMode
                                ? "border-zinc-700 bg-zinc-800/60 text-zinc-300"
                                : "border-zinc-300 bg-white text-zinc-700"
                        }`}
                        style={{ fontFamily: "'JetBrains Mono', monospace" }}
                    >
                        $ {cmd}
                    </motion.span>
                ))}
            </div>

            {/* Divider */}
            <div className={`mt-3 h-px ${darkMode ? "bg-zinc-800" : "bg-zinc-200"}`} />
        </motion.div>
    );
};

WelcomeHeader.propTypes = {
    darkMode: PropTypes.bool.isRequired,
};

export default WelcomeHeader;
