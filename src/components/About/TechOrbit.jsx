import PropTypes from "prop-types";
import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import {
    SiReact,
    SiJavascript,
    SiTailwindcss,
    SiNextdotjs,
    SiNodedotjs,
    SiTypescript,
    SiFirebase,
    SiGit,
} from "react-icons/si";
import { FaCode } from "react-icons/fa";

const TECH = [
    { id: "react", icon: SiReact, color: "#61DAFB", label: "React" },
    { id: "js", icon: SiJavascript, color: "#F7DF1E", label: "JavaScript" },
    { id: "ts", icon: SiTypescript, color: "#3178C6", label: "TypeScript" },
    { id: "next", icon: SiNextdotjs, color: "#FFFFFF", label: "Next.js" },
    { id: "tailwind", icon: SiTailwindcss, color: "#06B6D4", label: "Tailwind" },
    { id: "node", icon: SiNodedotjs, color: "#339933", label: "Node" },
    { id: "firebase", icon: SiFirebase, color: "#FFCA28", label: "Firebase" },
    { id: "git", icon: SiGit, color: "#F05032", label: "Git" },
];

const TechOrbit = ({ darkMode }) => {
    const containerRef = useRef(null);
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const rotateX = useSpring(useTransform(mouseY, [-1, 1], [12, -12]), {
        stiffness: 80,
        damping: 18,
    });
    const rotateY = useSpring(useTransform(mouseX, [-1, 1], [-12, 12]), {
        stiffness: 80,
        damping: 18,
    });

    const [size, setSize] = useState(320);

    useEffect(() => {
        const update = () => {
            if (containerRef.current) {
                setSize(containerRef.current.offsetWidth);
            }
        };
        update();
        window.addEventListener("resize", update);
        return () => window.removeEventListener("resize", update);
    }, []);

    const handleMouseMove = (e) => {
        const rect = containerRef.current?.getBoundingClientRect();
        if (!rect) return;
        const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
        mouseX.set(x);
        mouseY.set(y);
    };

    const handleMouseLeave = () => {
        mouseX.set(0);
        mouseY.set(0);
    };

    const radius = size * 0.38;

    return (
        <div
            ref={containerRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className={`relative w-full aspect-square max-w-[360px] mx-auto rounded-2xl overflow-hidden border ${darkMode ? "border-zinc-700 bg-zinc-800/40" : "border-zinc-200 bg-white"} shadow-lg`}
        >
            {/* Grid background */}
            <div
                className="absolute inset-0 opacity-30"
                style={{
                    backgroundImage: darkMode
                        ? "radial-gradient(circle at center, rgba(255,255,255,0.08) 1px, transparent 1px)"
                        : "radial-gradient(circle at center, rgba(0,0,0,0.08) 1px, transparent 1px)",
                    backgroundSize: "16px 16px",
                }}
            />

            {/* Glow */}
            <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 via-transparent to-indigo-500/10" />

            <motion.div
                className="absolute inset-0 flex items-center justify-center"
                style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
            >
                {/* Orbit rings */}
                <div
                    className={`absolute rounded-full border ${darkMode ? "border-zinc-700/60" : "border-zinc-300/60"}`}
                    style={{ width: radius * 2, height: radius * 2 }}
                />
                <div
                    className={`absolute rounded-full border border-dashed ${darkMode ? "border-zinc-700/40" : "border-zinc-300/40"}`}
                    style={{ width: radius * 1.4, height: radius * 1.4 }}
                />

                {/* Central core */}
                <motion.div
                    animate={{ scale: [1, 1.06, 1] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                    className="relative w-20 h-20 rounded-2xl flex items-center justify-center bg-gradient-to-br from-orange-500 to-rose-500 text-white shadow-2xl shadow-orange-500/40"
                    style={{ transform: "translateZ(20px)" }}
                >
                    <FaCode size={28} />
                    <span className="absolute inset-0 rounded-2xl bg-orange-500/30 blur-xl -z-10" />
                </motion.div>

                {/* Orbiting tech chips */}
                {TECH.map((tech, idx) => {
                    const angle = (360 / TECH.length) * idx;
                    const Icon = tech.icon;
                    return (
                        <motion.div
                            key={tech.id}
                            className="absolute"
                            style={{
                                left: `calc(50% + ${Math.cos((angle * Math.PI) / 180) * radius}px)`,
                                top: `calc(50% + ${Math.sin((angle * Math.PI) / 180) * radius}px)`,
                                transform: "translate(-50%, -50%)",
                                transformStyle: "preserve-3d",
                            }}
                            animate={{ z: [0, 6, 0] }}
                            transition={{
                                duration: 4,
                                repeat: Infinity,
                                delay: idx * 0.3,
                                ease: "easeInOut",
                            }}
                        >
                            <motion.div
                                animate={{ rotate: 360 }}
                                transition={{
                                    duration: 30,
                                    repeat: Infinity,
                                    ease: "linear",
                                }}
                                style={{ animationPlayState: "running" }}
                            >
                                <div
                                    className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center ${darkMode ? "bg-zinc-900" : "bg-white"} shadow-lg border ${darkMode ? "border-zinc-700" : "border-zinc-200"}`}
                                    title={tech.label}
                                >
                                    <Icon
                                        size={20}
                                        style={{ color: tech.color }}
                                        className="sm:!text-[24px]"
                                    />
                                </div>
                            </motion.div>
                        </motion.div>
                    );
                })}

                {/* Outer slow orbit ring (decorative) */}
                <motion.div
                    className="absolute rounded-full border border-orange-500/20"
                  style={{ width: radius * 2.6, height: radius * 2.6 }}
                    animate={{ rotate: 360 }}
                    transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                >
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-orange-500 shadow-lg shadow-orange-500/50" />
                </motion.div>
            </motion.div>

            {/* Caption */}
            <div className="absolute bottom-3 left-0 right-0 text-center">
                <span
                    className={`text-[10px] uppercase tracking-[0.25em] font-semibold ${darkMode ? "text-zinc-500" : "text-zinc-400"}`}
                >
                    My Stack · Hover to tilt
                </span>
            </div>
        </div>
    );
};

TechOrbit.propTypes = {
    darkMode: PropTypes.bool.isRequired,
};

export default TechOrbit;
