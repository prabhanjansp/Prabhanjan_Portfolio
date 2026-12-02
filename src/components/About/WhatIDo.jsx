import PropTypes from "prop-types";
import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { FaPaintBrush, FaCogs, FaBolt } from "react-icons/fa";

const SERVICES = [
    {
        id: "build",
        icon: FaPaintBrush,
        title: "Design → Build",
        desc: "Translate Figma into pixel-perfect, responsive React interfaces with smooth interactions and accessible markup.",
        accent: "from-orange-500 to-rose-500",
        tags: ["React", "Tailwind", "Framer Motion"],
    },
    {
        id: "scale",
        icon: FaCogs,
        title: "Architect & Scale",
        desc: "Design component systems, state architecture, and data flows that hold up as features and teams grow.",
        accent: "from-sky-500 to-indigo-500",
        tags: ["Next.js", "Redux", "TypeScript"],
    },
    {
        id: "optimize",
        icon: FaBolt,
        title: "Ship & Optimize",
        desc: "Profile bundles, tune renders, and ship fast experiences — measured in Core Web Vitals, not megabytes.",
        accent: "from-emerald-500 to-teal-500",
        tags: ["Performance", "A11y", "Testing"],
    },
];

const WhatIDo = ({ darkMode }) => {
    const containerRef = useRef(null);
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

    const handleMouseMove = (e) => {
        const rect = containerRef.current?.getBoundingClientRect();
        if (!rect) return;
        setMousePos({
            x: ((e.clientX - rect.left) / rect.width - 0.5) * 2,
            y: ((e.clientY - rect.top) / rect.height - 0.5) * 2,
        });
    };

    return (
        <div
            ref={containerRef}
            onMouseMove={handleMouseMove}
            className="grid grid-cols-1 md:grid-cols-3 gap-4"
        >
            {SERVICES.map((service, idx) => {
                const Icon = service.icon;
                const tiltX = mousePos.y * -4;
                const tiltY = mousePos.x * 4;
                return (
                    <motion.div
                        key={service.id}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{
                            duration: 0.5,
                            delay: idx * 0.1,
                            ease: "easeOut",
                        }}
                        style={{
                            transform: `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`,
                            transition: "transform 0.2s ease-out",
                        }}
                        className={`group relative overflow-hidden rounded-2xl p-5 sm:p-6 border ${darkMode ? "bg-zinc-800/80 border-zinc-700 hover:border-orange-500/60" : "bg-white border-zinc-200 hover:border-orange-400"} shadow-lg cursor-default`}
                    >
                        {/* Hover gradient bloom */}
                        <div
                            className={`absolute -top-16 -right-16 w-40 h-40 rounded-full blur-3xl opacity-0 group-hover:opacity-30 transition-opacity duration-500 bg-gradient-to-br ${service.accent}`}
                        />
                        {/* Animated border on hover */}
                        <div
                            className={`absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none bg-gradient-to-br ${service.accent}`}
                            style={{
                                WebkitMaskImage:
                                    "linear-gradient(#000,#000), linear-gradient(#000,#000)",
                                WebkitMaskComposite: "xor",
                                maskComposite: "exclude",
                                padding: "1.5px",
                            }}
                        />

                        <div className="relative">
                            <div
                                className={`w-12 h-12 rounded-2xl flex items-center justify-center bg-gradient-to-br ${service.accent} text-white shadow-lg mb-4 group-hover:scale-110 transition-transform duration-300`}
                            >
                                <Icon size={20} />
                            </div>

                            <h3
                                className={`text-lg sm:text-xl font-bold mb-2 ${darkMode ? "text-white" : "text-zinc-900"}`}
                            >
                                {service.title}
                            </h3>

                            <p
                                className={`text-sm leading-relaxed mb-4 ${darkMode ? "text-zinc-400" : "text-zinc-600"}`}
                            >
                                {service.desc}
                            </p>

                            <div className="flex flex-wrap gap-1.5">
                                {service.tags.map((tag) => (
                                    <span
                                        key={tag}
                                        className={`text-[10px] font-semibold uppercase tracking-wider px-2 py-1 rounded-md ${darkMode ? "bg-zinc-700/80 text-zinc-300" : "bg-zinc-100 text-zinc-600"}`}
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                );
            })}
        </div>
    );
};

WhatIDo.propTypes = {
    darkMode: PropTypes.bool.isRequired,
};

export default WhatIDo;
