import { useEffect, useMemo } from 'react';
import * as THREE from 'three';

export type AtmosphereTimeOfDay = 'day' | 'golden' | 'night';

interface SkyDomeProps {
  mood: AtmosphereTimeOfDay;
  sunPosition: [number, number, number];
}

const SKY_COLORS: Record<
  AtmosphereTimeOfDay,
  {
    top: string;
    horizon: string;
    bottom: string;
    glow: string;
    glowStrength: number;
  }
> = {
  day: {
    top: '#1d4ed8',
    horizon: '#bae6fd',
    bottom: '#52525b',
    glow: '#fef9c3',
    glowStrength: 0.45,
  },
  golden: {
    top: '#18181b',
    horizon: '#fb923c',
    bottom: '#3f3f46',
    glow: '#fde68a',
    glowStrength: 0.78,
  },
  night: {
    top: '#09090b',
    horizon: '#27272a',
    bottom: '#09090b',
    glow: '#fb923c',
    glowStrength: 0.35,
  },
};

export function SkyDome({ mood, sunPosition }: SkyDomeProps) {
  const palette = SKY_COLORS[mood];

  const shaderMaterial = useMemo(() => {
    const sunDir = new THREE.Vector3(...sunPosition).normalize();
    return new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      uniforms: {
        uTopColor: { value: new THREE.Color(palette.top) },
        uHorizonColor: { value: new THREE.Color(palette.horizon) },
        uBottomColor: { value: new THREE.Color(palette.bottom) },
        uGlowColor: { value: new THREE.Color(palette.glow) },
        uGlowStrength: { value: palette.glowStrength },
        uSunDir: { value: sunDir },
      },
      vertexShader: /* glsl */ `
        varying vec3 vWorldPosition;
        void main() {
          vec4 worldPosition = modelMatrix * vec4(position, 1.0);
          vWorldPosition = worldPosition.xyz;
          gl_Position = projectionMatrix * viewMatrix * worldPosition;
        }
      `,
      fragmentShader: /* glsl */ `
        uniform vec3 uTopColor;
        uniform vec3 uHorizonColor;
        uniform vec3 uBottomColor;
        uniform vec3 uGlowColor;
        uniform float uGlowStrength;
        uniform vec3 uSunDir;
        varying vec3 vWorldPosition;

        void main() {
          vec3 viewDir = normalize(vWorldPosition);
          float h = viewDir.y;
          vec3 skyColor = mix(uHorizonColor, uTopColor, pow(max(h, 0.0), 0.62));
          float sunDot = max(dot(viewDir, normalize(uSunDir)), 0.0);
          float halo = pow(sunDot, 16.0) * 0.45 + pow(sunDot, 180.0) * 0.9;
          skyColor += uGlowColor * halo * uGlowStrength * smoothstep(-0.05, 0.15, h);
          vec3 finalColor = mix(uBottomColor, skyColor, smoothstep(-0.12, 0.04, h));
          gl_FragColor = vec4(finalColor, 1.0);
        }
      `,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    shaderMaterial.uniforms.uTopColor.value.set(palette.top);
    shaderMaterial.uniforms.uHorizonColor.value.set(palette.horizon);
    shaderMaterial.uniforms.uBottomColor.value.set(palette.bottom);
    shaderMaterial.uniforms.uGlowColor.value.set(palette.glow);
    shaderMaterial.uniforms.uGlowStrength.value = palette.glowStrength;
    shaderMaterial.uniforms.uSunDir.value
      .set(sunPosition[0], sunPosition[1], sunPosition[2])
      .normalize();
  }, [
    palette.bottom,
    palette.glow,
    palette.glowStrength,
    palette.horizon,
    palette.top,
    shaderMaterial,
    sunPosition,
  ]);

  useEffect(() => {
    return () => {
      shaderMaterial.dispose();
    };
  }, [shaderMaterial]);

  return (
    <mesh name="sky-dome" frustumCulled={false}>
      <sphereGeometry args={[260, 24, 16]} />
      <primitive object={shaderMaterial} attach="material" />
    </mesh>
  );
}
