import { usePortfolioStore } from '@/store/usePortfolioStore';
import { SkyDome, type AtmosphereTimeOfDay } from './SkyDome';

interface LightingAndSkyProps {
  mood: AtmosphereTimeOfDay;
}

const LIGHTING_PRESETS: Record<
  AtmosphereTimeOfDay,
  {
    fogColor: string;
    sunPosition: [number, number, number];
    sunColor: string;
    sunIntensity: number;
    fillPosition: [number, number, number];
    fillColor: string;
    fillIntensity: number;
    hemiSky: string;
    hemiGround: string;
    hemiIntensity: number;
    ambientIntensity: number;
  }
> = {
  day: {
    fogColor: '#bfe3f7',
    sunPosition: [48, 64, 36],
    sunColor: '#fffdf2',
    sunIntensity: 2.35,
    fillPosition: [-42, 26, -34],
    fillColor: '#fed7aa',
    fillIntensity: 0.45,
    hemiSky: '#e0f2fe',
    hemiGround: '#43593f',
    hemiIntensity: 0.85,
    ambientIntensity: 0.4,
  },
  golden: {
    fogColor: '#eab38f',
    sunPosition: [-58, 26, -42],
    sunColor: '#fb923c',
    sunIntensity: 2.45,
    fillPosition: [40, 22, 35],
    fillColor: '#818cf8',
    fillIntensity: 0.4,
    hemiSky: '#fed7aa',
    hemiGround: '#27272a',
    hemiIntensity: 0.74,
    ambientIntensity: 0.34,
  },
  night: {
    fogColor: '#09090b',
    sunPosition: [-35, 52, 42],
    sunColor: '#e4e4e7',
    sunIntensity: 1.2,
    fillPosition: [38, 24, -40],
    fillColor: '#f97316',
    fillIntensity: 0.42,
    hemiSky: '#52525b',
    hemiGround: '#18181b',
    hemiIntensity: 0.72,
    ambientIntensity: 0.42,
  },
};

export function LightingAndSky({ mood }: LightingAndSkyProps) {
  const qualitySettings = usePortfolioStore((state) => state.qualitySettings);
  const preset = LIGHTING_PRESETS[mood];

  return (
    <>
      <color attach="background" args={[preset.fogColor]} />
      <fog attach="fog" args={[preset.fogColor, 115, 395]} />

      <SkyDome mood={mood} sunPosition={preset.sunPosition} />

      <ambientLight intensity={preset.ambientIntensity} color="#ffffff" />

      <hemisphereLight
        args={[preset.hemiSky, preset.hemiGround, preset.hemiIntensity]}
      />

      {/* Primary Key Sun / Moon Light with Soft Shadows */}
      <directionalLight
        position={preset.sunPosition}
        color={preset.sunColor}
        intensity={preset.sunIntensity}
        castShadow={qualitySettings.shadowsEnabled}
        shadow-mapSize-width={qualitySettings.shadowMapSize}
        shadow-mapSize-height={qualitySettings.shadowMapSize}
        shadow-camera-near={5}
        shadow-camera-far={290}
        shadow-camera-left={-105}
        shadow-camera-right={105}
        shadow-camera-top={110}
        shadow-camera-bottom={-110}
        shadow-bias={-0.0004}
      />

      {/* Opposite Rim / Fill Light for 3D Silhouette Depth */}
      <directionalLight
        position={preset.fillPosition}
        color={preset.fillColor}
        intensity={preset.fillIntensity}
      />
    </>
  );
}
