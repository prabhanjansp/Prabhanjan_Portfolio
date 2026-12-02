import PropTypes from "prop-types";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
    FaCode,
    FaRocket,
    FaLayerGroup,
    FaMugHot,
} from "react-icons/fa";

const STATS = [
    {
        id: "years",
        value: 3,
        suffix: "+",
        label: "Years Building",
        icon: FaCode,
        accent: "from-orange-500 to-amber-500",
    },
    {
        id: "projects",
        value: 25,
        suffix: "+",
        label: "Projects Shipped",
        icon: FaRocket,
        accent: "from-rose-500 to-pink-500",
    },
    {
        id: "stack",
        value: 18,
        suffix: "+",
        label: "In My Stack",
        icon: FaLayerGroup,
        accent: "from-sky-500 to-indigo-500",
    },
    {
        id: "coffee",
        value: 1240,
        suffix: "",
        label: "Cups of Coffee",
        icon: FaMugHot,
        accent: "from-emerald-500 to-teal-500",
    },
];

function Counter({ to, suffix, start }) {
    const [value, setValue] = useState(0);

    useEffect(() => {
        if (!start) return undefined;
        const duration = 1400;
        const steps = 60;
        const increment = to / steps;
        let current = 0;
        const tick = () => {
            current += increment;
            if (current >= to) {
                setValue(to);
                return;
            }
            setValue(Math.floor(current));
            requestAnimationFrame(tick);
        };
        const raf = requestAnimationFrame(tick);
        const timeout = setTimeout(() => setValue(to), duration + 100);
        return () => {
            cancelAnimationFrame(raf);
            clearTimeout(timeout);
        };
    }, [start, to]);

    const display = value >= 1000 ? value.toLocaleString() : value;
    return (
        <span className="tabular-nums">
            {display}
            {suffix}
        </span>
    );
}

Counter.propTypes = {
    to: PropTypes.number.isRequired,
    suffix: PropTypes.string,
    start: PropTypes.bool.isRequired,
};

const StatsGrid = ({ darkMode }) => {
    const ref = useRef(null);
    const [inView, setInView] = useState(false);

    useEffect(() => {
        if (!ref.current) return undefined;
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setInView(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.3 }
        );
        observer.observe(ref.current);
        return () => observer.disconnect();
    }, []);

    return (
        <div
            ref={ref}
            className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4"
        >
            {STATS.map((stat, idx) => {
                const Icon = stat.icon;
                return (
                    <motion.div
                        key={stat.id}
                        initial={{ opacity: 0, y: 24 }}
                        animate={inView ? { opacity: 1, y: 0 } : {}}
                        transition={{
                            duration: 0.5,
                            delay: idx * 0.08,
                            ease: "easeOut",
                        }}
                        whileHover={{ y: -4 }}
                        className={`relative overflow-hidden rounded-2xl p-4 sm:p-5 border ${darkMode ? "bg-zinc-800/80 border-zinc-700 hover:border-orange-500/50" : "bg-white border-zinc-200 hover:border-orange-400"} shadow-lg transition-colors group`}
                    >
                        {/* Subtle gradient sheen */}
                        <div
                            className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br ${stat.accent}`}
                            style={{ filter: "blur(40px)", opacity: 0.08 }}
                        />
                        <div className="relative flex flex-col gap-3">
                            <div
                                className={`w-10 h-10 rounded-xl flex items-center justify-center bg-gradient-to-br ${stat.accent} text-white shadow-md`}
                            >
                                <Icon size={18} />
                            </div>
                            <div>
                                <div
                                    className={`text-2xl sm:text-3xl font-extrabold ${darkMode ? "text-white" : "text-zinc-900"}`}
                                >
                                    <Counter
                                        to={stat.value}
                                        suffix={stat.suffix}
                                        start={inView}
                                    />
                                </div>
                                <div
                                    className={`text-xs sm:text-sm mt-1 font-medium ${darkMode ? "text-zinc-400" : "text-zinc-500"}`}
                                >
                                    {stat.label}
                                </div>
                            </div>
                        </div>
                    </motion.div>
                );
            })}
        </div>
    );
};

StatsGrid.propTypes = {
    darkMode: PropTypes.bool.isRequired,
};

export default StatsGrid;
