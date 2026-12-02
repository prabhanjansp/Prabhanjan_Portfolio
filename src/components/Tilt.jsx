import PropTypes from "prop-types";
import { useRef } from "react";

/**
 * Wraps children in a mouse-following 3D tilt effect.
 * Pure CSS transforms — no extra deps.
 */
const Tilt = ({ children, max = 8, scale = 1.02, className = "" }) => {
    const ref = useRef(null);

    const handleMouseMove = (e) => {
        const el = ref.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
        el.style.transform = `perspective(1000px) rotateX(${y * -max}deg) rotateY(${x * max}deg) scale(${scale})`;
    };

    const handleMouseLeave = () => {
        if (ref.current) {
            ref.current.style.transform =
                "perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)";
        }
    };

    return (
        <div
            ref={ref}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className={className}
            style={{
                transition: "transform 0.18s ease-out",
                transformStyle: "preserve-3d",
                willChange: "transform",
            }}
        >
            {children}
        </div>
    );
};

Tilt.propTypes = {
    children: PropTypes.node.isRequired,
    max: PropTypes.number,
    scale: PropTypes.number,
    className: PropTypes.string,
};

export default Tilt;
