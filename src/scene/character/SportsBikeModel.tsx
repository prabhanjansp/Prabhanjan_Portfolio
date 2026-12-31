import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { BIKE_PAINT_MAP } from '@/data/world';
import { usePortfolioStore, worldRuntime } from '@/store/usePortfolioStore';
import { damp } from '@/utils/math';

const WHEEL_RADIUS = 0.38;
const REAR_AXLE_Z = -0.92;
const SPOKE_ANGLES = [0, Math.PI / 3, (2 * Math.PI) / 3];

interface SportWheelProps {
  tireWidth: number;
  rimColor: string;
  caliperColor: string;
  shadowsEnabled: boolean;
  includeBrakeScoops?: boolean;
}

function SportWheel({
  tireWidth,
  rimColor,
  caliperColor,
  shadowsEnabled,
  includeBrakeScoops = false,
}: SportWheelProps) {
  return (
    <group>
      {/* MotoGP Slick Racing Tire */}
      <mesh
        rotation={[0, Math.PI / 2, 0]}
        scale={[1, 1, tireWidth / 0.21]}
        castShadow={shadowsEnabled}
      >
        <torusGeometry args={[0.275, 0.105, 16, 32]} />
        <meshStandardMaterial color="#18181b" roughness={0.72} metalness={0.1} />
      </mesh>

      {/* Colored Tire Compound Sidewall Stripe (MotoGP Soft/Medium Marker) */}
      {[-1, 1].map((side) => (
        <mesh
          key={side}
          position={[side * (tireWidth * 0.44), 0, 0]}
          rotation={[0, Math.PI / 2, 0]}
        >
          <torusGeometry args={[0.28, 0.011, 6, 32]} />
          <meshStandardMaterial color={rimColor} roughness={0.35} />
        </mesh>
      ))}

      {/* Forged Magnesium Wheel Barrel */}
      <mesh rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.232, 0.232, tireWidth * 0.7, 20]} />
        <meshStandardMaterial color="#27272a" roughness={0.3} metalness={0.78} />
      </mesh>

      {/* Inner Rim Livery Ring */}
      {[-1, 1].map((side) => (
        <mesh
          key={side}
          position={[side * (tireWidth * 0.36), 0, 0]}
          rotation={[0, Math.PI / 2, 0]}
        >
          <torusGeometry args={[0.228, 0.012, 6, 30]} />
          <meshStandardMaterial
            color={rimColor}
            emissive={rimColor}
            emissiveIntensity={0.42}
            roughness={0.25}
          />
        </mesh>
      ))}

      {/* Forged Y-Spokes */}
      {SPOKE_ANGLES.map((angle) => (
        <mesh key={angle} rotation={[angle, 0, 0]}>
          <boxGeometry args={[tireWidth * 0.56, 0.44, 0.03]} />
          <meshStandardMaterial color="#a1a1aa" metalness={0.85} roughness={0.24} />
        </mesh>
      ))}

      {/* Axle Hub, Carbon Brake Discs & Brembo-Style Calipers */}
      <mesh rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.075, 0.075, tireWidth * 0.94, 14]} />
        <meshStandardMaterial color="#a1a1aa" metalness={0.88} roughness={0.2} />
      </mesh>
      {[-1, 1].map((side) => (
        <group key={side}>
          <mesh
            position={[side * (tireWidth * 0.43), 0, 0]}
            rotation={[0, 0, Math.PI / 2]}
          >
            <cylinderGeometry args={[0.175, 0.175, 0.015, 22]} />
            <meshStandardMaterial color="#3f3f46" metalness={0.82} roughness={0.32} />
          </mesh>
          <mesh position={[side * (tireWidth * 0.45), 0.11, -0.1]}>
            <boxGeometry args={[0.044, 0.088, 0.065]} />
            <meshStandardMaterial color={caliperColor} metalness={0.65} roughness={0.28} />
          </mesh>
          {includeBrakeScoops && (
            <mesh
              position={[side * (tireWidth * 0.49), -0.04, 0.12]}
              rotation={[0.3, side * -0.15, 0]}
            >
              <boxGeometry args={[0.04, 0.1, 0.14]} />
              <meshStandardMaterial color="#18181b" roughness={0.4} metalness={0.5} />
            </mesh>
          )}
        </group>
      ))}
    </group>
  );
}

