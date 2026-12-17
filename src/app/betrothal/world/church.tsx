"use client";

import { useFrame } from "@react-three/fiber";
import { useLayoutEffect, useMemo, useRef, type RefObject } from "react";
import * as THREE from "three";
import { glowTexture, photoTexture, stainedGlassTexture, surface, type Surface } from "./textures";

export const NAVE = { halfWidth: 8, height: 12, length: 44 };
const DOOR = { half: 1.8, spring: 5.2 };
const GOLD = { color: "#d9b25f", metalness: 0.85, roughness: 0.28 };

function ease(t: number) {
  const x = THREE.MathUtils.clamp(t, 0, 1);
  return x * x * (3 - 2 * x);
}

function useInstances(ref: RefObject<THREE.InstancedMesh | null>, matrices: THREE.Matrix4[]) {
  useLayoutEffect(() => {
    const mesh = ref.current;
    if (!mesh) return;
    matrices.forEach((m, i) => mesh.setMatrixAt(i, m));
    mesh.instanceMatrix.needsUpdate = true;
  }, [ref, matrices]);
}

function at(x: number, y: number, z: number) {
  return new THREE.Matrix4().makeTranslation(x, y, z);
}

/* Facade: Kerala baroque front with an arched doorway */
function Facade({ plaster }: { plaster: Surface }) {
  const geometry = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(-9, 0);
    s.lineTo(9, 0);
    s.lineTo(9, 13);
    s.lineTo(6.6, 13);
    s.quadraticCurveTo(6.4, 15.4, 4.4, 15.6);
    s.quadraticCurveTo(3.4, 15.8, 3.2, 17);
    s.quadraticCurveTo(2.4, 18.6, 1.5, 19);
    s.lineTo(-1.5, 19);
    s.quadraticCurveTo(-2.4, 18.6, -3.2, 17);
    s.quadraticCurveTo(-3.4, 15.8, -4.4, 15.6);
    s.quadraticCurveTo(-6.4, 15.4, -6.6, 13);
    s.lineTo(-9, 13);
    s.closePath();
    const door = new THREE.Path();
    door.moveTo(-DOOR.half, 0.02);
    door.lineTo(DOOR.half, 0.02);
    door.lineTo(DOOR.half, DOOR.spring);
    door.absarc(0, DOOR.spring, DOOR.half, 0, Math.PI, false);
    door.lineTo(-DOOR.half, 0.02);
    const win = new THREE.Path();
    win.moveTo(-0.8, 9);
    win.lineTo(0.8, 9);
    win.lineTo(0.8, 11);
    win.absarc(0, 11, 0.8, 0, Math.PI, false);
    win.lineTo(-0.8, 9);
    s.holes.push(door, win);
    const g = new THREE.ExtrudeGeometry(s, { depth: 1, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05, bevelSegments: 1 });
    g.translate(0, 0, -0.5);
    return g;
  }, []);

  const pilasters = [-8.2, -5.4, -3, 3, 5.4, 8.2];
  return (
    <group>
      <mesh geometry={geometry}>
        <meshStandardMaterial {...plaster} color="#ffffff" roughness={0.85} />
      </mesh>
      {pilasters.map((x) => (
        <group key={x}>
          <mesh position={[x, 6.5, 0.75]}>
            <boxGeometry args={[0.7, 13, 0.5]} />
            <meshStandardMaterial color="#ffffff" roughness={0.8} />
          </mesh>
          <mesh position={[x, 13.6, 0.75]}>
            <coneGeometry args={[0.28, 1.2, 8]} />
            <meshStandardMaterial color="#ffffff" roughness={0.8} />
          </mesh>
        </group>
      ))}
      {[6.6, 13].map((y) => (
        <mesh key={y} position={[0, y, 0.85]}>
          <boxGeometry args={[18.8, 0.35, 0.7]} />
          <meshStandardMaterial color="#efe8da" roughness={0.8} />
        </mesh>
      ))}
      <mesh position={[0, DOOR.spring, 0.55]}>
        <torusGeometry args={[DOOR.half + 0.25, 0.18, 8, 32, Math.PI]} />
        <meshStandardMaterial color="#ffffff" roughness={0.7} />
      </mesh>
      {[-4.2, 4.2].map((x) => (
        <group key={x} position={[x, 8.6, 0.55]}>
          <mesh>
            <boxGeometry args={[1.1, 2.2, 0.2]} />
            <meshStandardMaterial color="#d9d1c2" roughness={0.9} />
          </mesh>
          <mesh position={[0, -0.1, 0.25]}>
            <capsuleGeometry args={[0.22, 1, 4, 8]} />
            <meshStandardMaterial color="#f0ece4" roughness={0.6} />
          </mesh>
        </group>
      ))}
      <mesh position={[0, 15.2, 0.55]}>
        <boxGeometry args={[1.2, 1.8, 0.2]} />
        <meshStandardMaterial color="#5d84c2" roughness={0.5} />
      </mesh>
      <group position={[0, 20.4, 0]}>
        <mesh>
          <boxGeometry args={[0.28, 2.6, 0.28]} />
          <meshStandardMaterial {...GOLD} />
        </mesh>
        <mesh position={[0, 0.45, 0]}>
          <boxGeometry args={[1.4, 0.28, 0.28]} />
          <meshStandardMaterial {...GOLD} />
        </mesh>
      </group>
      {[0, 1, 2].map((i) => (
        <mesh key={i} position={[0, 0.12 * (3 - i), 0.9 + (2 - i) * 0.7]}>
          <boxGeometry args={[8 - i * 1.2, 0.24 * (3 - i), 0.7]} />
          <meshStandardMaterial color="#cfc6b8" roughness={0.9} />
        </mesh>
      ))}
    </group>
  );
}

