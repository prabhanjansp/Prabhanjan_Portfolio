import PropTypes from "prop-types";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    FaCircle,
    FaMapMarkerAlt,
    FaCodeBranch,
    FaHeadphones,
} from "react-icons/fa";

const ACTIVITIES = [
    { icon: FaCodeBranch, label: "Building", value: "Realtime Portfolio v2" },
    { icon: FaCodeBranch, label: "Refactoring", value: "Component library" },
    { icon: FaHeadphones, label: "Listening to", value: "Lo-fi study beats" },
    { icon: FaCodeBranch, label: "Exploring", value: "Server Components" },
    { icon: FaCodeBranch, label: "Reading", value: "Designing Data-Intensive Apps" },
];

const CurrentlyWidget = ({ darkMode }) => {
    const [now, setNow] = useState(new Date());
    const [activityIdx, setActivityIdx] = useState(0);

    // Live clock (India time)
    useEffect(() => {
        const tick = setInterval(() => setNow(new Date()), 1000);
        return () => clearInterval(tick);
    }, []);

    // Rotate activity every ~3.5s
    useEffect(() => {
        const rot = setInterval(() => {
            setActivityIdx((i) => (i + 1) % ACTIVITIES.length);
        }, 3500);
        return () => clearInterval(rot);
    }, []);

    const time = now.toLocaleTimeString("en-IN", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
        timeZone: "Asia/Kolkata",
    });
    const date = now.toLocaleDateString("en-IN", {
        weekday: "short",
        day: "numeric",
        month: "short",
    });

    const activity = ACTIVITIES[activityIdx];
    const ActivityIcon = activity.icon;

    return (
        <div
            className={`relative overflow-hidden rounded-2xl border p-5 ${darkMode ? "bg-zinc-800/80 border-zinc-700" : "bg-white border-zinc-200"} shadow-lg`}
        >
            {/* Subtle radial gradient */}
            <div
                className={`absolute -top-20 -right-20 w-48 h-48 rounded-full blur-3xl opacity-20 ${darkMode ? "bg-emerald-500" : "bg-emerald-300"}`}
            />

            <div className="relative flex items-center justify-between gap-3 mb-4">
                <div className="flex items-center gap-2">
                    <motion.span
                        animate={{ scale: [1, 1.4, 1], opacity: [1, 0.5, 1] }}
                        transition={{ duration: 1.6, repeat: Infinity }}
                        className="inline-block w-2 h-2 rounded-full bg-emerald-500"
                    />
                    <span
                        className={`text-xs font-semibold uppercase tracking-wider ${darkMode ? "text-emerald-400" : "text-emerald-600"}`}
                    >
                        Currently
                    </span>
                </div>
                <FaCircle
                    className={`text-[8px] ${darkMode ? "text-zinc-600" : "text-zinc-300"}`}
                />
            </div>

            {/* Clock */}
            <div className="relative mb-4">
                <div
                    className={`font-mono text-3xl sm:text-4xl font-bold tracking-tight ${darkMode ? "text-white" : "text-zinc-900"}`}
                >
                    {time}
                    <span
                        className={`inline-block w-2 h-6 sm:h-8 ml-1 align-middle ${darkMode ? "bg-emerald-400" : "bg-emerald-500"} animate-pulse rounded-sm`}
                    />
                </div>
                <div
                    className={`text-xs mt-1 ${darkMode ? "text-zinc-400" : "text-zinc-500"}`}
                >
                    {date} · Bangalore, IN
                </div>
            </div>

            {/* Location pill */}
            <div className="relative flex items-center gap-2 mb-4">
                <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${darkMode ? "bg-zinc-700/80 text-zinc-300" : "bg-zinc-100 text-zinc-600"}`}
                >
                    <FaMapMarkerAlt className="text-rose-500" />
                    12.97°N, 77.59°E
                </span>
            </div>

            {/* Activity ticker */}
            <div
                className={`relative h-12 rounded-xl overflow-hidden ${darkMode ? "bg-zinc-900/70 border border-zinc-700" : "bg-zinc-50 border border-zinc-200"}`}
            >
                <AnimatePresence mode="wait">
                    <motion.div
                        key={activityIdx}
                        initial={{ y: 16, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: -16, opacity: 0 }}
                        transition={{ duration: 0.35, ease: "easeOut" }}
                        className="absolute inset-0 flex items-center gap-3 px-3"
                    >
                        <span
                            className={`flex-shrink-0 w-7 h-7 rounded-lg flex items-center justify-center bg-gradient-to-br from-orange-500 to-amber-500 text-white`}
                        >
                            <ActivityIcon size={12} />
                        </span>
                        <div className="min-w-0">
                            <div
                                className={`text-[10px] uppercase tracking-wider font-semibold ${darkMode ? "text-zinc-500" : "text-zinc-400"}`}
                            >
                                {activity.label}
                            </div>
                            <div
                                className={`text-sm font-medium truncate ${darkMode ? "text-white" : "text-zinc-900"}`}
                            >
                                {activity.value}
                            </div>
                        </div>
                    </motion.div>
                </AnimatePresence>
            </div>
        </div>
    );
};

CurrentlyWidget.propTypes = {
    darkMode: PropTypes.bool.isRequired,
};

export default CurrentlyWidget;
