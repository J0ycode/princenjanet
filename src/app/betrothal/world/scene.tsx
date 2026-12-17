"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Cloud, Clouds, Sky, Sparkles, useTexture } from "@react-three/drei";
import { Bloom, EffectComposer, N8AO, Noise, Vignette } from "@react-three/postprocessing";
import { Suspense, useMemo, useRef, type RefObject } from "react";
import * as THREE from "three";
import Church from "./church";

type Key = { p: number; pos: [number, number, number]; look: [number, number, number] };

/** The one continuous camera move: heaven, churchyard, doorway, aisle, altar. */
const PATH: Key[] = [
  { p: 0, pos: [0, 61, 28], look: [0, 56.5, -6] },
  { p: 0.1, pos: [0, 52, 42], look: [0, 34, -6] },
  { p: 0.22, pos: [0, 10, 54], look: [0, 11.5, 0] },
  { p: 0.3, pos: [0, 7, 40], look: [0, 10.5, 0] },
  { p: 0.4, pos: [0, 3.4, 9], look: [0, 3.3, 0] },
  { p: 0.5, pos: [0, 2.8, 1.2], look: [0, 2.3, -20] },
  { p: 0.58, pos: [0, 2.4, -6], look: [0, 1.7, -20] },
  { p: 0.72, pos: [0, 2.3, -10.5], look: [0, 1.6, -20] },
  { p: 0.8, pos: [-2.7, 3, -17], look: [0, 3.4, -40] },
  { p: 0.9, pos: [-0.6, 3.4, -21], look: [0, 4.6, -43] },
  { p: 1, pos: [0, 3.6, -25.5], look: [0, 5.4, -44] },
];

const smooth = (t: number) => t * t * (3 - 2 * t);
const tmpA = new THREE.Vector3();
const tmpB = new THREE.Vector3();

function sample(p: number, outPos: THREE.Vector3, outLook: THREE.Vector3) {
  let i = 0;
  while (i < PATH.length - 2 && p > PATH[i + 1].p) i++;
  const a = PATH[i];
  const b = PATH[i + 1];
  const t = smooth(THREE.MathUtils.clamp((p - a.p) / (b.p - a.p), 0, 1));
  outPos.set(...a.pos).lerp(tmpA.set(...b.pos), t);
  outLook.set(...a.look).lerp(tmpB.set(...b.look), t);
}

function CameraRig({ targetRef, easedRef }: { targetRef: RefObject<number>; easedRef: RefObject<number> }) {
  const look = useMemo(() => new THREE.Vector3(), []);
  const pos = useMemo(() => new THREE.Vector3(), []);
  useFrame(({ pointer, camera, size }, dt) => {
    easedRef.current = THREE.MathUtils.damp(easedRef.current, targetRef.current, 3.2, dt);
    sample(easedRef.current, pos, look);
    const cam = camera as THREE.PerspectiveCamera;
    const fov = size.width < size.height ? 68 : 48;
    if (cam.fov !== fov) {
      cam.fov = fov;
      cam.updateProjectionMatrix();
    }
    cam.position.set(pos.x + pointer.x * 0.35, pos.y + pointer.y * 0.2, pos.z);
    cam.lookAt(look.x + pointer.x * 0.6, look.y + pointer.y * 0.3, look.z);
  });
  return null;
}

/** Sunlight fades and candlelight takes over as the camera crosses the threshold. */
function Lighting({ eased }: { eased: RefObject<number> }) {
  const sun = useRef<THREE.DirectionalLight>(null);
  const hemi = useRef<THREE.HemisphereLight>(null);
  const fog = useRef<THREE.Fog>(null);
  const outside = useMemo(() => new THREE.Color("#c9bcc8"), []);
  const inside = useMemo(() => new THREE.Color("#2a1a10"), []);
  useFrame(() => {
    const k = THREE.MathUtils.smoothstep(eased.current, 0.44, 0.56);
    if (sun.current) sun.current.intensity = THREE.MathUtils.lerp(3, 0.35, k);
    if (hemi.current) hemi.current.intensity = THREE.MathUtils.lerp(1.1, 0.35, k);
    if (fog.current) {
      fog.current.color.lerpColors(outside, inside, k);
      fog.current.near = THREE.MathUtils.lerp(70, 18, k);
      fog.current.far = THREE.MathUtils.lerp(260, 60, k);
    }
  });
  return (
    <>
      <fog ref={fog} attach="fog" args={["#c9bcc8", 70, 260]} />
      <hemisphereLight ref={hemi} args={["#ffe9cf", "#55603a", 1.1]} />
      <directionalLight ref={sun} position={[60, 25, 50]} intensity={3} color="#ffd6a0" />
      <ambientLight intensity={0.35} color="#ffdcb0" />
      <pointLight position={[0, 7, -14]} intensity={30} distance={26} color="#ffd9a0" />
    </>
  );
}

