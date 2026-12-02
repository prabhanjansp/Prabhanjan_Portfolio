import PropTypes from "prop-types";
import { useState } from "react";
import { FaTerminal, FaCircle, FaCodeBranch } from "react-icons/fa";

const TabButton = ({ color, label, hoverLabel }) => {
    const [hover, setHover] = useState(false);
    return (
        <button
            type="button"
            aria-label={hoverLabel}
            onMouseEnter={() => setHover(true)}
            onMouseLeave={() => setHover(false)}
            className="group relative w-3 h-3 rounded-full transition-all"
            style={{ backgroundColor: color }}
        >
            <span
                className={`pointer-events-none absolute -top-7 left-1/2 -translate-x-1/2 px-1.5 py-0.5 rounded text-[9px] font-mono font-semibold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity ${
                    hover ? "opacity-100" : ""
                } bg-zinc-900 text-white shadow-lg`}
            >
                {hoverLabel}
            </span>
        </button>
    );
};

TabButton.propTypes = {
    color: PropTypes.string.isRequired,
    hoverLabel: PropTypes.string.isRequired,
};

const TerminalHeader = ({ darkMode }) => {
    return (
        <div
            className={`relative flex items-center px-4 py-2.5 border-b select-none ${
                darkMode
                    ? "bg-gradient-to-b from-zinc-800 to-zinc-900 border-zinc-700"
                    : "bg-gradient-to-b from-zinc-100 to-zinc-200 border-zinc-300"
            }`}
        >
            {/* Traffic lights */}
            <div className="flex gap-2 items-center">
                <TabButton color="#ff5f57" hoverLabel="close" />
                <TabButton color="#febc2e" hoverLabel="minimize" />
                <TabButton color="#28c840" hoverLabel="maximize" />
            </div>

            {/* Tabs + breadcrumb center */}
            <div className="flex-1 flex items-center justify-center gap-2 min-w-0">
                <div
                    className={`flex items-center gap-2 max-w-full px-3 py-1 rounded-md text-[11px] font-mono ${
                        darkMode
                            ? "bg-zinc-900/80 text-zinc-300 border border-zinc-700"
                            : "bg-white text-zinc-700 border border-zinc-300"
                    }`}
                    style={{ fontFamily: "'JetBrains Mono', monospace" }}
                >
                    <FaTerminal
                        className={darkMode ? "text-orange-400" : "text-orange-600"}
                        size={11}
                    />
                    <span className="truncate">prabhanjan@portfolio:~</span>
                    <FaCodeBranch
                        className={darkMode ? "text-zinc-500" : "text-zinc-400"}
                        size={9}
                    />
                </div>
            </div>

            {/* Right status pill */}
            <div
                className={`flex items-center gap-1.5 text-[10px] font-mono font-semibold ${
                    darkMode ? "text-emerald-400" : "text-emerald-600"
                }`}
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
            >
                <motion_dot />
                ONLINE
            </div>
        </div>
    );
};

const motion_dot = () => (
    <span className="relative inline-flex w-1.5 h-1.5">
        <span className="absolute inset-0 rounded-full bg-emerald-500 opacity-60 animate-ping" />
        <FaCircle className="relative text-emerald-500" size={6} />
    </span>
);

TerminalHeader.propTypes = {
    darkMode: PropTypes.bool.isRequired,
};

export default TerminalHeader;