/* Doors swing inward with the scroll */
function Doors({ progress, door }: { progress: RefObject<number>; door: [THREE.Texture, THREE.Texture] }) {
  const left = useRef<THREE.Group>(null);
  const right = useRef<THREE.Group>(null);
  useFrame(() => {
    const open = ease((progress.current - 0.4) / 0.1) * Math.PI * 0.56;
    if (left.current) left.current.rotation.y = open;
    if (right.current) right.current.rotation.y = -open;
  });
  const leaf = (dir: 1 | -1) => (
    <group position={[(dir * DOOR.half) / 2, 0, 0]}>
      <mesh position={[0, 3.5, 0]}>
        <boxGeometry args={[DOOR.half - 0.02, 7, 0.18]} />
        <meshStandardMaterial map={door[dir > 0 ? 0 : 1]} roughness={0.5} />
      </mesh>
      <mesh position={[dir * (DOOR.half / 2 - 0.25), 3, 0.16]}>
        <cylinderGeometry args={[0.05, 0.05, 0.9, 8]} />
        <meshStandardMaterial {...GOLD} />
      </mesh>
    </group>
  );
  return (
    <group position={[0, 0, -0.35]}>
      <group ref={left} position={[-DOOR.half, 0, 0]}>{leaf(1)}</group>
      <group ref={right} position={[DOOR.half, 0, 0]}>{leaf(-1)}</group>
    </group>
  );
}

/* Nave shell: walls, roof, vault, stained glass */
function Shell({ plaster, roof }: { plaster: Surface; roof: Surface }) {
  const { halfWidth: w, height: h, length: l } = NAVE;
  const roofGeo = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(-w - 1.4, h);
    s.lineTo(w + 1.4, h);
    s.lineTo(0, h + 6);
    s.closePath();
    const g = new THREE.ExtrudeGeometry(s, { depth: l + 1, bevelEnabled: false });
    g.translate(0, 0, -l - 1);
    return g;
  }, [w, h, l]);
  const glass = useMemo(() => [stainedGlassTexture(0), stainedGlassTexture(1)], []);
  const windows = [-8, -16, -24, -32];
  return (
    <group>
      {[-1, 1].map((side) => (
        <mesh key={side} position={[side * (w + 0.3), h / 2, -l / 2]}>
          <boxGeometry args={[0.6, h, l]} />
          <meshStandardMaterial {...plaster} color="#f1e9da" roughness={0.9} />
        </mesh>
      ))}
      <mesh position={[0, h / 2, -l - 0.3]}>
        <boxGeometry args={[2 * w + 1.2, h, 0.6]} />
        <meshStandardMaterial {...plaster} color="#efe6d4" roughness={0.9} />
      </mesh>
      <mesh geometry={roofGeo}>
        <meshStandardMaterial {...roof} roughness={0.8} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, h, -l / 2]} rotation={[Math.PI / 2, 0, 0]} scale={[1, 1, 0.65]}>
        <cylinderGeometry args={[w, w, l, 32, 1, true, -Math.PI / 2, Math.PI]} />
        <meshStandardMaterial color="#5a3a24" roughness={0.7} side={THREE.DoubleSide} />
      </mesh>
      {Array.from({ length: 11 }, (_, i) => (
        <mesh key={i} position={[0, h, -2 - i * 4]} scale={[1, 0.65, 1]}>
          <torusGeometry args={[w - 0.05, 0.12, 6, 32, Math.PI]} />
          <meshStandardMaterial {...GOLD} roughness={0.4} />
        </mesh>
      ))}
      {windows.flatMap((z, i) => [-1, 1].map((side) => (
        <group key={`${z}${side}`} position={[side * (w - 0.02), 7.4, z]} rotation={[0, (-side * Math.PI) / 2, 0]}>
          <mesh>
            <planeGeometry args={[1.6, 4.2]} />
            <meshBasicMaterial map={glass[(i + (side > 0 ? 1 : 0)) % 2]} toneMapped={false} />
          </mesh>
          <mesh position={[0, 2.1, 0]}>
            <circleGeometry args={[0.8, 24, 0, Math.PI]} />
            <meshBasicMaterial color="#e8b730" toneMapped={false} />
          </mesh>
        </group>
      )))}
    </group>
  );
}

