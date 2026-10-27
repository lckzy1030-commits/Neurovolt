"use client";

import { Suspense, useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls, useGLTF } from "@react-three/drei";
import * as THREE from "three";
import { BODY_MARKERS } from "@/components/atlas/body-markers";
import { getBodyZone } from "@/data/body-zones";
import type { NeuralSystem } from "@/lib/types";

const DEFAULT_CAM: [number, number, number] = [0.12, 0.18, 4.35];
const DEFAULT_TARGET: [number, number, number] = [0, 0.05, 0];

type SceneProps = {
  selected: string | null;
  hover: string | null;
  focus: boolean;
  system: string;
  zoomNonce: number;
  zoomed: boolean;
  onSelect: (id: string) => void;
  onUnzoom: () => void;
  onHover: (id: string | null) => void;
};

type OrbitHandle = {
  target: THREE.Vector3;
  update: () => void;
  enabled?: boolean;
};

function zoneOk(id: string, system: string) {
  if (system === "Tous") return true;
  const zone = getBodyZone(id);
  return zone?.systems.includes(system as NeuralSystem) ?? true;
}

function isHighlighted(id: string, selected: string | null, hover: string | null) {
  const focusId = hover ?? selected;
  if (!focusId) return false;
  if (focusId === id) return true;
  const z = getBodyZone(focusId);
  const self = getBodyZone(id);
  if (z?.kind === "system" && self?.parent === z.id) return true;
  if (self?.kind === "system" && z?.parent === self.id) return true;
  return false;
}

function makeBodyHologram(time: { value: number }) {
  return new THREE.ShaderMaterial({
    uniforms: {
      uCam: { value: new THREE.Vector3() },
      uTime: time,
    },
    transparent: true,
    depthWrite: false,
    side: THREE.FrontSide,
    toneMapped: false,
    vertexShader: `
      varying vec3 vWorld;
      varying vec3 vN;
      varying vec3 vObj;
      void main() {
        vec4 w = modelMatrix * vec4(position, 1.0);
        vWorld = w.xyz;
        vObj = position;
        vN = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * w;
      }
    `,
    fragmentShader: `
      uniform vec3 uCam;
      uniform float uTime;
      varying vec3 vWorld;
      varying vec3 vN;
      varying vec3 vObj;
      void main() {
        vec3 n = normalize(vN);
        vec3 view = normalize(uCam - vWorld);
        float fres = pow(1.0 - abs(dot(n, view)), 2.05);
        float scan = 0.55 + 0.45 * sin(vWorld.y * 86.0 + uTime * 1.6);
        float height = smoothstep(-1.15, 1.15, vWorld.y);
        vec3 holo = mix(vec3(0.04, 0.42, 0.58), vec3(0.18, 0.92, 1.0), height);
        float rim = fres * (0.85 + 0.15 * scan);
        vec3 col = holo * (0.12 + rim);
        float alpha = 0.08 + fres * 0.48 + scan * 0.06;
        gl_FragColor = vec4(col, clamp(alpha, 0.06, 0.72));
      }
    `,
  });
}

function BodyModel({ time }: { time: { value: number } }) {
  const gltf = useGLTF("/models/human-body.glb");
  const material = useMemo(() => makeBodyHologram(time), [time]);
  const root = useMemo(() => {
    const scene = gltf.scene.clone(true);
    scene.traverse((obj) => {
      const mesh = obj as THREE.Mesh;
      if (!mesh.isMesh) return;
      mesh.material = material;
      mesh.renderOrder = 1;
    });
    scene.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(scene);
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());
    const s = 2.35 / Math.max(size.x, size.y, size.z, 0.001);
    scene.scale.setScalar(s);
    scene.position.set(-center.x * s, -center.y * s, -center.z * s);
    return scene;
  }, [gltf.scene, material]);

  useFrame(({ camera }) => {
    material.uniforms.uCam.value.copy(camera.position);
  });

  return <primitive object={root} />;
}

useGLTF.preload("/models/human-body.glb");

