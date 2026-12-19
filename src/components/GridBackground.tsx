export interface GridBackgroundProps {
  darkMode: boolean;
  size?: number;
  opacity?: number;
}

/**
 * Faint dotted/grid background that adapts to dark/light mode.
 * Uses CSS background-image gradients so it tiles without extra DOM.
 */
const GridBackground = ({
  darkMode,
  size = 40,
  opacity = 0.04,
}: GridBackgroundProps) => {
  const line = darkMode ? '#ffffff' : '#000000';
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 pointer-events-none"
      style={{
        opacity,
        backgroundImage: `linear-gradient(${line} 1px, transparent 1px), linear-gradient(90deg, ${line} 1px, transparent 1px)`,
        backgroundSize: `${size}px ${size}px`,
      }}
    />
  );
};

export default GridBackground;