/* Interior: marble floor, red carpet, columns, pews */
function Interior({ marble, wood }: { marble: Surface; wood: THREE.Texture }) {
  const { halfWidth: w, length: l } = NAVE;
  const columns = useMemo(() => {
    const out: THREE.Matrix4[] = [];
    for (let z = -5; z >= -34; z -= 5.8) for (const x of [-5.4, 5.4]) out.push(at(x, 5, z));
    return out;
  }, []);
  const caps = useMemo(() => columns.map((m) => m.clone().multiply(at(0, 5.2, 0))), [columns]);
  const pews = useMemo(() => {
    const seats: THREE.Matrix4[] = [];
    const backs: THREE.Matrix4[] = [];
    for (let i = 0; i < 11; i++) {
      const z = -5 - i * 2.3;
      for (const x of [-3.1, 3.1]) {
        seats.push(at(x, 0.5, z));
        backs.push(at(x, 0.95, z + 0.35));
      }
    }
    return { seats, backs };
  }, []);
  const colRef = useRef<THREE.InstancedMesh>(null);
  const capRef = useRef<THREE.InstancedMesh>(null);
  const seatRef = useRef<THREE.InstancedMesh>(null);
  const backRef = useRef<THREE.InstancedMesh>(null);
  useInstances(colRef, columns);
  useInstances(capRef, caps);
  useInstances(seatRef, pews.seats);
  useInstances(backRef, pews.backs);
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, -l / 2]}>
        <planeGeometry args={[2 * w, l]} />
        <meshStandardMaterial {...marble} roughness={0.18} metalness={0.15} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, -19]}>
        <planeGeometry args={[1.7, 37]} />
        <meshStandardMaterial color="#7c1420" roughness={0.9} />
      </mesh>
      <instancedMesh ref={colRef} args={[undefined, undefined, columns.length]}>
        <cylinderGeometry args={[0.42, 0.5, 10, 16]} />
        <meshStandardMaterial color="#e9e1d1" roughness={0.6} />
      </instancedMesh>
      <instancedMesh ref={capRef} args={[undefined, undefined, caps.length]}>
        <boxGeometry args={[1.2, 0.5, 1.2]} />
        <meshStandardMaterial {...GOLD} />
      </instancedMesh>
      <instancedMesh ref={seatRef} args={[undefined, undefined, pews.seats.length]}>
        <boxGeometry args={[3.4, 0.14, 0.7]} />
        <meshStandardMaterial map={wood} color="#b08a70" roughness={0.42} />
      </instancedMesh>
      <instancedMesh ref={backRef} args={[undefined, undefined, pews.backs.length]}>
        <boxGeometry args={[3.4, 1, 0.1]} />
        <meshStandardMaterial map={wood} color="#a07d64" roughness={0.42} />
      </instancedMesh>
    </group>
  );
}