function organMaterial(color: string, opacity: number, lit: boolean) {
  return (
    <meshStandardMaterial
      color={color}
      emissive={color}
      emissiveIntensity={lit ? 1.15 : 0.28}
      roughness={0.42}
      metalness={0.08}
      transparent
      opacity={opacity}
      depthWrite={false}
      toneMapped={false}
    />
  );
}

function HeartMesh({ lit, dim }: { lit: boolean; dim: boolean }) {
  const geo = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(0, -0.42);
    shape.bezierCurveTo(-0.55, -0.05, -0.52, 0.42, 0, 0.22);
    shape.bezierCurveTo(0.52, 0.42, 0.55, -0.05, 0, -0.42);
    return new THREE.ExtrudeGeometry(shape, {
      depth: 0.34,
      bevelEnabled: true,
      bevelThickness: 0.08,
      bevelSize: 0.06,
      bevelSegments: 3,
    });
  }, []);
  useMemo(() => {
    geo.center();
    geo.rotateX(Math.PI);
    geo.rotateY(Math.PI / 2);
  }, [geo]);
  return (
    <mesh geometry={geo} scale={0.11} position={[-0.055, 0.46, 0.05]} rotation={[0.15, 0.35, 0.2]}>
      {organMaterial("#ff4d6d", dim ? 0.08 : lit ? 0.92 : 0.55, lit)}
    </mesh>
  );
}

function LiverMesh({ lit, dim }: { lit: boolean; dim: boolean }) {
  return (
    <group position={[0.1, 0.34, 0.04]}>
      <mesh scale={[0.08, 0.0375, 0.05]} rotation={[0.1, -0.35, 0.2]}>
        <sphereGeometry args={[1, 24, 18]} />
        {organMaterial("#d97706", dim ? 0.08 : lit ? 0.88 : 0.5, lit)}
      </mesh>
      <mesh position={[-0.035, 0.005, 0.005]} scale={[0.045, 0.0275, 0.035]} rotation={[0.05, 0.2, -0.15]}>
        <sphereGeometry args={[1, 20, 16]} />
        {organMaterial("#b45309", dim ? 0.08 : lit ? 0.82 : 0.45, lit)}
      </mesh>
    </group>
  );
}

function StomachMesh({ lit, dim }: { lit: boolean; dim: boolean }) {
  const geo = useMemo(() => {
    const pts = [
      new THREE.Vector2(0.012, 0.09),
      new THREE.Vector2(0.045, 0.07),
      new THREE.Vector2(0.062, 0.02),
      new THREE.Vector2(0.05, -0.04),
      new THREE.Vector2(0.028, -0.08),
      new THREE.Vector2(0.012, -0.1),
    ];
    return new THREE.LatheGeometry(pts, 28);
  }, []);
  return (
    <mesh geometry={geo} position={[-0.035, 0.355, 0.065]} rotation={[0.4, 0.6, -0.35]} scale={1.15}>
      {organMaterial("#fb7185", dim ? 0.08 : lit ? 0.9 : 0.5, lit)}
    </mesh>
  );
}

function IntestinesMesh({ lit, dim }: { lit: boolean; dim: boolean }) {
  const geo = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i < 64; i++) {
      const t = i / 63;
      const ang = t * Math.PI * 9.2;
      const r = 0.085 + 0.028 * Math.sin(t * 12.0);
      pts.push(
        new THREE.Vector3(
          Math.cos(ang) * r * 1.05,
          0.24 - t * 0.26 + 0.018 * Math.sin(ang * 1.4),
          0.03 + Math.sin(ang) * r * 0.72,
        ),
      );
    }
    const curve = new THREE.CatmullRomCurve3(pts);
    return new THREE.TubeGeometry(curve, 160, 0.018, 8, false);
  }, []);
  return (
    <mesh geometry={geo}>
      {organMaterial("#ea580c", dim ? 0.08 : lit ? 0.9 : 0.48, lit)}
    </mesh>
  );
}

