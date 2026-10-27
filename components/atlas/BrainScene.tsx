"use client";

import { Suspense, useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Line, OrbitControls, useGLTF } from "@react-three/drei";
import * as THREE from "three";
import { BRAIN_REGIONS } from "@/data/brain-regions";
import type { NeuralSystem } from "@/lib/types";

export const REGION_MARKERS: Array<{
  id: string;
  slot: string;
  short: string;
  position: [number, number, number];
  scale: [number, number, number];
  color: string;
  label: [number, number, number];
}> = [
  { id: "pfc", slot: "01", short: "PFC", position: [0.42, 0.22, 0.82], scale: [0.42, 0.36, 0.4], color: "#29f1ff", label: [0.62, 0.48, 1.05] },
  { id: "acc", slot: "02", short: "ACC", position: [0.12, 0.38, 0.32], scale: [0.22, 0.16, 0.28], color: "#7dd3fc", label: [0.08, 0.62, 0.48] },
  { id: "hippocampus", slot: "03", short: "HIPPOCAMPE", position: [0.52, -0.12, 0.08], scale: [0.3, 0.14, 0.32], color: "#34d399", label: [0.78, -0.02, 0.28] },
  { id: "amygdala", slot: "04", short: "AMYGDALE", position: [0.54, -0.28, 0.28], scale: [0.14, 0.12, 0.14], color: "#6ee7b7", label: [0.82, -0.38, 0.48] },
  { id: "hypothalamus", slot: "05", short: "HYPOTHAL.", position: [0.06, -0.18, 0.12], scale: [0.14, 0.1, 0.14], color: "#ff7a18", label: [-0.02, -0.42, 0.32] },
  { id: "nacc", slot: "06", short: "N. ACCUMBENS", position: [0.22, -0.04, 0.28], scale: [0.14, 0.12, 0.14], color: "#e879f9", label: [0.38, 0.12, 0.52] },
  { id: "striatum", slot: "07", short: "STRIATUM", position: [0.32, 0.08, 0.16], scale: [0.22, 0.18, 0.2], color: "#c084fc", label: [0.52, 0.28, 0.08] },
  { id: "vta", slot: "08", short: "VTA", position: [0.08, -0.26, -0.12], scale: [0.12, 0.1, 0.12], color: "#818cf8", label: [0.22, -0.48, -0.22] },
  { id: "pituitary", slot: "09", short: "HYPOPHYSE", position: [0.02, -0.48, 0.18], scale: [0.1, 0.08, 0.1], color: "#ffb800", label: [0.12, -0.68, 0.32] },
  { id: "cerebellum", slot: "10", short: "CERVELET", position: [0.22, -0.42, -0.78], scale: [0.46, 0.32, 0.38], color: "#22d3ee", label: [0.42, -0.62, -1.05] },
];

const DEFAULT_CAM: [number, number, number] = [3.35, 0.12, 0.18];
const DEFAULT_TARGET: [number, number, number] = [0.02, -0.08, 0];

function orientBrainPoint(v: THREE.Vector3) {
  v.applyEuler(new THREE.Euler(0, 0, Math.PI / 2));
  v.applyEuler(new THREE.Euler(0, Math.PI / 2, 0));
  v.applyEuler(new THREE.Euler(0, Math.PI, 0));
  return v;
}

