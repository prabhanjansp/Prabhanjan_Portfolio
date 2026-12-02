import PropTypes from "prop-types";
import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";
import Terminal from "./Terminal/Terminal";
import ProfileCard from "./ProfileCard/ProfileCard";
import Tilt from "./Tilt";
import GridBackground from "./GridBackground";
import CurrentlyWidget from "./About/CurrentlyWidget";
import WhatIDo from "./About/WhatIDo";
import TechOrbit from "./About/TechOrbit";

// Add JetBrains Mono font to the component
const fontStyle = `
  @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&display=swap');
`;

const SectionHeading = ({ eyebrow, title, darkMode }) => (
    <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.5 }}
        className="flex items-center gap-3 mb-6"
    >
        <span
            className={`text-[10px] sm:text-xs font-mono font-semibold uppercase tracking-[0.25em] ${darkMode ? "text-orange-400" : "text-orange-600"}`}
        >
            {eyebrow}
        </span>
        <span
            className={`flex-1 h-px ${darkMode ? "bg-zinc-700" : "bg-zinc-200"}`}
        />
        <h2
            className={`text-xl sm:text-2xl font-bold ${darkMode ? "text-white" : "text-zinc-900"}`}
        >
            {title}
        </h2>
    </motion.div>
);

SectionHeading.propTypes = {
    eyebrow: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    darkMode: PropTypes.bool.isRequired,
};

const About = ({ darkMode, id }) => {
    return (
        <>
            <Helmet>
                <title>Prabhanjan | Frontend Developer (React)</title>
                <meta
                    name="description"
                    content="Prabhanjan is a Frontend Developer with 3+ years of experience in React, JavaScript, Next.js, and modern UI development."
                />
                <meta
                    name="google-site-verification"
                    content="mY2dKAWA12GoDucUcqN0BhqcMCw4wMd9MXKVcuvnMqM"
                />
                <meta
                    name="keywords"
                    content="Prabhanjan, React Developer, Frontend Developer, JavaScript, Portfolio, Bangalore"
                />
                <meta name="author" content="Prabhanjan" />
                <meta property="og:title" content="Prabhanjan | Frontend Developer" />
                <meta
                    property="og:description"
                    content="React Frontend Developer specializing in scalable UI, performance, and modern web apps."
                />
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://prabhanjansp.web.app/#about" />
                <meta
                    property="og:image"
                    content="https://prabhanjansp.web.app/#about"
                />
                <meta name="twitter:card" content="summary_large_image" />
                <style>{fontStyle}</style>
            </Helmet>

            <motion.section
                id={id}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className={`relative min-h-screen pt-16 pb-10 px-4 sm:px-6 lg:px-8 overflow-hidden ${darkMode ? "bg-zinc-900" : "bg-zinc-50"}`}
            >
                {/* Background decoration — matches Experience */}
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

                <div className="container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 relative z-10">
                    {/* Section intro */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="mb-6 lg:mb-8 max-w-3xl"
                    >
                        <span
                            className={`inline-flex items-center gap-2 text-[10px] sm:text-xs font-mono font-semibold uppercase tracking-[0.25em] ${darkMode ? "text-orange-400" : "text-orange-600"} mb-3`}
                        >
                            <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse" />
                            About me
                        </span>
                        <h1
                            className={`text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight ${darkMode ? "text-white" : "text-zinc-900"}`}
                        >
                            Building{" "}
                            <span className="bg-gradient-to-r from-orange-500 via-rose-500 to-indigo-500 bg-clip-text text-transparent">
                                interfaces
                            </span>{" "}
                            that feel{" "}
                            <span className="bg-gradient-to-r from-orange-500 via-rose-500 to-indigo-500 bg-clip-text text-transparent">
                                alive
                            </span>
                            .
                        </h1>
                    </motion.div>

                    {/* Hero row: Terminal + Profile + Currently */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 mb-8 lg:mb-10">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6 }}
                            className="lg:col-span-7 order-1"
                        >
                            <Terminal darkMode={darkMode} />
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6, delay: 0.15 }}
                            className="lg:col-span-5 order-2 flex flex-col gap-6"
                        >
                            <Tilt>
                                <ProfileCard darkMode={darkMode} />
                            </Tilt>
                            <CurrentlyWidget darkMode={darkMode} />
                        </motion.div>
                    </div>

                    {/* What I Do */}
                    <div className="mb-8 lg:mb-10">
                        <SectionHeading
                            eyebrow="// what i do"
                            title="How I work"
                            darkMode={darkMode}
                        />
                        <WhatIDo darkMode={darkMode} />
                    </div>

                    {/* Stack orbit */}
                    <div className="mb-4">
                        <SectionHeading
                            eyebrow="// tech stack"
                            title="In orbit"
                            darkMode={darkMode}
                        />
                        <div className="flex justify-center">
                            <TechOrbit darkMode={darkMode} />
                        </div>
                    </div>
                </div>
            </motion.section>
        </>
    );
};

About.propTypes = {
    darkMode: PropTypes.bool.isRequired,
    id: PropTypes.string.isRequired,
};

export default About;