function Kidney({ side, lit, dim }: { side: number; lit: boolean; dim: boolean }) {
  const geo = useMemo(() => {
    const pts = [
      new THREE.Vector2(0.008, -0.055),
      new THREE.Vector2(0.032, -0.04),
      new THREE.Vector2(0.038, 0),
      new THREE.Vector2(0.03, 0.04),
      new THREE.Vector2(0.01, 0.055),
    ];
    return new THREE.LatheGeometry(pts, 22);
  }, []);
  return (
    <mesh
      geometry={geo}
      position={[side * 0.1, 0.26, -0.05]}
      rotation={[0.15, 0, side * 0.35]}
    >
      {organMaterial("#38bdf8", dim ? 0.08 : lit ? 0.88 : 0.48, lit)}
    </mesh>
  );
}

function BrainMesh({ lit, dim }: { lit: boolean; dim: boolean }) {
  return (
    <group position={[0, 0.97, 0.02]}>
      <mesh scale={[0.055, 0.0475, 0.065]}>
        <sphereGeometry args={[1, 28, 22]} />
        {organMaterial("#22d3ee", dim ? 0.08 : lit ? 0.85 : 0.42, lit)}
      </mesh>
      <mesh position={[0, -0.03, -0.03]} scale={[0.035, 0.02, 0.025]}>
        <sphereGeometry args={[1, 16, 12]} />
        {organMaterial("#67e8f9", dim ? 0.06 : lit ? 0.7 : 0.32, lit)}
      </mesh>
    </group>
  );
}

function SpineMesh({ lit, dim }: { lit: boolean; dim: boolean }) {
  return (
    <mesh position={[0, 0.42, -0.07]}>
      <cylinderGeometry args={[0.012, 0.016, 0.95, 10]} />
      {organMaterial("#67e8f9", dim ? 0.05 : lit ? 0.7 : 0.22, lit)}
    </mesh>
  );
}

function LungsMesh({ lit }: { lit: boolean }) {
  return (
    <group>
      <mesh position={[-0.09, 0.5, 0.02]} scale={[0.09, 0.14, 0.07]} rotation={[0.05, 0.15, -0.08]}>
        <sphereGeometry args={[1, 20, 16]} />
        {organMaterial("#7dd3fc", lit ? 0.22 : 0.12, false)}
      </mesh>
      <mesh position={[0.09, 0.5, 0.02]} scale={[0.09, 0.14, 0.07]} rotation={[0.05, -0.15, 0.08]}>
        <sphereGeometry args={[1, 20, 16]} />
        {organMaterial("#7dd3fc", lit ? 0.22 : 0.12, false)}
      </mesh>
    </group>
  );
}

function AdiposeMesh({ lit, dim }: { lit: boolean; dim: boolean }) {
  return (
    <mesh position={[0, 0.05, 0.04]} scale={[0.18, 0.11, 0.1]}>
      <sphereGeometry args={[1, 24, 16]} />
      {organMaterial("#facc15", dim ? 0.04 : lit ? 0.38 : 0.14, lit)}
    </mesh>
  );
}

function Gland({
  position,
  scale,
  color,
  lit,
  dim,
}: {
  position: [number, number, number];
  scale: [number, number, number];
  color: string;
  lit: boolean;
  dim: boolean;
}) {
  return (
    <mesh position={position} scale={scale}>
      <sphereGeometry args={[1, 14, 12]} />
      {organMaterial(color, dim ? 0.08 : lit ? 0.95 : 0.5, lit)}
    </mesh>
  );
}

function HitSphere({
  id,
  position,
  scale,
  onSelect,
  onHover,
}: {
  id: string;
  position: [number, number, number];
  scale: number;
  onSelect: (id: string) => void;
  onHover: (id: string | null) => void;
}) {
  return (
    <mesh
      position={position}
      scale={scale}
      onClick={(e) => {
        e.stopPropagation();
        onSelect(id);
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        onHover(id);
      }}
      onPointerOut={() => onHover(null)}
    >
      <sphereGeometry args={[1, 12, 12]} />
      <meshBasicMaterial transparent opacity={0} depthWrite={false} />
    </mesh>
  );
}

