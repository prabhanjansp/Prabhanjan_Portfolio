import PropTypes from "prop-types";
import { motion } from "framer-motion";
import {
    FaUser,
    FaCode,
    FaTools,
    FaGraduationCap,
    FaBriefcase,
    FaFolder,
    FaFileAlt,
    FaTerminal,
    FaCheckCircle,
    FaExclamationTriangle,
    FaInfoCircle,
    FaCalendarAlt,
    FaMapMarkerAlt,
    FaExternalLinkAlt
} from "react-icons/fa";
import { TypeAnimation } from "react-type-animation";

const CommandOutput = ({ output,darkMode }) => {
    if (!output) return null;

    const renderEducation = (educationData) => {
        if (!Array.isArray(educationData) || educationData.length === 0) {
            return (
                <div className="text-zinc-500 text-sm font-mono">
                    No education data available.
                </div>
            );
        }

        return (
            <div className="space-y-4 mt-2">
                {educationData.map((edu, index) => (
                    <div
                        key={index}
                        className={`p-4 rounded-lg border ${darkMode
                                ? "bg-zinc-800/50 border-zinc-700"
                                : "bg-white border-zinc-200"
                            }`}
                    >
                        <div className="flex items-start gap-3 mb-2">
                            <div className="p-2 rounded-lg bg-gradient-to-r from-orange-500 to-rose-500 text-white">
                                <FaGraduationCap className="text-sm" />
                            </div>
                            <div className="flex-1">
                                <h4 className={`font-bold font-mono text-sm ${darkMode ? "text-white" : "text-zinc-900"
                                    }`}>
                                    {edu.degree}
                                </h4>
                                <p className={`text-xs font-mono ${darkMode ? "text-orange-400" : "text-orange-600"
                                    }`}>
                                    @ {edu.institution}
                                </p>
                            </div>
                        </div>

                        <div className="flex flex-wrap gap-2 mb-3">
                            <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-[10px] font-mono ${darkMode
                                    ? "bg-zinc-900 text-zinc-300 border border-zinc-700"
                                    : "bg-zinc-50 text-zinc-700 border border-zinc-200"
                                }`}>
                                <FaCalendarAlt className="text-[10px]" />
                                {edu.duration}
                            </span>
                            <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-[10px] font-mono ${darkMode
                                    ? "bg-zinc-900 text-zinc-300 border border-zinc-700"
                                    : "bg-zinc-50 text-zinc-700 border border-zinc-200"
                                }`}>
                                <FaMapMarkerAlt className="text-[10px]" />
                                {edu.location}
                            </span>
                        </div>

                        {edu.courses && edu.courses.length > 0 && (
                            <div>
                                <p className={`text-[10px] font-mono font-semibold uppercase tracking-wider mb-1.5 ${darkMode ? "text-zinc-400" : "text-zinc-500"
                                    }`}>
                                    Key Courses
                                </p>
                                <ul className="grid grid-cols-2 gap-1">
                                    {edu.courses.map((course, i) => (
                                        <li key={i} className={`text-[11px] font-mono flex items-center gap-1 ${darkMode ? "text-zinc-300" : "text-zinc-700"
                                            }`}>
                                            <span className="text-orange-500">▸</span>
                                            {course}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        );
    };

    const renderContent = () => {
        switch (output.type) {
            case "info":
                return (
                    <div className="flex items-start gap-2">
                        <FaInfoCircle className="text-blue-400 mt-0.5 flex-shrink-0" />
                        <div>
                            {output.title && (
                                <span className={`text-xs font-mono font-semibold ${darkMode ? "text-blue-400" : "text-blue-600"
                                    }`}>
                                    [{output.title}]
                                </span>
                            )}
                            <p className="font-mono text-sm">{output.content}</p>
                        </div>
                    </div>
                );

            case "error":
                return (
                    <div className="flex items-start gap-2">
                        <FaExclamationTriangle className="text-red-400 mt-0.5 flex-shrink-0" />
                        <div>
                            {output.title && (
                                <span className={`text-xs font-mono font-semibold ${darkMode ? "text-red-400" : "text-red-600"
                                    }`}>
                                    [{output.title}]
                                </span>
                            )}
                            <p className="font-mono text-sm text-red-400">{output.content}</p>
                        </div>
                    </div>
                );

            case "list":
                return (
                    <div>
                        {output.title && (
                            <span className={`text-xs font-mono font-semibold ${darkMode ? "text-amber-400" : "text-amber-600"
                                }`}>
                                [{output.title}]
                            </span>
                        )}
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mt-2">
                            {output.items?.map((item, idx) => (
                                <div
                                    key={idx}
                                    className={`flex items-center gap-2 px-3 py-2 rounded-lg font-mono text-xs ${item.className || (darkMode ? "bg-zinc-800/50 text-zinc-300" : "bg-zinc-50 text-zinc-700")
                                        }`}
                                >
                                    <span>{item.icon}</span>
                                    <span>{item.name}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                );

            case "bio":
                return (
                    <div>
                        {output.title && (
                            <span className={`text-xs font-mono font-semibold ${darkMode ? "text-green-400" : "text-green-600"
                                }`}>
                                [{output.title}]
                            </span>
                        )}
                        <p className="font-mono text-sm mt-1">{output.content}</p>
                    </div>
                );

            case "skills":
                return (
                    <div>
                        {output.title && (
                            <span className={`text-xs font-mono font-semibold ${darkMode ? "text-amber-400" : "text-amber-600"
                                }`}>
                                [{output.title}]
                            </span>
                        )}
                        <div className="space-y-2 mt-2">
                            {output.items?.map((skill, idx) => (
                                <div key={idx} className="flex items-center gap-3">
                                    <span className="font-mono text-sm w-32">{skill.name}</span>
                                    <div className="flex-1 h-2 bg-zinc-700 rounded-full overflow-hidden">
                                        <div
                                            className="h-full bg-gradient-to-r from-orange-500 to-rose-500 rounded-full transition-all duration-500"
                                            style={{ width: `${skill.level}%` }}
                                        />
                                    </div>
                                    <span className="font-mono text-xs text-zinc-400 w-8 text-right">
                                        {skill.level}%
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                );

            case "experience":
                return (
                    <div>
                        {output.title && (
                            <span className={`text-xs font-mono font-semibold ${darkMode ? "text-sky-400" : "text-sky-600"
                                }`}>
                                [{output.title}]
                            </span>
                        )}
                        <p className="font-mono text-sm mt-1">{output.content}</p>
                    </div>
                );

            case "education":
                return (
                    <div>
                        {output.title && (
                            <span className={`text-xs font-mono font-semibold ${darkMode ? "text-violet-400" : "text-violet-600"
                                }`}>
                                [{output.title}]
                            </span>
                        )}
                        {renderEducation(output.content || output.data)}
                    </div>
                );

            case "date":
                return (
                    <div className="flex items-start gap-2">
                        <FaCalendarAlt className="text-amber-400 mt-0.5 flex-shrink-0" />
                        <div>
                            {output.title && (
                                <span className={`text-xs font-mono font-semibold ${darkMode ? "text-amber-400" : "text-amber-600"
                                    }`}>
                                    [{output.title}]
                                </span>
                            )}
                            <p className="font-mono text-sm">{new Date().toLocaleString()}</p>
                        </div>
                    </div>
                );

            case "help":
                return (
                    <div>
                        {output.title && (
                            <span className={`text-xs font-mono font-semibold ${darkMode ? "text-emerald-400" : "text-emerald-600"
                                }`}>
                                [{output.title}]
                            </span>
                        )}
                        <div className="space-y-3 mt-2">
                            {output.groups?.map((group, idx) => (
                                <div key={idx}>
                                    <p className={`text-[10px] font-mono font-semibold uppercase tracking-wider ${darkMode ? "text-zinc-400" : "text-zinc-500"
                                        }`}>
                                        {group.label}
                                    </p>
                                    <div className="flex flex-wrap gap-1 mt-1">
                                        {group.items.map((item, i) => (
                                            <span
                                                key={i}
                                                className={`px-2 py-0.5 rounded font-mono text-xs ${darkMode
                                                        ? "bg-zinc-800 text-zinc-300 border border-zinc-700"
                                                        : "bg-zinc-100 text-zinc-700 border border-zinc-200"
                                                    }`}
                                            >
                                                {item}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                );

            case "download":
                return (
                    <div className="flex items-start gap-2">
                        <FaCheckCircle className="text-green-400 mt-0.5 flex-shrink-0" />
                        <div>
                            {output.title && (
                                <span className={`text-xs font-mono font-semibold ${darkMode ? "text-green-400" : "text-green-600"
                                    }`}>
                                    [{output.title}]
                                </span>
                            )}
                            <p className="font-mono text-sm">{output.content}</p>
                        </div>
                    </div>
                );

            case "exit":
                return (
                    <div className="flex items-start gap-2">
                        <FaTerminal className="text-red-400 mt-0.5 flex-shrink-0" />
                        <div>
                            {output.title && (
                                <span className={`text-xs font-mono font-semibold ${darkMode ? "text-red-400" : "text-red-600"
                                    }`}>
                                    [{output.title}]
                                </span>
                            )}
                            <p className="font-mono text-sm">{output.content}</p>
                        </div>
                    </div>
                );

            case "navigation":
                return (
                    <div className="flex items-start gap-2">
                        <FaExternalLinkAlt className="text-blue-400 mt-0.5 flex-shrink-0" />
                        <div>
                            {output.title && (
                                <span className={`text-xs font-mono font-semibold ${darkMode ? "text-blue-400" : "text-blue-600"
                                    }`}>
                                    [{output.title}]
                                </span>
                            )}
                            <p className="font-mono text-sm">{output.content}</p>
                        </div>
                    </div>
                );

            default:
                return (
                    <div className="flex items-start gap-2">
                        <FaFileAlt className="text-zinc-400 mt-0.5 flex-shrink-0" />
                        <div>
                            {output.title && (
                                <span className={`text-xs font-mono font-semibold ${darkMode ? "text-zinc-400" : "text-zinc-500"
                                    }`}>
                                    [{output.title}]
                                </span>
                            )}
                            <p className="font-mono text-sm">{String(output.content)}</p>
                        </div>
                    </div>
                );
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            className="px-4 py-3 font-mono text-sm"
        >
            <div className="flex items-start gap-2">
                <span className="text-green-400 text-xs font-mono select-none">$</span>
                <div className="flex-1 min-w-0">
                    {renderContent()}
                </div>
            </div>
        </motion.div>
    );
};

CommandOutput.propTypes = {
    output: PropTypes.shape({
        type: PropTypes.string.isRequired,
        title: PropTypes.string,
        content: PropTypes.any,
        items: PropTypes.array,
        groups: PropTypes.array,
        data: PropTypes.array,
        action: PropTypes.string,
        section: PropTypes.string,
        className: PropTypes.string,
        darkMode: PropTypes.bool,
    }).isRequired,
};

export default CommandOutput;