/**
 * MotoGP Prototype Racing Motorcycle: sculpted bullet ram-air nose fairing,
 * mustache biplane downforce wings, brake cooling ducts, stegosaurus tail spine
 * fins, rear tire spoon deflector, slick tires, lever guards, twin GP titanium
 * exhausts, vertical LED rain-light, and interactive controls.
 */
export function SportsBikeModel() {
  const shadowsEnabled = usePortfolioStore(
    (state) => state.qualitySettings.shadowsEnabled,
  );
  const isPaused = usePortfolioStore((state) => state.isPaused);
  const atmosphereMood = usePortfolioStore((state) => state.atmosphereMood);
  const paintId = usePortfolioStore((state) => state.paintId);
  const headlightMode = usePortfolioStore((state) => state.headlightMode);
  const signalMode = usePortfolioStore((state) => state.signalMode);
  const isUnderglowEnabled = usePortfolioStore(
    (state) => state.isUnderglowEnabled,
  );

  const paint = BIKE_PAINT_MAP[paintId];

  const frontForkRef = useRef<THREE.Group>(null);
  const frontWheelRef = useRef<THREE.Group>(null);
  const rearWheelRef = useRef<THREE.Group>(null);
  const kickstandRef = useRef<THREE.Group>(null);
  const brakeLightMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const leftSigFrontMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const leftSigRearMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const rightSigFrontMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const rightSigRearMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const flameLowRef = useRef<THREE.Mesh>(null);
  const flameHighRef = useRef<THREE.Mesh>(null);
  const hornRingRef = useRef<THREE.Mesh>(null);
  const underglowMatRef = useRef<THREE.MeshBasicMaterial>(null);

  useFrame(({ clock }, delta) => {
    if (isPaused) return;
    const dt = Math.min(delta, 0.05);
    const t = clock.getElapsedTime();

    const { steerInput, wheelRotation, isBraking, isBoosting, hornPulseAt } =
      worldRuntime.bike;
    const speed = worldRuntime.character.speed;

    if (frontWheelRef.current && rearWheelRef.current) {
      frontWheelRef.current.rotation.x = wheelRotation;
      rearWheelRef.current.rotation.x = wheelRotation;
    }

    if (frontForkRef.current) {
      const targetSteerYaw = -steerInput * 0.25;
      frontForkRef.current.rotation.y = damp(
        frontForkRef.current.rotation.y,
        targetSteerYaw,
        14,
        dt,
      );
    }

    if (kickstandRef.current) {
      const isParked = speed < 0.2;
      const targetKickAngle = isParked ? 0.62 : 0.04;
      kickstandRef.current.rotation.z = damp(
        kickstandRef.current.rotation.z,
        targetKickAngle,
        10,
        dt,
      );
    }

    // MotoGP vertical rain-light bar intensifies under braking
    if (brakeLightMatRef.current) {
      const idleTailGlow = headlightMode === 'off' ? 0.7 : 1.6;
      const targetBrakeGlow = isBraking ? 4.2 : idleTailGlow;
      brakeLightMatRef.current.emissiveIntensity = damp(
        brakeLightMatRef.current.emissiveIntensity,
        targetBrakeGlow,
        16,
        dt,
      );
    }

    const blinkWave = Math.sin(t * 13.5) > 0;
    const autoLeft = signalMode === 'off' && steerInput < -0.55 && speed > 1.2;
    const autoRight = signalMode === 'off' && steerInput > 0.55 && speed > 1.2;

    const leftActive =
      (signalMode === 'left' || signalMode === 'hazard' || autoLeft) && blinkWave;
    const rightActive =
      (signalMode === 'right' || signalMode === 'hazard' || autoRight) && blinkWave;

    const leftGlow = leftActive ? 3.2 : 0.12;
    const rightGlow = rightActive ? 3.2 : 0.12;

    if (leftSigFrontMatRef.current && leftSigRearMatRef.current) {
      leftSigFrontMatRef.current.emissiveIntensity = leftGlow;
      leftSigRearMatRef.current.emissiveIntensity = leftGlow;
    }
    if (rightSigFrontMatRef.current && rightSigRearMatRef.current) {
      rightSigFrontMatRef.current.emissiveIntensity = rightGlow;
      rightSigRearMatRef.current.emissiveIntensity = rightGlow;
    }

    // Staggered MotoGP Exhaust Afterburner Flames
    if (flameLowRef.current && flameHighRef.current) {
      const showFlame = isBoosting && speed > 0.6;
      flameLowRef.current.visible = showFlame;
      flameHighRef.current.visible = showFlame;
      if (showFlame) {
        const flicker = 0.85 + Math.sin(t * 48) * 0.25 + Math.cos(t * 31) * 0.15;
        flameLowRef.current.scale.set(1, flicker, 1);
        flameHighRef.current.scale.set(1, flicker * 0.92, 1);
      }
    }

    if (hornRingRef.current) {
      const hornElapsed = (performance.now() - hornPulseAt) / 1000;
      if (hornPulseAt > 0 && hornElapsed >= 0 && hornElapsed < 0.45) {
        const progress = hornElapsed / 0.45;
        hornRingRef.current.visible = true;
        hornRingRef.current.scale.setScalar(0.55 + progress * 2.4);
      } else {
        hornRingRef.current.visible = false;
      }
    }

    if (underglowMatRef.current) {
      underglowMatRef.current.opacity =
        (atmosphereMood === 'night' ? 0.58 : 0.34) +
        (isBoosting ? 0.2 : Math.sin(t * 4) * 0.05);
    }
  });

  const headlightGlowByMode = { off: 0.18, low: 1.95, high: 4.0 } as const;
  const headlightGlow = headlightGlowByMode[headlightMode];

  const isNightMood = atmosphereMood === 'night';
  const beamOpacityByMode = {
    off: 0,
    low: isNightMood ? 0.16 : 0.08,
    high: isNightMood ? 0.28 : 0.15,
  } as const;
  const beamOpacity = beamOpacityByMode[headlightMode];

  const beamIntensityByMode = {
    off: 0,
    low: isNightMood ? 3.0 : 1.2,
    high: isNightMood ? 5.5 : 2.3,
  } as const;
  const beamIntensity = beamIntensityByMode[headlightMode];

  return (
    <group name="motogp-sports-bike">
      {/* Ground Contact Shadow */}
      <mesh position={[0, 0.032, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={[0.85, 1.38, 1]}>
        <circleGeometry args={[1.08, 28]} />
        <meshBasicMaterial
          color="#09090b"
          transparent
          opacity={0.44}
          depthWrite={false}
        />
      </mesh>

      {/* Neon Underglow Wash & Lower Ground Rails */}
      {isUnderglowEnabled && (
        <group>
          <mesh position={[0, 0.04, 0.02]} rotation={[-Math.PI / 2, 0, 0]} scale={[0.82, 1.56, 1]}>
            <circleGeometry args={[0.96, 24]} />
            <meshBasicMaterial
              ref={underglowMatRef}
              color={paint.glow}
              transparent
              opacity={0.4}
              depthWrite={false}
            />
          </mesh>
          {[-1, 1].map((side) => (
            <mesh key={side} position={[side * 0.21, 0.24, 0.04]}>
              <boxGeometry args={[0.024, 0.02, 0.96]} />
              <meshStandardMaterial
                color={paint.glow}
                emissive={paint.glow}
                emissiveIntensity={2.4}
              />
            </mesh>
          ))}
        </group>
      )}

      {/* Horn Expanding Pulse Ring */}
      <mesh ref={hornRingRef} visible={false} position={[0, 0.98, 1.05]}>
        <ringGeometry args={[0.26, 0.34, 24]} />
        <meshBasicMaterial
          color="#fbbf24"
          transparent
          opacity={0.65}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>

      {/* Fat Rear MotoGP Slick Tire */}
      <group ref={rearWheelRef} position={[0, WHEEL_RADIUS, REAR_AXLE_Z]}>
        <SportWheel
          tireWidth={0.35}
          rimColor={paint.rim}
          caliperColor={paint.accent}
          shadowsEnabled={shadowsEnabled}
        />
      </group>

      {/* Heavy MotoGP Cast Swingarm, Tire Hugger & Under-Swingarm Aero Spoon */}
      <group position={[0, 0.42, -0.58]}>
        {[-1, 1].map((side) => (
          <mesh
            key={side}
            position={[side * 0.215, 0, 0]}
            rotation={[0.08, 0, 0]}
            castShadow={shadowsEnabled}
          >
            <boxGeometry args={[0.062, 0.125, 0.8]} />
            <meshStandardMaterial color="#18181b" metalness={0.78} roughness={0.28} />
          </mesh>
        ))}
        {/* Carbon Tire Hugger */}
        <mesh position={[0, 0.3, -0.15]} rotation={[-0.4, 0, 0]}>
          <boxGeometry args={[0.35, 0.032, 0.44]} />
          <meshStandardMaterial color="#18181b" roughness={0.45} metalness={0.35} />
        </mesh>
        {/* Under-Swingarm MotoGP Spoon Deflector Scoop */}
        <mesh position={[0, -0.18, -0.08]} rotation={[0.22, 0, 0]}>
          <boxGeometry args={[0.26, 0.028, 0.24]} />
          <meshStandardMaterial color="#18181b" roughness={0.35} metalness={0.5} />
        </mesh>
        {/* Progressive Coil Shock */}
        <mesh position={[0, 0.22, 0.22]} rotation={[0.48, 0, 0]}>
          <cylinderGeometry args={[0.048, 0.048, 0.32, 10]} />
          <meshStandardMaterial color={paint.accent} metalness={0.5} roughness={0.3} />
        </mesh>
      </group>

      {/* Side Kickstand */}
      <group ref={kickstandRef} position={[0.19, 0.36, -0.22]}>
        <mesh position={[0.065, -0.17, -0.02]} rotation={[0.15, 0, -0.25]}>
          <cylinderGeometry args={[0.02, 0.016, 0.38, 8]} />
          <meshStandardMaterial color="#71717a" metalness={0.82} roughness={0.28} />
        </mesh>
      </group>

      {/* Desmo V4 Powertrain, Aluminum Twin-Spar Perimeter Frame & Aerodynamic Belly */}
      <group position={[0, 0.54, 0.04]}>
        <mesh position={[0, -0.03, 0.04]} castShadow={shadowsEnabled}>
          <boxGeometry args={[0.42, 0.38, 0.64]} />
          <meshStandardMaterial color="#18181b" roughness={0.44} metalness={0.68} />
        </mesh>
        {[-1, 1].map((side) => (
          <group key={side}>
            <mesh
              position={[side * 0.225, -0.08, 0.02]}
              rotation={[0, 0, Math.PI / 2]}
            >
              <cylinderGeometry args={[0.115, 0.115, 0.055, 14]} />
              <meshStandardMaterial color="#52525b" metalness={0.8} roughness={0.24} />
            </mesh>
            <mesh
              position={[side * 0.252, -0.08, 0.02]}
              rotation={[0, Math.PI / 2, 0]}
            >
              <torusGeometry args={[0.085, 0.015, 6, 16]} />
              <meshStandardMaterial color="#ca8a04" metalness={0.75} roughness={0.28} />
            </mesh>
            {/* Perimeter Twin-Spar Aluminum Frame Beam */}
            <mesh
              position={[side * 0.225, 0.21, 0.02]}
              rotation={[0.2, 0, 0]}
              castShadow={shadowsEnabled}
            >
              <boxGeometry args={[0.056, 0.13, 0.84]} />
              <meshStandardMaterial color="#71717a" metalness={0.85} roughness={0.22} />
            </mesh>
          </group>
        ))}

        {/* Angled Front Radiator Mesh */}
        <mesh position={[0, -0.02, 0.42]} rotation={[0.28, 0, 0]}>
          <boxGeometry args={[0.38, 0.28, 0.05]} />
          <meshStandardMaterial color="#27272a" metalness={0.68} roughness={0.42} />
        </mesh>

        {/* Sculpted Tapered MotoGP Belly Pan Scoop */}
        <mesh
          position={[0, -0.24, 0.16]}
          rotation={[Math.PI / 2 - 0.06, 0, 0]}
          scale={[1.15, 1, 0.65]}
          castShadow={shadowsEnabled}
        >
          <cylinderGeometry args={[0.16, 0.23, 0.96, 8]} />
          <meshStandardMaterial color="#18181b" roughness={0.35} metalness={0.45} />
        </mesh>
      </group>

      {/* MotoGP Sculpted Fuel Tank, Curved Sidepods, Bullet Nose Cone & Mustache Wings */}
      <group>
        {/* Sculpted Low-Profile GP Fuel Tank */}
        <mesh
          position={[0, 0.95, 0.14]}
          rotation={[0.15, 0, 0]}
          scale={[1.25, 0.82, 1.52]}
          castShadow={shadowsEnabled}
        >
          <dodecahedronGeometry args={[0.24, 2]} />
          <meshStandardMaterial
            color={paint.primary}
            roughness={0.18}
            metalness={0.5}
          />
        </mesh>
        {/* Tank Knee Grip Recesses */}
        {[-1, 1].map((side) => (
          <mesh
            key={side}
            position={[side * 0.22, 0.93, 0.22]}
            rotation={[0.22, side * 0.24, side * -0.15]}
            scale={[0.8, 0.85, 1.3]}
            castShadow={shadowsEnabled}
          >
            <sphereGeometry args={[0.15, 12, 10]} />
            <meshStandardMaterial
              color={paint.primary}
              roughness={0.2}
              metalness={0.48}
            />
          </mesh>
        ))}
        {/* Carbon Center Tank Spine & Quick-Fill Race Cap */}
        <mesh position={[0, 1.06, 0.06]} rotation={[0.4, 0, 0]}>
          <boxGeometry args={[0.12, 0.025, 0.32]} />
          <meshStandardMaterial color="#18181b" roughness={0.52} />
        </mesh>
        <mesh position={[0, 1.09, 0.22]} rotation={[0.15, 0, 0]}>
          <cylinderGeometry args={[0.048, 0.048, 0.024, 12]} />
          <meshStandardMaterial color="#d4d4d8" metalness={0.88} roughness={0.2} />
        </mesh>

        {/* Sleek Tapered MotoGP Fuselage Sidepods (Rounded Ground-Effect Panels) */}
        {[-1, 1].map((side) => (
          <group key={side}>
            {/* Sweeping Tapered Upper Fairing Shell */}
            <mesh
              position={[side * 0.21, 0.78, 0.44]}
              rotation={[Math.PI / 2 - 0.16, side * 0.1, 0]}
              scale={[0.56, 1, 1.2]}
              castShadow={shadowsEnabled}
            >
              <cylinderGeometry args={[0.16, 0.22, 0.82, 10]} />
              <meshStandardMaterial
                color={paint.primary}
                roughness={0.18}
                metalness={0.48}
              />
            </mesh>
            {/* Lower Ground-Effect Carbon Diffuser Skirt */}
            <mesh
              position={[side * 0.22, 0.52, 0.38]}
              rotation={[0.06, side * 0.08, side * 0.12]}
              castShadow={shadowsEnabled}
            >
              <boxGeometry args={[0.085, 0.2, 0.78]} />
              <meshStandardMaterial color="#18181b" roughness={0.34} metalness={0.48} />
            </mesh>
            {/* Sponsor Racing Livery Stripe */}
            <mesh
              position={[side * 0.295, 0.79, 0.44]}
              rotation={[-0.16, side * 0.1, 0]}
            >
              <boxGeometry args={[0.016, 0.08, 0.62]} />
              <meshStandardMaterial
                color={paint.accent}
                emissive={paint.accent}
                emissiveIntensity={0.42}
                roughness={0.2}
              />
            </mesh>

            {/* Iconic Large MotoGP Mustache Front Biplane Wings */}
            <mesh
              position={[side * 0.38, 0.88, 0.78]}
              rotation={[0.1, side * -0.14, side * -0.12]}
              castShadow={shadowsEnabled}
            >
              <boxGeometry args={[0.26, 0.028, 0.22]} />
              <meshStandardMaterial color="#18181b" roughness={0.3} metalness={0.55} />
            </mesh>
            <mesh
              position={[side * 0.35, 0.79, 0.8]}
              rotation={[0.08, side * -0.12, side * -0.08]}
            >
              <boxGeometry args={[0.2, 0.024, 0.17]} />
              <meshStandardMaterial color={paint.accent} roughness={0.28} />
            </mesh>
            {/* Outer Wing Endplate Fence */}
            <mesh position={[side * 0.505, 0.85, 0.79]} rotation={[0.08, 0, 0]}>
              <boxGeometry args={[0.02, 0.14, 0.22]} />
              <meshStandardMaterial color="#18181b" roughness={0.35} />
            </mesh>
          </group>
        ))}

        {/* Streamlined Bullet MotoGP Nose Fairing Cone */}
        <mesh
          position={[0, 0.94, 0.78]}
          rotation={[Math.PI / 2 - 0.38, 0, 0]}
          scale={[1.25, 1, 0.78]}
          castShadow={shadowsEnabled}
        >
          <cylinderGeometry args={[0.14, 0.26, 0.64, 14]} />
          <meshStandardMaterial
            color={paint.primary}
            roughness={0.18}
            metalness={0.5}
          />
        </mesh>

        {/* Front Number Plate Accent Plaque on Nose */}
        <mesh position={[0, 1.01, 0.96]} rotation={[-0.62, 0, 0]}>
          <boxGeometry args={[0.22, 0.16, 0.025]} />
          <meshStandardMaterial
            color={paint.accent}
            roughness={0.28}
            metalness={0.25}
          />
        </mesh>

        {/* Prominent MotoGP Snout Ram-Air Duct Mouth */}
        <mesh position={[0, 0.83, 1.06]} rotation={[0.15, 0, 0]}>
          <boxGeometry args={[0.18, 0.1, 0.1]} />
          <meshStandardMaterial color="#09090b" roughness={0.35} metalness={0.6} />
        </mesh>
        <mesh position={[0, 0.83, 1.11]} rotation={[0.15, 0, 0]}>
          <boxGeometry args={[0.2, 0.115, 0.018]} />
          <meshStandardMaterial color="#3f3f46" metalness={0.8} roughness={0.25} />
        </mesh>

        {/* High-Dome Bubble MotoGP Racing Windscreen */}
        <mesh
          position={[0, 1.16, 0.68]}
          rotation={[-0.62, 0, 0]}
          scale={[1.1, 1, 0.72]}
        >
          <cylinderGeometry
            args={[0.21, 0.23, 0.38, 16, 1, true, -Math.PI * 0.42, Math.PI * 0.84]}
          />
          <meshStandardMaterial
            color="#09090b"
            roughness={0.08}
            metalness={0.82}
            transparent
            opacity={0.55}
            side={THREE.DoubleSide}
          />
        </mesh>

        {/* Twin Integrated Slit Headlight DRL Projectors & Indicators */}
        {[-1, 1].map((side) => (
          <group key={side}>
            <mesh position={[side * 0.145, 0.9, 1.01]} rotation={[0.28, side * 0.22, 0]}>
              <boxGeometry args={[0.12, 0.042, 0.036]} />
              <meshStandardMaterial
                color="#fff7ed"
                emissive="#fef08a"
                emissiveIntensity={headlightGlow}
              />
            </mesh>
            {/* Flush Sidepod Turn Indicator Pod */}
            <mesh position={[side * 0.28, 0.89, 0.72]}>
              <boxGeometry args={[0.045, 0.024, 0.085]} />
              <meshStandardMaterial
                ref={side === 1 ? leftSigFrontMatRef : rightSigFrontMatRef}
                color="#f59e0b"
                emissive="#f59e0b"
                emissiveIntensity={0.12}
              />
            </mesh>
          </group>
        ))}

        {/* Headlight Spot Beam Cone */}
        {headlightMode !== 'off' && (
          <group>
            <pointLight
              position={[0, 0.94, 2.55]}
              color="#fffbeb"
              intensity={beamIntensity}
              distance={headlightMode === 'high' ? 15 : 10}
              decay={2}
            />
            <mesh
              position={[0, 0.66, 2.8]}
              rotation={[-Math.PI / 2 + 0.13, 0, 0]}
            >
              <coneGeometry
                args={[
                  headlightMode === 'high' ? 1.05 : 0.72,
                  headlightMode === 'high' ? 3.8 : 2.7,
                  16,
                  1,
                  true,
                ]}
              />
              <meshBasicMaterial
                color="#fef3c7"
                transparent
                opacity={beamOpacity}
                side={THREE.DoubleSide}
                depthWrite={false}
              />
            </mesh>
          </group>
        )}
      </group>

      {/* Steerable Racing USD Forks, Steering Damper, Clip-Ons & Brake Lever Guards (No Street Mirrors) */}
      <group ref={frontForkRef} position={[0, 0.88, 0.56]}>
        <group rotation={[-0.38, 0, 0]}>
          {/* CNC Top & Lower Triple Clamps + Ohlins Damper */}
          <mesh position={[0, 0.17, 0.11]}>
            <boxGeometry args={[0.32, 0.045, 0.12]} />
            <meshStandardMaterial color="#27272a" metalness={0.85} roughness={0.22} />
          </mesh>
          <mesh position={[0, 0.21, 0.08]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.018, 0.018, 0.22, 8]} />
            <meshStandardMaterial color="#eab308" metalness={0.85} roughness={0.2} />
          </mesh>
          <mesh position={[0, -0.04, 0.13]}>
            <boxGeometry args={[0.32, 0.048, 0.12]} />
            <meshStandardMaterial color="#27272a" metalness={0.85} roughness={0.22} />
          </mesh>

          {[-1, 1].map((side) => (
            <group key={side}>
              {/* 48mm Anodized Gold Upper Fork Tube */}
              <mesh
                position={[side * 0.145, -0.22, 0.168]}
                castShadow={shadowsEnabled}
              >
                <cylinderGeometry args={[0.036, 0.032, 0.76, 12]} />
                <meshStandardMaterial color="#eab308" metalness={0.84} roughness={0.2} />
              </mesh>
              <mesh position={[side * 0.145, -0.45, 0.168]}>
                <cylinderGeometry args={[0.032, 0.032, 0.32, 12]} />
                <meshStandardMaterial color="#27272a" metalness={0.78} roughness={0.26} />
              </mesh>
              {/* Low Racing Clip-On Handlebar */}
              <mesh
                position={[side * 0.25, 0.22, -0.04]}
                rotation={[0, side * -0.18, Math.PI / 2 - side * 0.12]}
              >
                <cylinderGeometry args={[0.023, 0.023, 0.28, 10]} />
                <meshStandardMaterial color="#18181b" roughness={0.48} metalness={0.45} />
              </mesh>
              {/* Brake / Clutch Lever */}
              <mesh
                position={[side * 0.29, 0.21, 0.02]}
                rotation={[0, side * -0.25, 0]}
              >
                <boxGeometry args={[0.11, 0.015, 0.022]} />
                <meshStandardMaterial color="#d4d4d8" metalness={0.85} roughness={0.2} />
              </mesh>
              {/* Curved MotoGP Handlebar Lever Guard */}
              <mesh
                position={[side * 0.37, 0.2, 0.03]}
                rotation={[0, side * 0.35, 0]}
              >
                <boxGeometry args={[0.022, 0.024, 0.13]} />
                <meshStandardMaterial color={paint.accent} roughness={0.3} metalness={0.5} />
              </mesh>
            </group>
          ))}

          {/* Aero Carbon Front Fender */}
          <mesh
            position={[0, -0.36, 0.19]}
            rotation={[0.26, 0, 0]}
            castShadow={shadowsEnabled}
          >
            <boxGeometry args={[0.24, 0.045, 0.38]} />
            <meshStandardMaterial color="#18181b" roughness={0.35} metalness={0.45} />
          </mesh>

          {/* Backlit Lap-Timer Digital TFT Dash */}
          <mesh position={[0, 0.25, 0.07]} rotation={[0.58, 0, 0]}>
            <boxGeometry args={[0.2, 0.11, 0.028]} />
            <meshStandardMaterial color="#09090b" roughness={0.3} />
          </mesh>
          <mesh position={[0, 0.25, 0.054]} rotation={[0.58, 0, 0]}>
            <planeGeometry args={[0.175, 0.085]} />
            <meshStandardMaterial
              color="#0f172a"
              emissive={paint.glow}
              emissiveIntensity={1.35}
            />
          </mesh>

          {/* Front MotoGP Slick Tire + Brake Cooling Scoops */}
          <group position={[0, -0.605, 0.168]} rotation={[0.38, 0, 0]}>
            <group ref={frontWheelRef}>
              <SportWheel
                tireWidth={0.23}
                rimColor={paint.rim}
                caliperColor={paint.accent}
                shadowsEnabled={shadowsEnabled}
                includeBrakeScoops
              />
            </group>
          </group>
        </group>
      </group>

      {/* Monoposto Race Seat, Sharp Aero Tail Cone, Stegosaurus Spine Fins & Rearsets */}
      <mesh position={[0, 0.87, -0.26]} castShadow={shadowsEnabled}>
        <boxGeometry args={[0.32, 0.065, 0.5]} />
        <meshStandardMaterial color="#18181b" roughness={0.9} />
      </mesh>
      {/* Rider Seat Foam Bump Stop */}
      <mesh position={[0, 0.96, -0.49]} rotation={[-0.45, 0, 0]}>
        <boxGeometry args={[0.24, 0.11, 0.08]} />
        <meshStandardMaterial color="#27272a" roughness={0.85} />
      </mesh>
      {/* Tapered Pointed MotoGP Aero Tail Unit */}
      <mesh
        position={[0, 1.0, -0.78]}
        rotation={[-Math.PI / 2 - 0.22, 0, 0]}
        scale={[1.1, 1, 0.72]}
        castShadow={shadowsEnabled}
      >
        <cylinderGeometry args={[0.08, 0.21, 0.64, 12]} />
        <meshStandardMaterial color={paint.primary} roughness={0.18} metalness={0.48} />
      </mesh>
      {/* Tail "Stegosaurus" Aero Spine Fins */}
      {[-0.08, 0, 0.08].map((xOffset, idx) => (
        <mesh
          key={xOffset}
          position={[xOffset, 1.12 - (idx === 1 ? 0 : 0.02), -0.72]}
          rotation={[-0.22, 0, 0]}
          castShadow={shadowsEnabled}
        >
          <boxGeometry args={[0.018, idx === 1 ? 0.095 : 0.075, 0.24]} />
          <meshStandardMaterial color="#18181b" roughness={0.35} />
        </mesh>
      ))}
      {/* Billet Aluminum Rearset Footpegs & Heel Plates */}
      {[-1, 1].map((side) => (
        <group key={side} position={[side * 0.27, 0.46, -0.28]}>
          <mesh rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.019, 0.019, 0.13, 8]} />
            <meshStandardMaterial color="#d4d4d8" metalness={0.86} roughness={0.2} />
          </mesh>
          <mesh position={[-side * 0.04, 0.06, -0.04]}>
            <boxGeometry args={[0.018, 0.12, 0.08]} />
            <meshStandardMaterial color="#71717a" metalness={0.82} roughness={0.25} />
          </mesh>
        </group>
      ))}

      {/* Vertical MotoGP Rain-Light Brake Bar + Flush Tail Indicators (No Street Plate Bracket) */}
      <mesh position={[0, 1.04, -1.08]} rotation={[-0.2, 0, 0]}>
        <boxGeometry args={[0.065, 0.14, 0.04]} />
        <meshStandardMaterial
          ref={brakeLightMatRef}
          color="#ef4444"
          emissive="#ef4444"
          emissiveIntensity={1.4}
        />
      </mesh>
      {[-1, 1].map((side) => (
        <mesh key={side} position={[side * 0.14, 1.0, -1.04]}>
          <boxGeometry args={[0.042, 0.025, 0.036]} />
          <meshStandardMaterial
            ref={side === 1 ? leftSigRearMatRef : rightSigRearMatRef}
            color="#f59e0b"
            emissive="#f59e0b"
            emissiveIntensity={0.12}
          />
        </mesh>
      ))}

      {/* Staggered MotoGP Titanium Exhaust System (Lower Belly GP Megaphone + High Tail Stinger) */}
      <group>
        {/* Right-Side Low Underslung MotoGP Titanium Megaphone */}
        <group position={[-0.25, 0.34, -0.5]} rotation={[-0.12, -0.08, 0]}>
          <mesh rotation={[Math.PI / 2, 0, 0]} castShadow={shadowsEnabled}>
            <cylinderGeometry args={[0.045, 0.072, 0.44, 12]} />
            <meshStandardMaterial color="#a1a1aa" metalness={0.9} roughness={0.2} />
          </mesh>
          <mesh position={[0, 0, -0.23]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.068, 0.056, 0.04, 12]} />
            <meshStandardMaterial color="#27272a" roughness={0.45} />
          </mesh>
          <mesh
            ref={flameLowRef}
            visible={false}
            position={[0, 0, -0.46]}
            rotation={[-Math.PI / 2, 0, 0]}
          >
            <coneGeometry args={[0.078, 0.48, 12]} />
            <meshBasicMaterial
              color={paint.id === 'carbon' ? '#22d3ee' : '#fb923c'}
              transparent
              opacity={0.92}
            />
          </mesh>
        </group>

        {/* High Under-Tail Titanium Stinger Exhaust */}
        <group position={[0.14, 0.88, -0.88]} rotation={[-0.22, 0, 0]}>
          <mesh rotation={[Math.PI / 2, 0, 0]} castShadow={shadowsEnabled}>
            <cylinderGeometry args={[0.042, 0.058, 0.36, 12]} />
            <meshStandardMaterial color="#a8a29e" metalness={0.9} roughness={0.2} />
          </mesh>
          <mesh position={[0, 0, -0.19]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.056, 0.046, 0.04, 12]} />
            <meshStandardMaterial color="#18181b" roughness={0.45} />
          </mesh>
          <mesh
            ref={flameHighRef}
            visible={false}
            position={[0, 0, -0.4]}
            rotation={[-Math.PI / 2, 0, 0]}
          >
            <coneGeometry args={[0.065, 0.42, 12]} />
            <meshBasicMaterial
              color={paint.id === 'carbon' ? '#22d3ee' : '#fb923c'}
              transparent
              opacity={0.9}
            />
          </mesh>
        </group>
      </group>
    </group>
  );
}