function PinGlow({ id, selected, hover, focus, system }: { id: string; selected: string | null; hover: string | null; focus: boolean; system: string }) {
  const marker = BODY_MARKERS.find((m) => m.id === id)!;
  const on = selected === id;
  const lit = isHighlighted(id, selected, hover);
  const sys = zoneOk(id, system);
  const dim = (focus && !on) || !sys;
  return (
    <group position={marker.position}>
      <mesh scale={lit ? 1.7 : 1} renderOrder={6}>
        <sphereGeometry args={[0.018, 14, 14]} />
        <meshBasicMaterial
          color={on ? "#ff7a18" : marker.color}
          transparent
          opacity={dim ? 0.1 : lit ? 1 : 0.7}
          toneMapped={false}
        />
      </mesh>
      <mesh scale={lit ? 2.8 : 2.1} renderOrder={7}>
        <sphereGeometry args={[0.018, 14, 14]} />
        <meshBasicMaterial
          color={on ? "#ff7a18" : "#ffffff"}
          transparent
          opacity={dim ? 0.03 : lit ? 0.28 : 0.1}
          blending={THREE.AdditiveBlending}
          depthTest={false}
          depthWrite={false}
          toneMapped={false}
        />
      </mesh>
    </group>
  );
}

function Anatomy({
  selected,
  hover,
  focus,
  system,
  onSelect,
  onHover,
}: Pick<SceneProps, "selected" | "hover" | "focus" | "system" | "onSelect" | "onHover">) {
  const lit = (id: string) => isHighlighted(id, selected, hover);
  const dimOf = (id: string) => {
    const on = selected === id || lit(id);
    return (focus && selected !== id && !lit(id)) || !zoneOk(id, system) || (Boolean(selected) && !on && focus);
  };

  const circ = lit("circulatory") || lit("heart");
  const dig = lit("digestive") || lit("stomach") || lit("intestines") || lit("liver");
  const nerv = lit("nervous");
  const endo = lit("endocrine");

  return (
    <group>
      <LungsMesh lit={circ} />
      <SpineMesh lit={nerv} dim={Boolean(focus && !nerv)} />
      <BrainMesh lit={nerv} dim={dimOf("nervous")} />
      <HeartMesh lit={lit("heart") || circ} dim={dimOf("heart")} />
      <LiverMesh lit={lit("liver") || dig} dim={dimOf("liver")} />
      <StomachMesh lit={lit("stomach") || dig} dim={dimOf("stomach")} />
      <IntestinesMesh lit={lit("intestines") || dig} dim={dimOf("intestines")} />
      <Kidney side={-1} lit={lit("kidneys")} dim={dimOf("kidneys")} />
      <Kidney side={1} lit={lit("kidneys")} dim={dimOf("kidneys")} />
      <AdiposeMesh lit={lit("adipose")} dim={dimOf("adipose")} />
      <Gland position={[0, 0.78, 0.05]} scale={[0.028, 0.018, 0.02]} color="#fbbf24" lit={endo} dim={dimOf("endocrine")} />
      <Gland position={[-0.1, 0.22, -0.05]} scale={[0.016, 0.012, 0.012]} color="#fbbf24" lit={endo} dim={dimOf("endocrine")} />
      <Gland position={[0.1, 0.22, -0.05]} scale={[0.016, 0.012, 0.012]} color="#fbbf24" lit={endo} dim={dimOf("endocrine")} />
      <Gland position={[0, 0.92, 0.06]} scale={[0.012, 0.01, 0.012]} color="#fbbf24" lit={endo} dim={dimOf("endocrine")} />

      {BODY_MARKERS.map((m) => (
        <HitSphere
          key={m.id}
          id={m.id}
          position={m.position}
          scale={m.id === "intestines" || m.id === "adipose" || m.id === "digestive" ? 0.16 : 0.1}
          onSelect={onSelect}
          onHover={onHover}
        />
      ))}
      {BODY_MARKERS.map((m) => (
        <PinGlow key={`glow-${m.id}`} id={m.id} selected={selected} hover={hover} focus={focus} system={system} />
      ))}
    </group>
  );
}