/* Sanctuary: steps, altar, golden reredos, crucifix, candles */
function Sanctuary() {
  const glow = useMemo(() => glowTexture(), []);
  const flames = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    flames.current?.children.forEach((f, i) => {
      f.scale.setScalar(0.32 + Math.sin(clock.elapsedTime * 9 + i * 1.7) * 0.04 + Math.sin(clock.elapsedTime * 23 + i) * 0.02);
    });
  });
  const candles: [number, number, number, number][] = [
    ...[-1.6, -1, -0.4, 0.4, 1, 1.6].map((x): [number, number, number, number] => [x, 2.45, -40.2, 0.9]),
    [-3.4, 2.4, -38.6, 2], [3.4, 2.4, -38.6, 2], [-6, 2.2, -36.5, 2], [6, 2.2, -36.5, 2],
  ];
  const gilt = { color: "#f3d88c", emissive: "#ffcf70", emissiveIntensity: 1.4, metalness: 0.7, roughness: 0.25 };
  return (
    <group>
      {[0, 1, 2].map((i) => (
        <mesh key={i} position={[0, 0.15 + i * 0.3, -36.4 - i * 0.9 - 3.6]}>
          <boxGeometry args={[14 - i, 0.3, 8 - i * 1.8]} />
          <meshStandardMaterial color={i === 2 ? "#e8ddc9" : "#d4c7b1"} roughness={0.35} />
        </mesh>
      ))}
      <group position={[0, 0.9, -40.2]}>
        <mesh position={[0, 0.55, 0]}>
          <boxGeometry args={[4.4, 1.1, 1.3]} />
          <meshStandardMaterial color="#f8f4ea" roughness={0.7} />
        </mesh>
        <mesh position={[0, 0.5, 0.66]}>
          <planeGeometry args={[4.2, 0.9]} />
          <meshStandardMaterial color="#d9b25f" metalness={0.6} roughness={0.4} />
        </mesh>
      </group>
      <group position={[0, 0.9, -43.6]}>
        <mesh position={[0, 4.6, 0]}>
          <boxGeometry args={[10, 9.2, 0.6]} />
          <meshStandardMaterial {...GOLD} />
        </mesh>
        {[-3.2, 0, 3.2].map((x, i) => (
          <group key={x} position={[x, i === 1 ? 4.8 : 4.2, 0.32]}>
            <mesh>
              <planeGeometry args={[i === 1 ? 2.2 : 1.6, i === 1 ? 4.6 : 3.6]} />
              <meshStandardMaterial color="#3b2412" roughness={0.6} />
            </mesh>
            <mesh position={[0, i === 1 ? 2.3 : 1.8, 0]}>
              <circleGeometry args={[i === 1 ? 1.1 : 0.8, 24, 0, Math.PI]} />
              <meshStandardMaterial color="#3b2412" roughness={0.6} />
            </mesh>
          </group>
        ))}
        {[-4.6, -1.6, 1.6, 4.6].map((x) => (
          <mesh key={x} position={[x, 10, 0]}>
            <coneGeometry args={[0.35, 2.4, 6]} />
            <meshStandardMaterial {...GOLD} />
          </mesh>
        ))}
        <mesh position={[0, 11, 0]}>
          <coneGeometry args={[0.6, 3.6, 6]} />
          <meshStandardMaterial {...GOLD} />
        </mesh>
        <group position={[0, 5.2, 0.6]}>
          <mesh>
            <boxGeometry args={[0.22, 3.2, 0.18]} />
            <meshStandardMaterial {...gilt} />
          </mesh>
          <mesh position={[0, 0.5, 0]}>
            <boxGeometry args={[1.6, 0.2, 0.18]} />
            <meshStandardMaterial {...gilt} />
          </mesh>
        </group>
      </group>
      {[-2.8, 2.8].map((x) => (
        <group key={x} position={[x, 1.2, -39.6]}>
          {Array.from({ length: 30 }, (_, i) => (
            <mesh key={i} position={[Math.sin(i * 2.4) * (0.2 + (i % 5) * 0.08), 0.2 + (i % 7) * 0.12, Math.cos(i * 2.4) * (0.15 + (i % 4) * 0.07)]}>
              <sphereGeometry args={[i % 3 ? 0.09 : 0.12, 8, 8]} />
              <meshStandardMaterial color={i % 5 === 0 ? "#3f6b2a" : i % 4 ? "#ffffff" : "#f6d9e0"} roughness={0.9} />
            </mesh>
          ))}
        </group>
      ))}
      {candles.map(([x, y, z, len], i) => (
        <mesh key={i} position={[x, y - len / 2, z]}>
          <cylinderGeometry args={[0.07, 0.07, len, 10]} />
          <meshStandardMaterial color="#fff8ea" roughness={0.5} />
        </mesh>
      ))}
      <group ref={flames}>
        {candles.map(([x, y, z], i) => (
          <sprite key={i} position={[x, y + 0.12, z]}>
            <spriteMaterial map={glow} color="#ffd690" blending={THREE.AdditiveBlending} depthWrite={false} toneMapped={false} />
          </sprite>
        ))}
      </group>
      <pointLight position={[0, 4, -37]} intensity={80} distance={24} color="#ffcf8a" />
      <pointLight position={[0, 9, -42]} intensity={50} distance={18} color="#ffe2a8" />
    </group>
  );
}