function HeavenlyCross() {
  const g = useRef<THREE.Group>(null);
  const halo = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (g.current) {
      g.current.rotation.y = Math.sin(t * 0.35) * 0.25;
      g.current.position.y = 63 + Math.sin(t * 0.8) * 0.15;
    }
    if (halo.current) halo.current.scale.setScalar(1 + Math.sin(t * 1.4) * 0.05);
  });
  const gilt = { color: "#f7dc9a", emissive: "#ffcf70", emissiveIntensity: 3, metalness: 0.5, roughness: 0.25, toneMapped: false };
  return (
    <group ref={g} position={[0, 63, -6]}>
      <mesh>
        <boxGeometry args={[0.45, 5, 0.45]} />
        <meshStandardMaterial {...gilt} />
      </mesh>
      <mesh position={[0, 1, 0]}>
        <boxGeometry args={[3, 0.45, 0.45]} />
        <meshStandardMaterial {...gilt} />
      </mesh>
      <mesh ref={halo} position={[0, 1, -0.6]}>
        <circleGeometry args={[2.6, 64]} />
        <meshBasicMaterial color="#fff2cc" transparent opacity={0.18} toneMapped={false} depthWrite={false} />
      </mesh>
    </group>
  );
}

function Heavens({ easedRef }: { easedRef: RefObject<number> }) {
  const group = useRef<THREE.Group>(null);
  useFrame(() => {
    if (group.current) group.current.visible = easedRef.current < 0.32;
  });
  return (
    <group ref={group}>
      <Clouds material={THREE.MeshLambertMaterial} limit={90}>
        <Cloud seed={1} segments={18} bounds={[22, 2, 6]} volume={14} position={[0, 54, -10]} color="#fff6ec" opacity={0.9} speed={0.12} fade={30} />
        <Cloud seed={4} segments={10} bounds={[12, 2, 4]} volume={10} position={[-20, 62, -22]} color="#ffe6d6" opacity={0.75} speed={0.1} fade={30} />
        <Cloud seed={9} segments={10} bounds={[12, 2, 4]} volume={10} position={[22, 63, -26]} color="#f3e4ff" opacity={0.75} speed={0.1} fade={30} />
        <Cloud seed={13} segments={20} bounds={[36, 2, 20]} volume={16} position={[0, 40, 8]} color="#ffffff" opacity={0.6} speed={0.08} fade={30} />
      </Clouds>
    </group>
  );
}

function Couple() {
  const tex = useTexture("/betrothal/scenes/couple.webp", (t) => { t.colorSpace = THREE.SRGBColorSpace; });
  const h = 2.5;
  const w = (h * 424) / 476;
  return (
    <mesh position={[0, h / 2 + 0.02, -18]}>
      <planeGeometry args={[w, h]} />
      <meshBasicMaterial map={tex} transparent alphaTest={0.04} depthWrite={false} color="#f2e2c8" />
    </mesh>
  );
}

export default function World({ progress }: { progress: RefObject<number> }) {
  const eased = useRef(0);
  return (
    <Canvas
      camera={{ position: [0, 64, 24], fov: 48, near: 0.1, far: 600 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, powerPreference: "high-performance", toneMappingExposure: 0.72 }}
      aria-hidden="true"
    >
      <Sky distance={4500} sunPosition={[90, 9, 70]} turbidity={6} rayleigh={1.2} mieCoefficient={0.006} mieDirectionalG={0.86} />
      <Lighting eased={eased} />
      <CameraRig targetRef={progress} easedRef={eased} />
      <HeavenlyCross />
      <Heavens easedRef={eased} />
      <Church progress={eased} />
      <Suspense fallback={null}>
        <Couple />
      </Suspense>
      <Sparkles count={160} scale={[60, 30, 40]} position={[0, 60, -6]} size={6} speed={0.25} color="#fff1c8" />
      <Sparkles count={120} scale={[14, 10, 40]} position={[0, 5, -22]} size={3} speed={0.15} color="#ffe2a8" />
      <EffectComposer>
        <N8AO aoRadius={1.6} intensity={2.4} distanceFalloff={1} halfRes />
        <Bloom intensity={0.9} luminanceThreshold={0.82} mipmapBlur />
        <Vignette eskil={false} offset={0.2} darkness={0.75} />
        <Noise opacity={0.045} premultiply />
      </EffectComposer>
    </Canvas>
  );
}