function ZoomRig({
  selected,
  zoomNonce,
  zoomed,
}: {
  selected: string | null;
  zoomNonce: number;
  zoomed: boolean;
}) {
  const { camera, controls } = useThree();
  const animating = useRef(false);
  const goalPos = useRef(new THREE.Vector3(...DEFAULT_CAM));
  const goalTarget = useRef(new THREE.Vector3(...DEFAULT_TARGET));

  useEffect(() => {
    if (zoomNonce === 0) return;
    const ctrl = controls as OrbitHandle | null;
    if (!zoomed) {
      goalTarget.current.set(...DEFAULT_TARGET);
      goalPos.current.set(...DEFAULT_CAM);
      animating.current = true;
      if (ctrl) ctrl.enabled = false;
      return;
    }
    const marker = BODY_MARKERS.find((r) => r.id === selected);
    if (!marker) return;
    const look = new THREE.Vector3(...marker.position);
    const from = ctrl ? camera.position.clone().sub(ctrl.target) : camera.position.clone();
    if (from.lengthSq() < 0.01) from.set(0.2, 0.15, 1);
    from.normalize();
    goalTarget.current.copy(look);
    goalPos.current.copy(look).addScaledVector(from, 1.65);
    animating.current = true;
    if (ctrl) ctrl.enabled = false;
  }, [selected, zoomNonce, zoomed, camera, controls]);

  useFrame(() => {
    if (!animating.current) return;
    const ctrl = controls as OrbitHandle | null;
    if (!ctrl) return;
    camera.position.lerp(goalPos.current, 0.09);
    ctrl.target.lerp(goalTarget.current, 0.09);
    ctrl.update();
    if (camera.position.distanceTo(goalPos.current) < 0.04) {
      animating.current = false;
      ctrl.enabled = true;
    }
  });

  return null;
}

function SceneLights() {
  return (
    <>
      <ambientLight intensity={0.28} />
      <pointLight position={[2.4, 1.8, 2.2]} intensity={1.15} color="#b8f4ff" />
      <pointLight position={[-2.2, 0.6, -1.4]} intensity={0.55} color="#9bb0ff" />
      <pointLight position={[0.2, -1.6, 1.2]} intensity={0.45} color="#7ee8c8" />
      <spotLight position={[1.2, 2.8, 1.6]} angle={0.5} penumbra={0.7} intensity={0.7} color="#d7fbff" />
    </>
  );
}

function FloorGlow() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.18, 0]} renderOrder={0}>
      <circleGeometry args={[0.72, 48]} />
      <meshBasicMaterial
        color="#29f1ff"
        transparent
        opacity={0.08}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
        toneMapped={false}
      />
    </mesh>
  );
}

function BodyContent(props: SceneProps) {
  const { gl } = useThree();
  const time = useMemo(() => ({ value: 0 }), []);
  const onUnzoom = props.onUnzoom;

  useFrame((_, dt) => {
    time.value += dt;
  });

  useEffect(() => {
    const el = gl.domElement;
    const onDbl = () => onUnzoom();
    el.addEventListener("dblclick", onDbl);
    return () => el.removeEventListener("dblclick", onDbl);
  }, [gl, onUnzoom]);

  return (
    <>
      <ZoomRig selected={props.selected} zoomNonce={props.zoomNonce} zoomed={props.zoomed} />
      <FloorGlow />
      <BodyModel time={time} />
      <Anatomy
        selected={props.selected}
        hover={props.hover}
        focus={props.focus}
        system={props.system}
        onSelect={props.onSelect}
        onHover={props.onHover}
      />
    </>
  );
}

export default function BodyScene(props: SceneProps) {
  return (
    <Canvas
      style={{ width: "100%", height: "100%" }}
      gl={{ antialias: true, alpha: false, toneMapping: THREE.NoToneMapping }}
      camera={{ position: DEFAULT_CAM, fov: 32, near: 0.08, far: 40 }}
      dpr={[1, 1.75]}
    >
      <color attach="background" args={["#05060a"]} />
      <SceneLights />
      <OrbitControls
        enableDamping
        dampingFactor={0.08}
        makeDefault
        target={DEFAULT_TARGET}
        minDistance={1.35}
        maxDistance={6.8}
        minPolarAngle={0.28}
        maxPolarAngle={Math.PI - 0.35}
      />
      <Suspense fallback={null}>
        <BodyContent {...props} />
      </Suspense>
    </Canvas>
  );
}