type SceneProps = {
  selected: string | null;
  hover: string | null;
  focus: boolean;
  system: string;
  showPaths: boolean;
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

function regionOk(id: string, system: string) {
  if (system === "Tous") return true;
  const region = BRAIN_REGIONS.find((r) => r.id === id);
  return region?.systems.includes(system as NeuralSystem) ?? true;
}

function makeHologramMaterial(time: { value: number }) {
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
      void main() {
        vec4 w = modelMatrix * vec4(position, 1.0);
        vWorld = w.xyz;
        vN = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * w;
      }
    `,
    fragmentShader: `
      uniform vec3 uCam;
      uniform float uTime;
      varying vec3 vWorld;
      varying vec3 vN;
      void main() {
        vec3 n = normalize(vN);
        vec3 view = normalize(uCam - vWorld);
        float fres = pow(1.0 - abs(dot(n, view)), 2.15);
        float scan = 0.55 + 0.45 * sin(vWorld.y * 72.0 + uTime * 1.5);
        vec3 holo = vec3(0.07, 0.68, 0.84);
        vec3 col = holo * (0.14 + fres * 1.12 + scan * 0.08);
        float alpha = 0.10 + fres * 0.50 + scan * 0.05;
        gl_FragColor = vec4(col, clamp(alpha, 0.08, 0.82));
      }
    `,
  });
}

function BrainModel({ time }: { time: { value: number } }) {
  const gltf = useGLTF("/models/human-brain.glb");
  const material = useMemo(() => makeHologramMaterial(time), [time]);
  const root = useMemo(() => {
    const scene = gltf.scene.clone(true);
    scene.traverse((obj) => {
      const mesh = obj as THREE.Mesh;
      if (!mesh.isMesh) return;
      const label = `${mesh.name} ${mesh.parent?.name ?? ""}`.toLowerCase();
      if (/shadow|floor|ground|plane|backdrop|collider/.test(label)) {
        mesh.visible = false;
        return;
      }
      mesh.material = material;
    });
    scene.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(scene);
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());
    const s = 2.15 / Math.max(size.x, size.y, size.z, 0.001);
    scene.scale.setScalar(s);
    scene.position.set(-center.x * s, -center.y * s, -center.z * s);
    return scene;
  }, [gltf.scene, material]);

  useFrame(({ camera }) => {
    material.uniforms.uCam.value.copy(camera.position);
  });

  return <primitive object={root} />;
}

useGLTF.preload("/models/human-brain.glb");

function RegionHotspots({
  selected,
  hover,
  focus,
  system,
  zoomed,
  onSelect,
  onUnzoom,
  onHover,
}: Pick<
  SceneProps,
  "selected" | "hover" | "focus" | "system" | "zoomed" | "onSelect" | "onUnzoom" | "onHover"
>) {
  return (
    <group>
      {REGION_MARKERS.map((region) => {
        const on = selected === region.id;
        const hov = hover === region.id;
        const lit = on || hov;
        const sys = regionOk(region.id, system);
        const dim = (focus && !on) || !sys;
        return (
          <group key={region.id} position={region.position}>
            <mesh
              scale={region.scale}
              onClick={(e) => {
                e.stopPropagation();
                onSelect(region.id);
              }}
              onDoubleClick={(e) => {
                e.stopPropagation();
                if (on) onUnzoom();
              }}
              onPointerOver={(e) => {
                e.stopPropagation();
                onHover(region.id);
              }}
              onPointerOut={() => onHover(null)}
            >
              <sphereGeometry args={[1, 12, 12]} />
              <meshBasicMaterial transparent opacity={0} depthWrite={false} />
            </mesh>

            <mesh scale={lit ? 1.7 : 1} renderOrder={4}>
              <sphereGeometry args={[0.034, 16, 16]} />
              <meshBasicMaterial
                color={on ? "#ff7a18" : region.color}
                transparent
                opacity={dim ? 0.12 : lit ? 1 : 0.62}
                toneMapped={false}
              />
            </mesh>
            <mesh scale={lit ? 2.6 : 2.1} renderOrder={5}>
              <sphereGeometry args={[0.034, 16, 16]} />
              <meshBasicMaterial
                color={on ? "#ff7a18" : "#ffffff"}
                transparent
                opacity={dim ? 0.04 : lit ? 0.28 : 0.12}
                blending={THREE.AdditiveBlending}
                depthTest={false}
                depthWrite={false}
                toneMapped={false}
              />
            </mesh>

          </group>
        );
      })}
    </group>
  );
}

function ConnectionPaths({ selected, showPaths }: { selected: string | null; showPaths: boolean }) {
  const lines = useMemo(() => {
    if (!showPaths || !selected) return [];
    const src = REGION_MARKERS.find((r) => r.id === selected);
    const region = BRAIN_REGIONS.find((r) => r.id === selected);
    if (!src || !region) return [];
    return region.connections
      .map((id) => {
        const dst = REGION_MARKERS.find((r) => r.id === id);
        if (!dst) return null;
        const a = new THREE.Vector3(...src.position);
        const b = new THREE.Vector3(...dst.position);
        const mid = a.clone().lerp(b, 0.5).add(new THREE.Vector3(0, 0.16, 0));
        const pts = new THREE.QuadraticBezierCurve3(a, mid, b).getPoints(18);
        return { id, points: pts.map((p) => p.toArray() as [number, number, number]) };
      })
      .filter(Boolean) as Array<{ id: string; points: [number, number, number][] }>;
  }, [selected, showPaths]);

  if (!lines.length) return null;
  return (
    <group>
      {lines.map((line) => (
        <Line
          key={line.id}
          points={line.points}
          color="#ff7a18"
          transparent
          opacity={0.42}
          dashed
          dashSize={0.06}
          gapSize={0.08}
          lineWidth={1.2}
        />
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
    const marker = REGION_MARKERS.find((r) => r.id === selected);
    if (!marker) return;
    const look = orientBrainPoint(new THREE.Vector3(...marker.position));
    const from = ctrl ? camera.position.clone().sub(ctrl.target) : camera.position.clone();
    if (from.lengthSq() < 0.01) from.set(0.9, 0.28, 0.42);
    from.normalize();
    goalTarget.current.copy(look);
    goalPos.current.copy(look).addScaledVector(from, 2.15);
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
      <ambientLight intensity={0.22} />
      <pointLight position={[3.4, 1.8, 1.4]} intensity={1.05} color="#b8f4ff" />
      <pointLight position={[-2.2, 0.4, -1.4]} intensity={0.55} color="#9bb0ff" />
      <pointLight position={[0.2, -1.8, 0.8]} intensity={0.4} color="#7ee8c8" />
      <spotLight
        position={[1.6, 2.4, 0.4]}
        angle={0.55}
        penumbra={0.6}
        intensity={0.65}
        color="#d7fbff"
        castShadow={false}
      />
    </>
  );
}

function BrainContent(props: SceneProps) {
  const { gl } = useThree();
  const onUnzoom = props.onUnzoom;
  const time = useMemo(() => ({ value: 0 }), []);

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
      <group rotation={[0, Math.PI, 0]}>
        <group rotation={[0, Math.PI / 2, 0]}>
          <group rotation={[0, 0, Math.PI / 2]}>
            <BrainModel time={time} />
            <ConnectionPaths selected={props.selected} showPaths={props.showPaths} />
            <RegionHotspots
              selected={props.selected}
              hover={props.hover}
              focus={props.focus}
              system={props.system}
              zoomed={props.zoomed}
              onSelect={props.onSelect}
              onUnzoom={props.onUnzoom}
              onHover={props.onHover}
            />
          </group>
        </group>
      </group>
    </>
  );
}

export default function BrainScene(props: SceneProps) {
  return (
    <Canvas
      style={{ width: "100%", height: "100%" }}
      gl={{ antialias: true, alpha: false, toneMapping: THREE.NoToneMapping }}
      camera={{ position: DEFAULT_CAM, fov: 32, near: 0.1, far: 40 }}
      dpr={[1, 1.75]}
    >
      <color attach="background" args={["#05060a"]} />
      <SceneLights />
      <OrbitControls
        enableDamping
        dampingFactor={0.08}
        makeDefault
        target={DEFAULT_TARGET}
        minDistance={1.15}
        maxDistance={7.5}
        minPolarAngle={0}
        maxPolarAngle={Math.PI}
        minAzimuthAngle={-Infinity}
        maxAzimuthAngle={Infinity}
      />
      <Suspense fallback={null}>
        <BrainContent {...props} />
      </Suspense>
    </Canvas>
  );
}
