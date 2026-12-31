import { Component, Suspense, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { ContactShadows, Html, OrbitControls, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import {
  Camera,
  Check,
  Eye,
  Heart,
  RotateCcw,
  Save,
  Send,
  Share2,
  Sparkles,
  Sun,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { supabase } from '../lib/supabase';
import type { SavedFavoriteDesign } from '../types/database';
import {
  DEFAULT_SHOWROOM_CONFIG,
  type KitchenLayoutType,
  type LightingStyleOption,
  type RoomId,
  type ShowroomConfig,
  type WardrobeTypeOption,
} from '../types/showroom';

export type {
  KitchenLayoutType,
  LightingStyleOption,
  RoomId,
  ShowroomConfig,
  WardrobeTypeOption,
};
export { DEFAULT_SHOWROOM_CONFIG };

interface RoomMeta {
  id: RoomId;
  title: string;
  subtitle: string;
  fallbackRender: string;
  hotspots: { pos: [number, number, number]; label: string; detail: string }[];
}

export const SHOWROOM_ROOMS: RoomMeta[] = [
  {
    id: 'living',
    title: 'Luxury Living Room',
    subtitle: 'Curved seating, fluted timber paneling & marble center table',
    fallbackRender: '/images/smr/bg-3d-hero.jpg',
    hotspots: [
      { pos: [-1.8, 1.8, -2.5], label: 'Fluted Panel', detail: 'Vertical timber acoustic louvers crafted at Mysore factory.' },
      { pos: [0, 0.9, 1.1], label: 'Lounge Seating', detail: 'Customizable fabric palette with balanced ergonomics.' },
      { pos: [0, 0.5, -2.2], label: 'Floating Console', detail: 'Soft-close handleless credenza with warm cove LED.' },
    ],
  },
  {
    id: 'kitchen',
    title: 'Modern Modular Kitchen',
    subtitle: 'L, U, Parallel, Island & Straight layouts with Tandem hardware',
    fallbackRender: '/images/smr/kitchen-1.jpg',
    hotspots: [
      { pos: [-1.5, 2.2, -2.4], label: 'Overhead Carcass', detail: 'BWR / BWP waterproof plywood with Acrylic or 1mm Mica finish.' },
      { pos: [0, 1.05, 0.7], label: 'Worktop & Island', detail: 'Quartz / granite worktop paired with 10-yr warranty baskets.' },
      { pos: [1.6, 1.4, -2.4], label: 'Tall Pantry Zone', detail: 'Soft-close pull-out pantry & appliance tower integration.' },
    ],
  },
  {
    id: 'bedroom',
    title: 'Master Bedroom',
    subtitle: 'Upholstered headboard wall, floating side units & wardrobe bay',
    fallbackRender: '/images/smr/bedroom-1.jpg',
    hotspots: [
      { pos: [0, 1.6, -2.5], label: 'Headboard Fluting', detail: 'Cushioned suede & vertical wood panel wall with sconces.' },
      { pos: [2.5, 1.5, -1.6], label: 'Suite Wardrobe', detail: 'Full-height bedroom storage with soft-close hinges.' },
      { pos: [-2.2, 0.9, -1.2], label: 'Study Corner', detail: 'Built-in minimalist writing desk with overhead niches.' },
    ],
  },
  {
    id: 'wardrobe',
    title: 'Premium Wardrobe',
    subtitle: 'Sliding, Hinged & Walk-In dressing room systems',
    fallbackRender: '/images/smr/bg-3d-showcase.jpg',
    hotspots: [
      { pos: [-1.4, 1.8, -2.1], label: 'Shutter System', detail: 'Bronze glass, fluted wood, or 1mm mica exterior finish.' },
      { pos: [0, 0.95, 0.6], label: 'Center Island', detail: 'Jewelry & watch organizer drawers with suede-feel finish.' },
      { pos: [1.6, 1.5, -2.1], label: 'Inner Core', detail: '0.8mm fabric inner laminate over 19mm Mysore factory plywood.' },
    ],
  },
  {
    id: 'dining',
    title: 'Dining Area',
    subtitle: 'Monolithic stone dining table, brass halo pendant & crockery wall',
    fallbackRender: '/images/details/living-open-plan.jpg',
    hotspots: [
      { pos: [0, 2.5, 0], label: 'Halo Chandelier', detail: 'Brushed champagne brass ring luminaire.' },
      { pos: [0, 0.9, 0.1], label: 'Stone Dining Table', detail: '6-seater marble top table with walnut pedestal base.' },
      { pos: [0, 1.7, -2.5], label: 'Crockery Display', detail: 'Backlit bronze glass vitrine cabinets.' },
    ],
  },
  {
    id: 'tv',
    title: 'TV Unit',
    subtitle: 'Marble backdrop, timber louvers & floating media console',
    fallbackRender: '/images/smr/tv-unit-1.jpg',
    hotspots: [
      { pos: [0, 1.65, -2.4], label: 'Marble Feature Wall', detail: 'Seamless book-matched marble slab look with concealed wiring.' },
      { pos: [-2.1, 1.6, -2.4], label: 'Wood Slats', detail: 'Edge-banded Mysore factory timber flutes.' },
      { pos: [0, 0.55, -2.0], label: 'Media Console', detail: 'Push-to-open drawers with perimeter cove LED glow.' },
    ],
  },
  {
    id: 'apartment',
    title: 'Complete Apartment Interiors',
    subtitle: 'Unified 3BHK flow linking living, kitchen, dining & wardrobes',
    fallbackRender: '/images/smr/living-room-1.jpg',
    hotspots: [
      { pos: [-2.4, 1.3, -1.2], label: 'Kitchen Bay', detail: 'Waterproof BWP carcass & island breakfast bar.' },
      { pos: [0, 1.7, -2.6], label: 'Living & POP Cove', detail: 'Full entertainment wall & multi-level POP lighting.' },
      { pos: [2.4, 1.5, -1.2], label: 'Wardrobe Wing', detail: 'Floor-to-ceiling modular storage throughout home.' },
    ],
  },
];

type CameraPresetKey = 'hero' | 'front' | 'focus' | 'top';

const CAMERA_PRESETS: Record<CameraPresetKey, { label: string; pos: [number, number, number]; target: [number, number, number] }> = {
  hero: { label: 'Hero Angle', pos: [4.8, 3.3, 5.8], target: [0, 1.0, -0.4] },
  front: { label: 'Front Elevation', pos: [0, 1.9, 6.2], target: [0, 1.2, -1.5] },
  focus: { label: 'Detail Focus', pos: [-2.8, 2.2, 3.4], target: [0, 1.0, -0.8] },
  top: { label: 'Overhead Plan', pos: [0, 7.6, 2.6], target: [0, 0.4, -0.5] },
};

class WebGLErrorBoundary extends Component<{ children: ReactNode; fallback: ReactNode }, { hasError: boolean }> {
  constructor(props: { children: ReactNode; fallback: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

function CameraRig({
  presetPos,
  presetTarget,
  zoomFactor,
}: {
  presetPos: [number, number, number];
  presetTarget: [number, number, number];
  zoomFactor: number;
}) {
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const { camera } = useThree();
  const desiredPos = useMemo(() => new THREE.Vector3(), []);
  const desiredTarget = useMemo(() => new THREE.Vector3(), []);
  const lastAppliedKey = useRef('');

  useEffect(() => {
    const key = `${presetPos.join(',')}-${presetTarget.join(',')}-${zoomFactor}`;
    if (lastAppliedKey.current === key) return;
    lastAppliedKey.current = key;
    desiredTarget.set(...presetTarget);
    desiredPos
      .set(...presetPos)
      .sub(desiredTarget)
      .multiplyScalar(zoomFactor)
      .add(desiredTarget);
    camera.position.copy(desiredPos);
    if (controlsRef.current) {
      controlsRef.current.target.copy(desiredTarget);
      controlsRef.current.update();
    }
  }, [presetPos, presetTarget, zoomFactor, camera, desiredPos, desiredTarget]);

  return (
    <OrbitControls
      ref={controlsRef}
      enableDamping
      dampingFactor={0.07}
      minDistance={2.8}
      maxDistance={12}
      maxPolarAngle={Math.PI / 2.08}
      minPolarAngle={0.18}
    />
  );
}

function ArchitecturalShell({ config }: { config: ShowroomConfig }) {
  const roomRef = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (roomRef.current && config.room === 'dining') {
      // subtle shimmer handled gracefully without heavy allocations
      void state.clock;
    }
  });

  const lightCfg = useMemo(() => {
    if (config.lightingStyle === 'morning') {
      return { ambient: 1.2, dirColor: '#FFFDF8', dirInt: 1.45, pointColor: '#FFE8B8', pointInt: 0.7, ledColor: '#FFF3C4' };
    }
    if (config.lightingStyle === 'evening') {
      return { ambient: 0.48, dirColor: '#94A3B8', dirInt: 0.55, pointColor: '#FFCC70', pointInt: 2.1, ledColor: '#FFB84D' };
    }
    return { ambient: 0.9, dirColor: '#FFE6B8', dirInt: 1.25, pointColor: '#FFD584', pointInt: 1.3, ledColor: '#FFE099' };
  }, [config.lightingStyle]);

  const cabProps = useMemo(() => {
    if (config.cabinetFinish === 'Acrylic Gloss') return { roughness: 0.16, metalness: 0.18 };
    if (config.cabinetFinish === 'Satin Veneer') return { roughness: 0.45, metalness: 0.08 };
    return { roughness: 0.7, metalness: 0.05 };
  }, [config.cabinetFinish]);

  return (
    <group ref={roomRef}>
      <ambientLight intensity={lightCfg.ambient} color="#FFFBF2" />
      <directionalLight position={[5, 8, 6]} intensity={lightCfg.dirInt} color={lightCfg.dirColor} castShadow />
      <pointLight position={[0, 3.1, 0]} intensity={lightCfg.pointInt} color={lightCfg.pointColor} distance={14} />

      {/* Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[12, 10]} />
        <meshStandardMaterial color={config.floorColor} roughness={0.32} metalness={0.08} />
      </mesh>

      {/* Back & Left Architectural Walls */}
      <mesh position={[0, 1.85, -3.2]} receiveShadow>
        <boxGeometry args={[10.4, 3.7, 0.16]} />
        <meshStandardMaterial color={config.wallColor} roughness={0.82} />
      </mesh>
      <mesh position={[-5.1, 1.85, 0]} receiveShadow>
        <boxGeometry args={[0.16, 3.7, 7.2]} />
        <meshStandardMaterial color={config.wallColor} roughness={0.82} />
      </mesh>

      {/* POP Cove Ceiling Frame */}
      <mesh position={[0, 3.65, -0.4]}>
        <boxGeometry args={[10.0, 0.1, 6.2]} />
        <meshStandardMaterial color={config.wallColor} roughness={0.85} />
      </mesh>
      <mesh position={[0, 3.55, -0.4]}>
        <boxGeometry args={[7.4, 0.04, 4.4]} />
        <meshBasicMaterial color={lightCfg.ledColor} />
      </mesh>

      {/* ROOM 1 & 6: LIVING ROOM / TV UNIT */}
      {(config.room === 'living' || config.room === 'tv') && (
        <group>
          {/* Marble Feature Wall */}
          <mesh position={[0, 1.75, -3.08]}>
            <boxGeometry args={[3.2, 2.8, 0.08]} />
            <meshStandardMaterial color={config.countertop} roughness={0.22} metalness={0.08} />
          </mesh>
          {/* Fluted Timber Slats */}
          {[-2.4, -2.2, -2.0, -1.8, 1.8, 2.0, 2.2, 2.4].map((x) => (
            <mesh key={x} position={[x, 1.75, -3.04]}>
              <boxGeometry args={[0.1, 2.9, 0.1]} />
              <meshStandardMaterial color={config.woodPanel} roughness={0.55} />
            </mesh>
          ))}
          {/* TV Display */}
          <mesh position={[0, 1.85, -3.0]}>
            <boxGeometry args={[2.1, 1.2, 0.05]} />
            <meshStandardMaterial color="#0D1117" roughness={0.1} metalness={0.85} />
          </mesh>
          {/* Floating TV Console */}
          <RoundedBox args={[3.8, 0.42, 0.58]} radius={0.04} position={[0, 0.52, -2.8]}>
            <meshStandardMaterial color={config.tvFinish} roughness={0.45} metalness={0.12} />
          </RoundedBox>
          <mesh position={[0, 0.28, -2.75]}>
            <boxGeometry args={[3.6, 0.03, 0.04]} />
            <meshBasicMaterial color={lightCfg.ledColor} />
          </mesh>
          {config.room === 'living' && (
            <group position={[0, 0, 0.9]}>
              <RoundedBox args={[3.2, 0.42, 1.05]} radius={0.08} position={[0, 0.25, 0]}>
                <meshStandardMaterial color={config.sofaFabric} roughness={0.85} />
              </RoundedBox>
              <RoundedBox args={[3.2, 0.56, 0.26]} radius={0.06} position={[0, 0.62, 0.4]}>
                <meshStandardMaterial color={config.sofaFabric} roughness={0.85} />
              </RoundedBox>
              <RoundedBox args={[0.26, 0.52, 1.05]} radius={0.06} position={[-1.47, 0.46, 0]}>
                <meshStandardMaterial color={config.sofaFabric} roughness={0.85} />
              </RoundedBox>
              <RoundedBox args={[0.26, 0.52, 1.05]} radius={0.06} position={[1.47, 0.46, 0]}>
                <meshStandardMaterial color={config.sofaFabric} roughness={0.85} />
              </RoundedBox>
              {/* Coffee Table */}
              <mesh position={[0, 0.34, -1.15]}>
                <cylinderGeometry args={[0.72, 0.72, 0.07, 36]} />
                <meshStandardMaterial color={config.countertop} roughness={0.2} metalness={0.1} />
              </mesh>
              <mesh position={[0, 0.16, -1.15]}>
                <cylinderGeometry args={[0.22, 0.28, 0.3, 24]} />
                <meshStandardMaterial color={config.hardwareColor} metalness={0.85} roughness={0.25} />
              </mesh>
            </group>
          )}
        </group>
      )}

      {/* ROOM 2: MODULAR KITCHEN WITH 5 LIVE LAYOUTS */}
      {config.room === 'kitchen' && (
        <group>
          {/* Main Back Counter */}
          <mesh position={[0, 0.44, -2.75]}>
            <boxGeometry args={[5.4, 0.88, 0.82]} />
            <meshStandardMaterial color={config.cabinetColor} {...cabProps} />
          </mesh>
          <mesh position={[0, 0.92, -2.75]}>
            <boxGeometry args={[5.48, 0.08, 0.88]} />
            <meshStandardMaterial color={config.countertop} roughness={0.2} metalness={0.08} />
          </mesh>
          {/* Backsplash */}
          <mesh position={[0, 1.5, -3.1]}>
            <boxGeometry args={[5.4, 1.1, 0.04]} />
            <meshStandardMaterial color={config.backsplash} roughness={0.25} metalness={0.1} />
          </mesh>
          {/* Upper Cabinets + Hardware Strip */}
          <mesh position={[0, 2.45, -2.88]}>
            <boxGeometry args={[5.4, 0.92, 0.48]} />
            <meshStandardMaterial color={config.cabinetColor} {...cabProps} />
          </mesh>
          <mesh position={[0, 1.96, -2.78]}>
            <boxGeometry args={[5.2, 0.04, 0.05]} />
            <meshBasicMaterial color={lightCfg.ledColor} />
          </mesh>
          {/* Handles */}
          {[-2.0, -1.0, 0, 1.0, 2.0].map((x) => (
            <mesh key={x} position={[x, 0.72, -2.32]}>
              <boxGeometry args={[0.38, 0.03, 0.04]} />
              <meshStandardMaterial color={config.hardwareColor} metalness={0.85} roughness={0.22} />
            </mesh>
          ))}

          {/* L-Shaped or U-Shaped Left Wing */}
          {(config.kitchenLayout === 'L-Shaped' || config.kitchenLayout === 'U-Shaped') && (
            <group position={[-2.3, 0, -0.7]}>
              <mesh position={[0, 0.44, 0]}>
                <boxGeometry args={[0.82, 0.88, 3.2]} />
                <meshStandardMaterial color={config.cabinetColor} {...cabProps} />
              </mesh>
              <mesh position={[0, 0.92, 0]}>
                <boxGeometry args={[0.88, 0.08, 3.26]} />
                <meshStandardMaterial color={config.countertop} roughness={0.2} metalness={0.08} />
              </mesh>
            </group>
          )}

          {/* U-Shaped or Parallel Wing */}
          {(config.kitchenLayout === 'U-Shaped' || config.kitchenLayout === 'Parallel') && (
            <group position={[config.kitchenLayout === 'Parallel' ? 0 : 2.3, 0, config.kitchenLayout === 'Parallel' ? 0.5 : -0.7]}>
              <mesh position={[0, 0.44, 0]}>
                <boxGeometry args={config.kitchenLayout === 'Parallel' ? [4.6, 0.88, 0.88] : [0.82, 0.88, 3.2]} />
                <meshStandardMaterial color={config.cabinetColor} {...cabProps} />
              </mesh>
              <mesh position={[0, 0.92, 0]}>
                <boxGeometry args={config.kitchenLayout === 'Parallel' ? [4.68, 0.08, 0.94] : [0.88, 0.08, 3.26]} />
                <meshStandardMaterial color={config.countertop} roughness={0.2} metalness={0.08} />
              </mesh>
            </group>
          )}

          {/* Island Centerpiece */}
          {(config.kitchenLayout === 'Island' || config.kitchenLayout === 'L-Shaped') && (
            <group position={[0.4, 0, 0.65]}>
              <mesh position={[0, 0.44, 0]}>
                <boxGeometry args={[2.8, 0.88, 1.08]} />
                <meshStandardMaterial color={config.cabinetColor} {...cabProps} />
              </mesh>
              <mesh position={[0, 0.93, 0]}>
                <boxGeometry args={[2.92, 0.1, 1.18]} />
                <meshStandardMaterial color={config.countertop} roughness={0.18} metalness={0.08} />
              </mesh>
              <mesh position={[0, 2.75, 0]} rotation={[Math.PI / 2, 0, 0]}>
                <torusGeometry args={[0.85, 0.032, 12, 48]} />
                <meshStandardMaterial color={config.hardwareColor} metalness={0.85} roughness={0.22} />
              </mesh>
            </group>
          )}
        </group>
      )}

      {/* ROOM 3 & 4: BEDROOM / PREMIUM WARDROBE */}
      {(config.room === 'wardrobe' || config.room === 'bedroom') && (
        <group>
          {/* Wardrobe Back Bay */}
          <mesh position={[0, 1.55, -2.75]}>
            <boxGeometry args={[5.2, 3.1, 0.72]} />
            <meshStandardMaterial color={config.wardrobeFinish} roughness={0.55} />
          </mesh>
          {[-1.7, -0.57, 0.57, 1.7].map((x, idx) => (
            <group key={x} position={[x, 1.55, config.wardrobeType === 'Sliding' && idx % 2 === 1 ? -2.32 : -2.36]}>
              {config.wardrobeType !== 'Walk-In' && (
                <mesh>
                  <boxGeometry args={[1.08, 2.95, 0.05]} />
                  {config.doorStyle === 'Bronze Tinted Glass' ? (
                    <meshStandardMaterial color="#6B4F37" transparent opacity={0.58} roughness={0.15} metalness={0.35} />
                  ) : config.doorStyle === 'Fluted Timber + Mirror' && idx % 2 === 1 ? (
                    <meshStandardMaterial color="#DCE3EA" roughness={0.08} metalness={0.88} />
                  ) : (
                    <meshStandardMaterial color={config.wardrobeFinish} roughness={0.5} />
                  )}
                </mesh>
              )}
              <mesh position={[-0.48, 0, -0.04]}>
                <boxGeometry args={[0.03, 2.8, 0.03]} />
                <meshBasicMaterial color={lightCfg.ledColor} />
              </mesh>
              <mesh position={[0.42, 0, 0.04]}>
                <boxGeometry args={[0.03, 0.55, 0.03]} />
                <meshStandardMaterial color={config.hardwareColor} metalness={0.85} roughness={0.2} />
              </mesh>
            </group>
          ))}

          {config.room === 'wardrobe' ? (
            <group position={[0, 0, 0.55]}>
              <RoundedBox args={[2.1, 0.88, 1.05]} radius={0.05} position={[0, 0.44, 0]}>
                <meshStandardMaterial color={config.wardrobeFinish} roughness={0.45} />
              </RoundedBox>
              <mesh position={[0, 0.92, 0]}>
                <boxGeometry args={[2.16, 0.08, 1.1]} />
                <meshStandardMaterial color={config.countertop} roughness={0.2} metalness={0.08} />
              </mesh>
            </group>
          ) : (
            <group position={[0, 0, 0.65]}>
              {/* Luxury Bed Frame & Upholstered Headboard */}
              <RoundedBox args={[2.8, 1.15, 0.18]} radius={0.04} position={[0, 0.65, -1.05]}>
                <meshStandardMaterial color={config.sofaFabric} roughness={0.85} />
              </RoundedBox>
              <RoundedBox args={[2.5, 0.42, 2.35]} radius={0.06} position={[0, 0.25, 0.12]}>
                <meshStandardMaterial color={config.sofaFabric} roughness={0.82} />
              </RoundedBox>
              <mesh position={[0, 0.5, 0.42]}>
                <boxGeometry args={[2.42, 0.14, 1.5]} />
                <meshStandardMaterial color="#FFFFFF" roughness={0.9} />
              </mesh>
            </group>
          )}
        </group>
      )}

      {/* ROOM 5: DINING AREA */}
      {config.room === 'dining' && (
        <group>
          <mesh position={[0, 1.65, -2.85]}>
            <boxGeometry args={[4.4, 3.0, 0.65]} />
            <meshStandardMaterial color={config.tvFinish} roughness={0.5} />
          </mesh>
          <mesh position={[0, 0.82, 0.1]}>
            <boxGeometry args={[3.2, 0.1, 1.35]} />
            <meshStandardMaterial color={config.countertop} roughness={0.2} metalness={0.08} />
          </mesh>
          {[-0.95, 0.95].map((x) => (
            <mesh key={x} position={[x, 0.39, 0.1]}>
              <cylinderGeometry args={[0.28, 0.34, 0.78, 24]} />
              <meshStandardMaterial color={config.woodPanel} roughness={0.55} />
            </mesh>
          ))}
          {[-0.9, 0, 0.9].map((x) => (
            <group key={x}>
              <RoundedBox args={[0.54, 0.48, 0.54]} radius={0.05} position={[x, 0.38, 1.05]}>
                <meshStandardMaterial color={config.sofaFabric} roughness={0.85} />
              </RoundedBox>
              <RoundedBox args={[0.54, 0.48, 0.54]} radius={0.05} position={[x, 0.38, -0.85]}>
                <meshStandardMaterial color={config.sofaFabric} roughness={0.85} />
              </RoundedBox>
            </group>
          ))}
          <mesh position={[0, 2.65, 0.1]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[1.05, 0.035, 12, 48]} />
            <meshStandardMaterial color={config.hardwareColor} metalness={0.88} roughness={0.2} />
          </mesh>
        </group>
      )}

      {/* ROOM 7: COMPLETE APARTMENT INTERIORS */}
      {config.room === 'apartment' && (
        <group>
          {/* Left Kitchen Wing */}
          <mesh position={[-3.4, 0.44, -1.0]}>
            <boxGeometry args={[1.0, 0.88, 3.8]} />
            <meshStandardMaterial color={config.cabinetColor} {...cabProps} />
          </mesh>
          <mesh position={[-3.4, 0.92, -1.0]}>
            <boxGeometry args={[1.08, 0.08, 3.86]} />
            <meshStandardMaterial color={config.countertop} roughness={0.2} />
          </mesh>
          {/* Center TV & Lounge */}
          <mesh position={[0, 1.75, -3.05]}>
            <boxGeometry args={[2.8, 2.8, 0.08]} />
            <meshStandardMaterial color={config.countertop} roughness={0.22} />
          </mesh>
          <mesh position={[0, 1.85, -2.98]}>
            <boxGeometry args={[1.85, 1.05, 0.05]} />
            <meshStandardMaterial color="#0D1117" roughness={0.1} metalness={0.85} />
          </mesh>
          <RoundedBox args={[2.8, 0.42, 0.52]} radius={0.04} position={[0, 0.52, -2.78]}>
            <meshStandardMaterial color={config.tvFinish} roughness={0.48} />
          </RoundedBox>
          <RoundedBox args={[2.6, 0.42, 0.95]} radius={0.08} position={[0, 0.25, 0.75]}>
            <meshStandardMaterial color={config.sofaFabric} roughness={0.85} />
          </RoundedBox>
          {/* Right Wardrobe Bay */}
          <mesh position={[3.4, 1.55, -1.0]}>
            <boxGeometry args={[0.9, 3.1, 3.6]} />
            <meshStandardMaterial color={config.wardrobeFinish} roughness={0.55} />
          </mesh>
        </group>
      )}

      <ContactShadows position={[0, 0.01, 0]} opacity={0.35} scale={12} blur={2} far={4} />
    </group>
  );
}

interface Showroom3DExperienceProps {
  onRequestQuote: (summary: string, config?: ShowroomConfig) => void;
  onSaveFavorite: (fav: SavedFavoriteDesign) => void;
  initialSharedConfig?: ShowroomConfig | null;
}

export function Showroom3DExperience({
  onRequestQuote,
  onSaveFavorite,
  initialSharedConfig,
}: Showroom3DExperienceProps) {
  const [config, setConfig] = useState<ShowroomConfig>(initialSharedConfig ?? DEFAULT_SHOWROOM_CONFIG);
  const [cameraPreset, setCameraPreset] = useState<CameraPresetKey>('hero');
  const [zoomFactor, setZoomFactor] = useState<number>(1.0);
  const [viewMode, setViewMode] = useState<'3d' | 'render'>('3d');
  const [showHotspots, setShowHotspots] = useState<boolean>(true);
  const [statusToast, setStatusToast] = useState<string | null>(null);
  const [saving, setSaving] = useState<boolean>(false);

  useEffect(() => {
    if (initialSharedConfig) {
      setConfig(initialSharedConfig);
    }
  }, [initialSharedConfig]);

  const activeRoom = SHOWROOM_ROOMS.find((r) => r.id === config.room) ?? SHOWROOM_ROOMS[0];
  const presetObj = CAMERA_PRESETS[cameraPreset];

  const notify = (msg: string) => {
    setStatusToast(msg);
    window.setTimeout(() => setStatusToast(null), 3600);
  };

  const handleSaveDesign = async (shouldCopyShare = false) => {
    setSaving(true);
    const code = `SMR-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;
    const serialized: Record<string, string> = {
      room: activeRoom.title,
      wallColor: config.wallColor,
      sofaFabric: config.sofaFabric,
      floorColor: config.floorColor,
      tvFinish: config.tvFinish,
      woodPanel: config.woodPanel,
      lightingStyle: config.lightingStyle,
      kitchenLayout: config.kitchenLayout,
      cabinetColor: config.cabinetColor,
      cabinetFinish: config.cabinetFinish,
      countertop: config.countertop,
      backsplash: config.backsplash,
      wardrobeType: config.wardrobeType,
      doorStyle: config.doorStyle,
      wardrobeFinish: config.wardrobeFinish,
    };

    try {
      await Promise.race([
        supabase.from('design_configurations').insert({
          share_code: code,
          room_type: config.room,
          config_json: config,
        }),
        new Promise((resolve) => setTimeout(resolve, 4500)),
      ]);
    } catch {
      // Save locally seamlessly even if Supabase network is busy
    }

    onSaveFavorite({
      id: code,
      title: `${activeRoom.title} (${code})`,
      subtitle:
        config.room === 'kitchen'
          ? `${config.kitchenLayout} · ${config.cabinetFinish}`
          : config.room === 'wardrobe' || config.room === 'bedroom'
          ? `${config.wardrobeType} · ${config.doorStyle}`
          : `${config.lightingStyle} lighting · Custom finishes`,
      shareCode: code,
      roomType: config.room,
      config: serialized,
      savedAt: new Date().toISOString(),
    });

    if (shouldCopyShare) {
      const shareUrl = `${window.location.origin}/?design=${code}#experience-3d`;
      try {
        await navigator.clipboard.writeText(shareUrl);
        notify(`Saved & share link copied: ${code}`);
      } catch {
        notify(`Design saved! Share code: ${code}`);
      }
    } else {
      notify(`Saved to Favorites (${code})`);
    }
    setSaving(false);
  };

  const buildSummaryText = () => {
    if (config.room === 'kitchen') {
      return `3D Customized Modular Kitchen (${config.kitchenLayout}, ${config.cabinetFinish}, Hardware: ${config.hardwareColor})`;
    }
    if (config.room === 'wardrobe' || config.room === 'bedroom') {
      return `3D Customized ${activeRoom.title} (${config.wardrobeType} Wardrobe, ${config.doorStyle})`;
    }
    return `3D Customized ${activeRoom.title} (${config.lightingStyle} lighting)`;
  };

  const renderFallbackView = (
    <div className="relative w-full h-full bg-[#EFE9DD] flex items-center justify-center overflow-hidden rounded-2xl">
      <img
        src={activeRoom.fallbackRender}
        alt={activeRoom.title}
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#1C1917]/65 via-transparent to-transparent" />
      <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-end justify-between gap-2 text-white">
        <div>
          <span className="font-mono text-[10px] uppercase tracking-widest text-[#F0D08A]">
            HD Render View · {activeRoom.title}
          </span>
          <p className="font-serif text-xl font-bold">{activeRoom.subtitle}</p>
        </div>
      </div>
    </div>
  );

  return (
    <section id="experience-3d" className="section-padding bg-obsidian-ambient relative z-10 border-t border-gold/20">
      <div className="container-max">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-gold font-semibold mb-2">
              Interactive 3D Virtual Showroom
            </p>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#1C1917]">
              Step Inside Your Future Home in <span className="text-gradient-gold">3D</span>
            </h2>
            <p className="text-[#57534E] text-sm md:text-base max-w-2xl mt-2">
              Explore all 7 signature rooms with Three.js &amp; React Three Fiber—orbit, zoom, switch camera angles, and customize every material live.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setViewMode('3d')}
              className={`px-4 py-2 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                viewMode === '3d'
                  ? 'bg-gold text-white border-gold shadow-sm'
                  : 'bg-white/90 text-[#44403C] border-gold/30 hover:border-gold'
              }`}
            >
              3D Interactive View
            </button>
            <button
              type="button"
              onClick={() => setViewMode('render')}
              className={`px-4 py-2 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                viewMode === 'render'
                  ? 'bg-[#1C1917] text-white border-[#1C1917] shadow-sm'
                  : 'bg-white/90 text-[#44403C] border-gold/30 hover:border-gold'
              }`}
            >
              HD Render View
            </button>
          </div>
        </div>

        {/* 7 Room Tabs */}
        <div className="flex flex-wrap gap-2 mb-6" role="tablist" aria-label="3D Virtual Showroom Rooms">
          {SHOWROOM_ROOMS.map((r) => {
            const active = config.room === r.id;
            return (
              <button
                key={r.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setConfig((prev) => ({ ...prev, room: r.id }));
                  setCameraPreset('hero');
                  setZoomFactor(1.0);
                }}
                className={`px-3.5 py-2 rounded-full text-xs sm:text-sm font-medium border transition-all cursor-pointer ${
                  active
                    ? 'bg-emerald-700 text-white border-emerald-700 shadow-sm font-semibold'
                    : 'bg-white/90 text-[#1C1917] border-gold/25 hover:border-gold hover:bg-gold/10'
                }`}
              >
                {r.title}
              </button>
            );
          })}
        </div>

        <div className="grid lg:grid-cols-12 gap-6 items-stretch">
          {/* Left / Main 3D Stage */}
          <div className="lg:col-span-8 card-elevated p-3 sm:p-4 flex flex-col justify-between">
            <div className="relative h-[430px] sm:h-[520px] rounded-2xl overflow-hidden bg-[#EFE8DA] border border-gold/20">
              {viewMode === 'render' ? (
                renderFallbackView
              ) : (
                <WebGLErrorBoundary fallback={renderFallbackView}>
                  <Canvas shadows camera={{ fov: 46, position: presetObj.pos }} dpr={[1, 1.5]}>
                    <color attach="background" args={['#EFE8DA']} />
                    <Suspense fallback={null}>
                      <CameraRig
                        presetPos={presetObj.pos}
                        presetTarget={presetObj.target}
                        zoomFactor={zoomFactor}
                      />
                      <ArchitecturalShell config={config} />
                      {showHotspots &&
                        activeRoom.hotspots.map((hs) => (
                          <Html key={hs.label} position={hs.pos} center distanceFactor={8}>
                            <div className="group relative flex items-center gap-1.5 bg-white/95 border border-gold/45 rounded-full px-2.5 py-1 shadow-md whitespace-nowrap">
                              <span className="w-2 h-2 rounded-full bg-gold" />
                              <span className="text-[11px] font-semibold text-[#1C1917]">{hs.label}</span>
                              <div className="hidden group-hover:block absolute left-1/2 -translate-x-1/2 bottom-full mb-2 w-52 p-2.5 rounded-xl bg-[#1C1917] text-white text-[11px] whitespace-normal shadow-lg z-50">
                                {hs.detail}
                              </div>
                            </div>
                          </Html>
                        ))}
                    </Suspense>
                  </Canvas>
                </WebGLErrorBoundary>
              )}

              {/* Camera Angle + Zoom Overlay Bar */}
              <div className="absolute top-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
                <div className="flex flex-wrap gap-1.5 pointer-events-auto">
                  {(Object.keys(CAMERA_PRESETS) as CameraPresetKey[]).map((key) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setCameraPreset(key)}
                      className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full text-[11px] font-medium border transition-colors cursor-pointer ${
                        cameraPreset === key
                          ? 'bg-[#1C1917] text-white border-[#1C1917]'
                          : 'bg-white/90 text-[#1C1917] border-gold/25 hover:border-gold'
                      }`}
                    >
                      <Camera className="w-3 h-3 text-gold" />
                      <span>{CAMERA_PRESETS[key].label}</span>
                    </button>
                  ))}
                </div>

                {viewMode === '3d' && (
                  <div className="flex items-center gap-1 bg-white/95 border border-gold/30 rounded-full p-1 pointer-events-auto shadow-sm">
                    <button
                      type="button"
                      onClick={() => setZoomFactor((z) => Math.min(1.6, Number((z + 0.15).toFixed(2))))}
                      aria-label="Zoom out 3D showroom"
                      className="p-1.5 rounded-full hover:bg-gold/15 text-[#1C1917] cursor-pointer"
                    >
                      <ZoomOut className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setZoomFactor(1.0);
                        setCameraPreset('hero');
                      }}
                      aria-label="Reset camera"
                      className="p-1.5 rounded-full hover:bg-gold/15 text-[#57534E] cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setZoomFactor((z) => Math.max(0.65, Number((z - 0.15).toFixed(2))))}
                      aria-label="Zoom in 3D showroom"
                      className="p-1.5 rounded-full hover:bg-gold/15 text-[#1C1917] cursor-pointer"
                    >
                      <ZoomIn className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowHotspots((v) => !v)}
                      title="Toggle Feature Pins"
                      className={`px-2 py-1 rounded-full text-[10px] font-mono cursor-pointer ${
                        showHotspots ? 'bg-gold/20 text-[#8C6115]' : 'text-[#57534E]'
                      }`}
                    >
                      <Eye className="w-3 h-3 inline mr-1" />
                      Pins
                    </button>
                  </div>
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-3 px-1">
              <div>
                <p className="font-serif font-bold text-lg text-[#1C1917]">{activeRoom.title}</p>
                <p className="text-xs text-[#57534E]">
                  Drag to rotate · Pinch or click + / − to zoom · Customized finishes update in real time
                </p>
              </div>
              {statusToast && (
                <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-600/15 border border-emerald-600/35 text-emerald-800 text-xs font-medium">
                  <Check className="w-3.5 h-3.5" />
                  <span>{statusToast}</span>
                </div>
              )}
            </div>
          </div>

          {/* Right Live 3D Customizer Studio Panel */}
          <aside className="lg:col-span-4 card-elevated p-5 sm:p-6 flex flex-col justify-between gap-4">
            <div className="space-y-4 overflow-y-auto max-h-[480px] pr-1">
              <div className="flex items-center justify-between border-b border-gold/20 pb-3">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-gold font-semibold">
                    3D Interior Customizer
                  </span>
                  <h3 className="font-serif text-xl font-bold text-[#1C1917]">
                    {config.room === 'kitchen'
                      ? 'Modular Kitchen Studio'
                      : config.room === 'wardrobe' || config.room === 'bedroom'
                      ? 'Wardrobe & Suite Studio'
                      : 'Living & Material Studio'}
                  </h3>
                </div>
                <Sparkles className="w-5 h-5 text-gold shrink-0" />
              </div>

              {/* Lighting Style (Available Across All Rooms) */}
              <div>
                <label className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-[#57534E] mb-1.5">
                  <Sun className="w-3.5 h-3.5 text-gold" />
                  <span>Lighting Style</span>
                </label>
                <div className="grid grid-cols-3 gap-1.5">
                  {(['morning', 'golden', 'evening'] as LightingStyleOption[]).map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setConfig((prev) => ({ ...prev, lightingStyle: mode }))}
                      className={`px-2.5 py-1.5 rounded-lg text-xs font-medium capitalize border cursor-pointer ${
                        config.lightingStyle === mode
                          ? 'bg-gold text-white border-gold'
                          : 'bg-white border-gold/25 text-[#44403C]'
                      }`}
                    >
                      {mode}
                    </button>
                  ))}
                </div>
              </div>

              {/* MODULAR KITCHEN CUSTOMIZER CONTROLS */}
              {config.room === 'kitchen' && (
                <>
                  <div>
                    <label className="block font-mono text-[10px] uppercase tracking-wider text-[#57534E] mb-1.5">
                      Kitchen Layout
                    </label>
                    <div className="flex flex-wrap gap-1.5">
                      {(['L-Shaped', 'U-Shaped', 'Parallel', 'Island', 'Straight'] as KitchenLayoutType[]).map(
                        (lay) => (
                          <button
                            key={lay}
                            type="button"
                            onClick={() => setConfig((prev) => ({ ...prev, kitchenLayout: lay }))}
                            className={`px-2.5 py-1 rounded-full text-xs border cursor-pointer ${
                              config.kitchenLayout === lay
                                ? 'bg-emerald-700 text-white border-emerald-700'
                                : 'bg-white border-gold/25 text-[#44403C]'
                            }`}
                          >
                            {lay}
                          </button>
                        )
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block font-mono text-[10px] uppercase tracking-wider text-[#57534E] mb-1.5">
                      Cabinet Colours
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {[
                        { label: 'Oak', hex: '#8E5D33' },
                        { label: 'Walnut', hex: '#5C4332' },
                        { label: 'Ivory', hex: '#EFECE4' },
                        { label: 'Sage', hex: '#3E5C50' },
                        { label: 'Slate', hex: '#2D3B4E' },
                      ].map((c) => (
                        <button
                          key={c.hex}
                          type="button"
                          onClick={() => setConfig((prev) => ({ ...prev, cabinetColor: c.hex }))}
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-xs cursor-pointer ${
                            config.cabinetColor === c.hex ? 'border-gold bg-gold/15 font-semibold' : 'border-gold/25 bg-white'
                          }`}
                        >
                          <span className="w-3 h-3 rounded-full border border-black/15" style={{ backgroundColor: c.hex }} />
                          <span>{c.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block font-mono text-[10px] uppercase tracking-wider text-[#57534E] mb-1.5">
                      Cabinet Finish &amp; Hardware
                    </label>
                    <div className="grid grid-cols-3 gap-1.5 mb-2">
                      {(['Acrylic Gloss', 'Matte Mica', 'Satin Veneer'] as const).map((f) => (
                        <button
                          key={f}
                          type="button"
                          onClick={() => setConfig((prev) => ({ ...prev, cabinetFinish: f }))}
                          className={`px-2 py-1.5 rounded-lg text-[11px] border cursor-pointer ${
                            config.cabinetFinish === f ? 'border-gold bg-gold/15 font-semibold' : 'border-gold/25 bg-white'
                          }`}
                        >
                          {f}
                        </button>
                      ))}
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {[
                        { label: 'Brass Handles', hex: '#D4A853' },
                        { label: 'Matte Black', hex: '#1C1917' },
                        { label: 'Chamfered Chrome', hex: '#9CA3AF' },
                      ].map((h) => (
                        <button
                          key={h.hex}
                          type="button"
                          onClick={() => setConfig((prev) => ({ ...prev, hardwareColor: h.hex }))}
                          className={`px-2.5 py-1 rounded-full text-[11px] border cursor-pointer ${
                            config.hardwareColor === h.hex ? 'border-gold bg-gold/15 font-semibold' : 'border-gold/25 bg-white'
                          }`}
                        >
                          {h.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block font-mono text-[10px] uppercase tracking-wider text-[#57534E] mb-1.5">
                      Countertop &amp; Backsplash
                    </label>
                    <div className="flex flex-wrap gap-1.5">
                      {[
                        { label: 'Statuario Quartz', counter: '#F9F8F5', back: '#EDE8DC' },
                        { label: 'Travertine Gold', counter: '#E4D8C1', back: '#DFD3BE' },
                        { label: 'Galaxy Granite', counter: '#1E2228', back: '#454A54' },
                      ].map((m) => (
                        <button
                          key={m.label}
                          type="button"
                          onClick={() =>
                            setConfig((prev) => ({ ...prev, countertop: m.counter, backsplash: m.back }))
                          }
                          className={`px-2.5 py-1 rounded-full text-[11px] border cursor-pointer ${
                            config.countertop === m.counter ? 'border-gold bg-gold/15 font-semibold' : 'border-gold/25 bg-white'
                          }`}
                        >
                          {m.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </>
              )}

              {/* WARDROBE & BEDROOM CUSTOMIZER CONTROLS */}
              {(config.room === 'wardrobe' || config.room === 'bedroom') && (
                <>
                  <div>
                    <label className="block font-mono text-[10px] uppercase tracking-wider text-[#57534E] mb-1.5">
                      Wardrobe Configuration
                    </label>
                    <div className="grid grid-cols-3 gap-1.5">
                      {(['Sliding', 'Hinged', 'Walk-In'] as WardrobeTypeOption[]).map((wType) => (
                        <button
                          key={wType}
                          type="button"
                          onClick={() => setConfig((prev) => ({ ...prev, wardrobeType: wType }))}
                          className={`px-2.5 py-1.5 rounded-lg text-xs border cursor-pointer ${
                            config.wardrobeType === wType
                              ? 'bg-emerald-700 text-white border-emerald-700 font-semibold'
                              : 'bg-white border-gold/25 text-[#44403C]'
                          }`}
                        >
                          {wType}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block font-mono text-[10px] uppercase tracking-wider text-[#57534E] mb-1.5">
                      Door Style
                    </label>
                    <div className="flex flex-col gap-1.5">
                      {(['Bronze Tinted Glass', 'Fluted Timber + Mirror', 'Two-Tone Matte Mica'] as const).map(
                        (ds) => (
                          <button
                            key={ds}
                            type="button"
                            onClick={() => setConfig((prev) => ({ ...prev, doorStyle: ds }))}
                            className={`text-left px-3 py-1.5 rounded-lg text-xs border cursor-pointer ${
                              config.doorStyle === ds ? 'border-gold bg-gold/15 font-semibold' : 'border-gold/25 bg-white'
                            }`}
                          >
                            {ds}
                          </button>
                        )
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block font-mono text-[10px] uppercase tracking-wider text-[#57534E] mb-1.5">
                      Wardrobe Finish &amp; Colour
                    </label>
                    <div className="flex flex-wrap gap-1.5">
                      {[
                        { label: 'Satin Walnut', hex: '#5C4332' },
                        { label: 'Champagne Ash', hex: '#C8B08E' },
                        { label: 'Ivory Suede', hex: '#E7E1D5' },
                        { label: 'Charcoal', hex: '#2F333B' },
                      ].map((w) => (
                        <button
                          key={w.hex}
                          type="button"
                          onClick={() => setConfig((prev) => ({ ...prev, wardrobeFinish: w.hex }))}
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs border cursor-pointer ${
                            config.wardrobeFinish === w.hex ? 'border-gold bg-gold/15 font-semibold' : 'border-gold/25 bg-white'
                          }`}
                        >
                          <span className="w-3 h-3 rounded-full border border-black/15" style={{ backgroundColor: w.hex }} />
                          <span>{w.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </>
              )}

              {/* LIVING / TV / DINING / APARTMENT CUSTOMIZER CONTROLS */}
              {(config.room === 'living' ||
                config.room === 'tv' ||
                config.room === 'dining' ||
                config.room === 'apartment') && (
                <>
                  <div>
                    <label className="block font-mono text-[10px] uppercase tracking-wider text-[#57534E] mb-1.5">
                      Wall Colours
                    </label>
                    <div className="flex flex-wrap gap-1.5">
                      {[
                        { label: 'Alabaster', hex: '#F3EDE2' },
                        { label: 'Champagne', hex: '#EAE0CF' },
                        { label: 'Sage Mist', hex: '#D8E0D5' },
                        { label: 'Espresso', hex: '#35302D' },
                      ].map((w) => (
                        <button
                          key={w.hex}
                          type="button"
                          onClick={() => setConfig((prev) => ({ ...prev, wallColor: w.hex }))}
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs border cursor-pointer ${
                            config.wallColor === w.hex ? 'border-gold bg-gold/15 font-semibold' : 'border-gold/25 bg-white'
                          }`}
                        >
                          <span className="w-3 h-3 rounded-full border border-black/15" style={{ backgroundColor: w.hex }} />
                          <span>{w.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block font-mono text-[10px] uppercase tracking-wider text-[#57534E] mb-1.5">
                      Sofa Fabric
                    </label>
                    <div className="flex flex-wrap gap-1.5">
                      {[
                        { label: 'Bouclé', hex: '#F4EFE6' },
                        { label: 'Oat Linen', hex: '#DED4C4' },
                        { label: 'Terracotta', hex: '#9C5642' },
                        { label: 'Graphite', hex: '#4A525D' },
                      ].map((s) => (
                        <button
                          key={s.hex}
                          type="button"
                          onClick={() => setConfig((prev) => ({ ...prev, sofaFabric: s.hex }))}
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs border cursor-pointer ${
                            config.sofaFabric === s.hex ? 'border-gold bg-gold/15 font-semibold' : 'border-gold/25 bg-white'
                          }`}
                        >
                          <span className="w-3 h-3 rounded-full border border-black/15" style={{ backgroundColor: s.hex }} />
                          <span>{s.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block font-mono text-[10px] uppercase tracking-wider text-[#57534E] mb-1.5">
                      Flooring &amp; Wooden Panel Texture
                    </label>
                    <div className="flex flex-wrap gap-1.5">
                      {[
                        { label: 'Marble Floor', floor: '#EFE9DD', panel: '#8E5D33' },
                        { label: 'Oak Plank', floor: '#C8A377', panel: '#4A3326' },
                        { label: 'Dark Terrazzo', floor: '#2C3038', panel: '#C7AE8B' },
                      ].map((fp) => (
                        <button
                          key={fp.label}
                          type="button"
                          onClick={() =>
                            setConfig((prev) => ({ ...prev, floorColor: fp.floor, woodPanel: fp.panel }))
                          }
                          className={`px-2.5 py-1 rounded-full text-xs border cursor-pointer ${
                            config.floorColor === fp.floor ? 'border-gold bg-gold/15 font-semibold' : 'border-gold/25 bg-white'
                          }`}
                        >
                          {fp.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block font-mono text-[10px] uppercase tracking-wider text-[#57534E] mb-1.5">
                      TV Unit Finish
                    </label>
                    <div className="flex flex-wrap gap-1.5">
                      {[
                        { label: 'Satin Walnut', hex: '#5C4332' },
                        { label: 'Cashmere', hex: '#D7CCB9' },
                        { label: 'Charcoal Nero', hex: '#23272F' },
                      ].map((t) => (
                        <button
                          key={t.hex}
                          type="button"
                          onClick={() => setConfig((prev) => ({ ...prev, tvFinish: t.hex }))}
                          className={`px-2.5 py-1 rounded-full text-xs border cursor-pointer ${
                            config.tvFinish === t.hex ? 'border-gold bg-gold/15 font-semibold' : 'border-gold/25 bg-white'
                          }`}
                        >
                          {t.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Required Customizer Action Buttons */}
            <div className="pt-3 border-t border-gold/20 space-y-2">
              <div className="grid grid-cols-3 gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setConfig((prev) => ({ ...DEFAULT_SHOWROOM_CONFIG, room: prev.room }));
                    setCameraPreset('hero');
                    setZoomFactor(1.0);
                    notify('Design reset to studio defaults');
                  }}
                  className="inline-flex items-center justify-center gap-1 rounded-xl border border-gold/30 bg-white py-2 px-2 text-xs font-medium text-[#1C1917] hover:bg-gold/10 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5 text-gold" />
                  <span>Reset</span>
                </button>
                <button
                  type="button"
                  disabled={saving}
                  onClick={() => handleSaveDesign(false)}
                  className="inline-flex items-center justify-center gap-1 rounded-xl border border-gold/30 bg-white py-2 px-2 text-xs font-medium text-[#1C1917] hover:bg-gold/10 cursor-pointer"
                >
                  <Save className="w-3.5 h-3.5 text-gold" />
                  <span>Save</span>
                </button>
                <button
                  type="button"
                  disabled={saving}
                  onClick={() => handleSaveDesign(true)}
                  className="inline-flex items-center justify-center gap-1 rounded-xl border border-gold/30 bg-white py-2 px-2 text-xs font-medium text-[#1C1917] hover:bg-gold/10 cursor-pointer"
                >
                  <Share2 className="w-3.5 h-3.5 text-gold" />
                  <span>Share</span>
                </button>
              </div>

              <div className="grid grid-cols-1 gap-2">
                <button
                  type="button"
                  onClick={() => onRequestQuote(buildSummaryText(), config)}
                  className="btn-emerald w-full rounded-xl py-2.5 px-4 text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Request Quotation</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleSaveDesign(false)}
                  className="w-full rounded-xl border border-gold/25 bg-white/75 py-1.5 text-[11px] font-mono text-[#8C6115] inline-flex items-center justify-center gap-1.5 hover:bg-gold/10 cursor-pointer"
                >
                  <Heart className="w-3 h-3" />
                  <span>Save to Favorite Designs</span>
                </button>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
