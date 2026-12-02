import PropTypes from "prop-types";
import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { FaChevronRight } from "react-icons/fa";
import TerminalHeader from "./TerminalHeader";
import WelcomeHeader from "./WelcomeHeader";
import CommandOutput from "./CommandOutput";
import QuickCommands from "./QuickCommands";
import { executeCommand, downloadCV } from "../../utils/commandExecutor";

const formatTime = () =>
    new Date().toLocaleTimeString("en-IN", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
    });

const Terminal = ({ darkMode }) => {
    const [showCursor, setShowCursor] = useState(true);
    const [commandHistory, setCommandHistory] = useState([]);
    const [currentCommand, setCurrentCommand] = useState("");
    const [historyIdx, setHistoryIdx] = useState(-1);
    const inputRef = useRef(null);
    const terminalBodyRef = useRef(null);

    useEffect(() => {
        const cursorInterval = setInterval(() => setShowCursor((p) => !p), 520);
        return () => clearInterval(cursorInterval);
    }, []);

    useEffect(() => {
        inputRef.current?.focus();
    }, []);

    useEffect(() => {
        if (terminalBodyRef.current) {
            terminalBodyRef.current.scrollTop = terminalBodyRef.current.scrollHeight;
        }
    }, [commandHistory]);

    const handleTerminalClick = () => inputRef.current?.focus();

    const handleCommandSubmit = (e) => {
        e.preventDefault();
        if (!currentCommand.trim()) return;
        const command = currentCommand.trim();

        if (command.toLowerCase() === "clear") {
            setCommandHistory([]);
            setCurrentCommand("");
            setHistoryIdx(-1);
            return;
        }

        const output = executeCommand(command);
        setCommandHistory((prev) => [
            ...prev,
            { command, output, time: formatTime() },
        ]);
        setCurrentCommand("");
        setHistoryIdx(-1);

        if (output.type === "download" && output.action === "download_cv") {
            setTimeout(() => {
                const success = downloadCV();
                setCommandHistory((prev) => [
                    ...prev,
                    {
                        command: "‹ system ›",
                        output: success
                            ? {
                                  type: "info",
                                  title: "success",
                                  content: "✅ CV downloaded successfully!",
                              }
                            : {
                                  type: "error",
                                  title: "failed",
                                  content: "❌ Download failed. Please try the download cv command again.",
                              },
                        time: formatTime(),
                    },
                ]);
            }, 500);
        }
    };

    const handleQuickCommand = (cmd) => {
        setCurrentCommand(cmd);
        setTimeout(() => {
            const form = document.querySelector("form");
            form?.dispatchEvent(new Event("submit", { bubbles: true }));
        }, 60);
    };

    const handleKeyDown = (e) => {
        if (e.key === "Escape") {
            setCurrentCommand("");
            return;
        }
        if (e.key === "ArrowUp") {
            e.preventDefault();
            if (commandHistory.length === 0) return;
            const next = historyIdx === -1 ? commandHistory.length - 1 : Math.max(0, historyIdx - 1);
            setHistoryIdx(next);
            setCurrentCommand(commandHistory[next].command);
        } else if (e.key === "ArrowDown") {
            e.preventDefault();
            if (historyIdx === -1) return;
            const next = historyIdx + 1;
            if (next >= commandHistory.length) {
                setHistoryIdx(-1);
                setCurrentCommand("");
            } else {
                setHistoryIdx(next);
                setCurrentCommand(commandHistory[next].command);
            }
        }
    };

    return (
        <div
            className={`relative rounded-2xl overflow-hidden shadow-2xl border ${
                darkMode
                    ? "bg-zinc-900 border-zinc-700"
                    : "bg-white border-zinc-200"
            } transition-all duration-300 h-full flex flex-col`}
        >
            {/* Subtle scanline overlay */}
            <div
                className="pointer-events-none absolute inset-0 opacity-[0.04] z-0"
                style={{
                    backgroundImage:
                        "repeating-linear-gradient(0deg, rgba(255,255,255,0.4) 0px, rgba(255,255,255,0.4) 1px, transparent 1px, transparent 3px)",
                }}
            />
            {/* Ambient gradient glow at top */}
            <div
                className={`pointer-events-none absolute inset-x-0 top-0 h-24 z-0 ${
                    darkMode
                        ? "bg-gradient-to-b from-orange-500/5 to-transparent"
                        : "bg-gradient-to-b from-orange-300/10 to-transparent"
                }`}
            />

            <div className="relative z-10 flex flex-col h-full">
                <TerminalHeader darkMode={darkMode} />

                <div
                    ref={terminalBodyRef}
                    onClick={handleTerminalClick}
                    className={`flex-1 px-4 sm:px-5 py-4 text-sm overflow-y-auto cursor-text min-h-[420px] max-h-[560px] custom-scrollbar ${
                        darkMode ? "bg-zinc-950 text-zinc-200" : "bg-zinc-50 text-zinc-800"
                    }`}
                    style={{ fontFamily: "'JetBrains Mono', monospace" }}
                >
                    <WelcomeHeader darkMode={darkMode} />

                    {/* Command History */}
                    <div className="space-y-3">
                        {commandHistory.map((item, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 4 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.18 }}
                                className="group"
                            >
                                <div className="flex items-center gap-2">
                                    <FaChevronRight
                                        size={9}
                                        className={
                                            darkMode
                                                ? "text-orange-400 opacity-70"
                                                : "text-orange-600"
                                        }
                                    />
                                    <span
                                        className={`text-[11px] font-mono font-semibold ${
                                            darkMode ? "text-white" : "text-zinc-900"
                                        }`}
                                    >
                                        {item.command}
                                    </span>
                                    <span
                                        className={`ml-auto text-[9px] font-mono opacity-0 group-hover:opacity-100 transition-opacity ${
                                            darkMode ? "text-zinc-500" : "text-zinc-400"
                                        }`}
                                    >
                                        {item.time}
                                    </span>
                                </div>
                                {item.output && (
                                    <CommandOutput output={item.output} darkMode={darkMode} />
                                )}
                            </motion.div>
                        ))}
                    </div>

                    {/* Active Prompt */}
                    <form
                        onSubmit={handleCommandSubmit}
                        className="mt-3 flex items-center gap-2"
                        style={{ fontFamily: "'JetBrains Mono', monospace" }}
                    >
                        <FaChevronRight
                            size={10}
                            className={
                                darkMode ? "text-orange-400 flex-shrink-0" : "text-orange-600 flex-shrink-0"
                            }
                        />
                        <input
                            ref={inputRef}
                            type="text"
                            value={currentCommand}
                            onChange={(e) => setCurrentCommand(e.target.value)}
                            onKeyDown={handleKeyDown}
                            className={`flex-1 min-w-[80px] bg-transparent outline-none text-[12px] font-mono py-1 ${
                                darkMode
                                    ? "text-white placeholder-zinc-600"
                                    : "text-zinc-900 placeholder-zinc-400"
                            }`}
                            style={{ fontFamily: "'JetBrains Mono', monospace" }}
                            placeholder="type a command and press enter…"
                            autoFocus
                            spellCheck="false"
                            autoComplete="off"
                        />
                        <motion.span
                            animate={{ opacity: showCursor ? 1 : 0 }}
                            transition={{ duration: 0.05 }}
                            className={`w-2 h-4 rounded-sm flex-shrink-0 ${
                                darkMode ? "bg-orange-400" : "bg-orange-600"
                            }`}
                            style={{
                                boxShadow: darkMode
                                    ? "0 0 8px rgba(251, 146, 60, 0.6)"
                                    : "0 0 8px rgba(234, 88, 12, 0.4)",
                            }}
                        />
                    </form>
                </div>

                <QuickCommands onQuickCommand={handleQuickCommand} darkMode={darkMode} />
            </div>
        </div>
    );
};

Terminal.propTypes = {
    darkMode: PropTypes.bool.isRequired,
};

export default Terminal;