/* Shafts of light falling across the nave */
function GodRays() {
  const mat = useMemo(() => new THREE.MeshBasicMaterial({ color: "#ffe6b0", transparent: true, opacity: 0.022, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }), []);
  return (
    <group>
      {[-10, -20, -30].map((z) => (
        <mesh key={z} position={[-3.5, 5.5, z]} rotation={[0, 0, -0.55]} material={mat}>
          <cylinderGeometry args={[0.3, 1.6, 13, 24, 1, true]} />
        </mesh>
      ))}
    </group>
  );
}

/* Grounds: courtyard, lawn, palms, compound wall, stone cross */
function Palm({ position, lean, height }: { position: [number, number, number]; lean: number; height: number }) {
  const { trunk, leaf } = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(lean * 0.4, height * 0.5, 0),
      new THREE.Vector3(lean, height, 0),
    ]);
    const s = new THREE.Shape();
    s.moveTo(0, 0);
    s.quadraticCurveTo(1.6, 0.8, 4, 0);
    s.quadraticCurveTo(1.6, -0.8, 0, 0);
    return { trunk: new THREE.TubeGeometry(curve, 16, 0.22, 8, false), leaf: new THREE.ShapeGeometry(s, 6) };
  }, [lean, height]);
  return (
    <group position={position}>
      <mesh geometry={trunk}>
        <meshStandardMaterial color="#6b5440" roughness={1} />
      </mesh>
      <group position={[lean, height, 0]}>
        {Array.from({ length: 9 }, (_, i) => (
          <group key={i} rotation={[0, (i / 9) * Math.PI * 2, 0]}>
            <mesh geometry={leaf} rotation={[-0.9, 0, -0.55]}>
              <meshStandardMaterial color={i % 2 ? "#3f6b2a" : "#4f7d31"} roughness={0.9} side={THREE.DoubleSide} />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  );
}

function Grounds({ courtyard }: { courtyard: Surface }) {
  const palms = useMemo(() => {
    const xs = [-26, -20, -15, 15, 21, 27, -32, 33, -13, 13];
    return xs.map((x, i) => ({ position: [x, 0, 6 - (i % 4) * 9] as [number, number, number], lean: (i % 2 ? 1 : -1) * (0.8 + (i % 3) * 0.5), height: 10 + (i % 3) * 3 }));
  }, []);
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 20]}>
        <planeGeometry args={[60, 40]} />
        <meshStandardMaterial {...courtyard} roughness={0.95} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]}>
        <circleGeometry args={[1500, 48]} />
        <meshStandardMaterial color="#4c6a33" roughness={1} />
      </mesh>
      {palms.map((p, i) => <Palm key={i} {...p} />)}
      {[-1, 1].map((side) => (
        <mesh key={side} position={[side * 30, 0.8, 18]}>
          <boxGeometry args={[0.6, 1.6, 40]} />
          <meshStandardMaterial color="#f4efe4" roughness={0.9} />
        </mesh>
      ))}
      <group position={[10, 0, 16]}>
        {[0, 1, 2].map((i) => (
          <mesh key={i} position={[0, 0.3 + i * 0.6, 0]}>
            <boxGeometry args={[3 - i * 0.8, 0.6, 3 - i * 0.8]} />
            <meshStandardMaterial color="#8d8478" roughness={1} />
          </mesh>
        ))}
        <mesh position={[0, 4.4, 0]}>
          <boxGeometry args={[0.5, 5, 0.5]} />
          <meshStandardMaterial color="#8d8478" roughness={1} />
        </mesh>
        <mesh position={[0, 5.4, 0]}>
          <boxGeometry args={[2.2, 0.5, 0.5]} />
          <meshStandardMaterial color="#8d8478" roughness={1} />
        </mesh>
      </group>
    </group>
  );
}

export default function Church({ progress }: { progress: RefObject<number> }) {
  const tex = useMemo(() => ({
    plaster: surface("white_plaster_02", [3, 3]),
    facade: surface("white_plaster_02", [0.14, 0.14]),
    roof: surface("clay_roof_tiles_02", [8, 5]),
    marble: surface("marble_tiles", [4, 16]),
    courtyard: surface("patterned_paving_02", [18, 12]),
    wood: photoTexture("/betrothal/textures/wood.jpg", [1, 1]),
    door: [photoTexture("/betrothal/textures/door.jpg"), photoTexture("/betrothal/textures/door.jpg", undefined, true)] as [THREE.Texture, THREE.Texture],
  }), []);
  return (
    <group>
      <Grounds courtyard={tex.courtyard} />
      <Facade plaster={tex.facade} />
      <Doors progress={progress} door={tex.door} />
      <Shell plaster={tex.plaster} roof={tex.roof} />
      <Interior marble={tex.marble} wood={tex.wood} />
      <Sanctuary />
      <GodRays />
    </group>
  );
}
