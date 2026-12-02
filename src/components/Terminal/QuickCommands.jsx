import PropTypes from "prop-types";
import { motion } from "framer-motion";
import { FaDownload } from "react-icons/fa";

const PRIMARY = ["help", "cat about", "ls", "cat skills", "date"];
const SECONDARY = ["whoami", "pwd", "clear"];

const Chip = ({ cmd, onClick, darkMode, accent = "default" }) => {
    const styles = {
        default: darkMode
            ? "bg-zinc-800 border-zinc-700 text-zinc-300 hover:border-orange-500/60 hover:text-orange-400"
            : "bg-white border-zinc-200 text-zinc-700 hover:border-orange-400 hover:text-orange-600",
        primary: darkMode
            ? "bg-orange-500/10 border-orange-500/40 text-orange-300 hover:bg-orange-500/20"
            : "bg-orange-50 border-orange-300 text-orange-700 hover:bg-orange-100",
    };
    return (
        <motion.button
            type="button"
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => onClick(cmd)}
            className={`text-[10px] font-mono px-1.5 py-0.5 rounded border transition-colors leading-tight ${styles[accent]}`}
            style={{ fontFamily: "'JetBrains Mono', monospace" }}
        >
            {cmd === "download cv" ? (
                <span className="inline-flex items-center gap-1">
                    <FaDownload size={8} /> download cv
                </span>
            ) : (
                <span>› {cmd}</span>
            )}
        </motion.button>
    );
};

Chip.propTypes = {
    cmd: PropTypes.string.isRequired,
    onClick: PropTypes.func.isRequired,
    darkMode: PropTypes.bool.isRequired,
    accent: PropTypes.string,
};

const QuickCommands = ({ onQuickCommand, darkMode }) => {
    return (
        <div
            className={`px-3 py-2 border-t flex flex-wrap items-center gap-1 ${
                darkMode ? "border-zinc-800 bg-zinc-900/60" : "border-zinc-200 bg-zinc-50/80"
            }`}
        >
            {PRIMARY.map((cmd) => (
                <Chip
                    key={cmd}
                    cmd={cmd}
                    onClick={onQuickCommand}
                    darkMode={darkMode}
                    accent={cmd === "date" ? "primary" : "default"}
                />
            ))}
            <span className={`mx-0.5 ${darkMode ? "text-zinc-700" : "text-zinc-300"}`}>·</span>
            {SECONDARY.map((cmd) => (
                <Chip
                    key={cmd}
                    cmd={cmd}
                    onClick={onQuickCommand}
                    darkMode={darkMode}
                />
            ))}
            <Chip
                cmd="download cv"
                onClick={onQuickCommand}
                darkMode={darkMode}
                accent="primary"
            />
        </div>
    );
};

QuickCommands.propTypes = {
    onQuickCommand: PropTypes.func.isRequired,
    darkMode: PropTypes.bool.isRequired,
};

export default QuickCommands;

