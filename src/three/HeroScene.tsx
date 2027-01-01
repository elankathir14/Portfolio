import { useEffect, useMemo, useRef, type MutableRefObject } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, Sparkles } from "@react-three/drei";
import * as THREE from "three";

interface HeroSceneProps {
  scrollProgressRef: MutableRefObject<number>;
  reducedMotion: boolean;
  isCompact: boolean;
}

const RING_ORBIT_NODES = [0, (Math.PI * 2) / 3, (Math.PI * 4) / 3];

const OCEAN_VERTEX_SHADER = `
  uniform float uTime;
  varying float vElevation;

  void main() {
    vec3 pos = position;
    float waveA = sin(pos.x * 0.55 + uTime * 0.75) * 0.32;
    float waveB = cos(pos.y * 0.65 - uTime * 0.6) * 0.24;
    float crest = sin((pos.x + pos.y) * 0.35 + uTime * 0.45) * 0.16;
    pos.z += waveA + waveB + crest;
    vElevation = waveA + waveB + crest;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const OCEAN_FRAGMENT_SHADER = `
  varying float vElevation;

  void main() {
    float mixFactor = clamp((vElevation + 0.55) / 1.1, 0.0, 1.0);
    vec3 deep = vec3(0.08, 0.32, 0.78);
    vec3 crest = vec3(0.22, 0.74, 0.97);
    vec3 col = mix(deep, crest, mixFactor);
    gl_FragColor = vec4(col, 0.34);
  }
`;

function OceanTerrainMesh({
  scrollProgressRef,
  reducedMotion,
}: {
  scrollProgressRef: MutableRefObject<number>;
  reducedMotion: boolean;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const materialRef = useRef<THREE.ShaderMaterial | null>(null);

  const shaderArgs = useMemo(
    () => ({
      uniforms: {
        uTime: { value: 0 },
      },
      vertexShader: OCEAN_VERTEX_SHADER,
      fragmentShader: OCEAN_FRAGMENT_SHADER,
      wireframe: true,
      transparent: true,
    }),
    [],
  );

  useEffect(() => {
    const mat = materialRef.current;
    return () => {
      mat?.dispose();
    };
  }, []);

  useFrame(({ clock }) => {
    const mesh = meshRef.current;
    if (!mesh) return;
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value = reducedMotion
        ? 0
        : clock.getElapsedTime();
    }
    const scroll = scrollProgressRef.current;
    mesh.position.y = -2.15 - scroll * 1.1;
    mesh.rotation.z = scroll * 0.12;
  });

  return (
    <mesh
      ref={meshRef}
      position={[0, -2.15, -1.8]}
      rotation={[-Math.PI / 2.25, 0, 0]}
    >
      <planeGeometry args={[20, 12, 28, 18]} />
      <shaderMaterial ref={materialRef} args={[shaderArgs]} />
    </mesh>
  );
}

function NeuralCoreAssembly({
  scrollProgressRef,
  reducedMotion,
  isCompact,
}: HeroSceneProps) {
  const groupRef = useRef<THREE.Group>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const cageRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const group = groupRef.current;
    if (!group) return;

    const scroll = scrollProgressRef.current;
    const targetX = isCompact ? 0 : 1.78 - scroll * 0.65;
    const targetY = isCompact ? 0.85 : 0.18 + scroll * 0.9;
    const targetZ = -scroll * 1.4;

    group.position.x = THREE.MathUtils.damp(group.position.x, targetX, 4, delta);
    group.position.y = THREE.MathUtils.damp(group.position.y, targetY, 4, delta);
    group.position.z = THREE.MathUtils.damp(group.position.z, targetZ, 4, delta);

    if (reducedMotion) return;

    const pointerX = state.pointer.x * 0.32;
    const pointerY = state.pointer.y * 0.24;

    group.rotation.y = THREE.MathUtils.damp(
      group.rotation.y,
      pointerX + scroll * 1.1,
      3.5,
      delta,
    );
    group.rotation.x = THREE.MathUtils.damp(
      group.rotation.x,
      -pointerY + 0.16,
      3.5,
      delta,
    );

    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.24;
      coreRef.current.rotation.x += delta * 0.12;
    }
    if (cageRef.current) {
      cageRef.current.rotation.y -= delta * 0.16;
      cageRef.current.rotation.z += delta * 0.08;
    }
    if (ringARef.current) {
      ringARef.current.rotation.z += delta * 0.28;
    }
    if (ringBRef.current) {
      ringBRef.current.rotation.z -= delta * 0.22;
    }
  });

  const scale = isCompact ? 0.72 : 1;

  return (
    <Float
      speed={reducedMotion ? 0 : 1.4}
      rotationIntensity={reducedMotion ? 0 : 0.12}
      floatIntensity={reducedMotion ? 0 : 0.32}
    >
      <group
        ref={groupRef}
        position={[isCompact ? 0 : 1.78, isCompact ? 0.85 : 0.18, 0]}
        scale={scale}
      >
        <mesh ref={coreRef}>
          <icosahedronGeometry args={[0.92, 1]} />
          <meshStandardMaterial
            color="#0f2b5c"
            emissive="#2563eb"
            emissiveIntensity={1.15}
            roughness={0.22}
            metalness={0.85}
            flatShading
          />
        </mesh>

        <mesh ref={cageRef}>
          <icosahedronGeometry args={[1.28, 1]} />
          <meshStandardMaterial
            color="#38bdf8"
            emissive="#38bdf8"
            emissiveIntensity={0.8}
            wireframe
            transparent
            opacity={0.55}
          />
        </mesh>

        <mesh ref={ringARef} rotation={[Math.PI / 2.6, 0.35, 0]}>
          <torusGeometry args={[1.82, 0.018, 12, 96]} />
          <meshStandardMaterial
            color="#38bdf8"
            emissive="#38bdf8"
            emissiveIntensity={1.2}
          />
          {RING_ORBIT_NODES.map((angle) => (
            <mesh
              key={angle}
              position={[Math.cos(angle) * 1.82, Math.sin(angle) * 1.82, 0]}
            >
              <sphereGeometry args={[0.055, 14, 14]} />
              <meshStandardMaterial
                color="#e0f2fe"
                emissive="#38bdf8"
                emissiveIntensity={1.8}
              />
            </mesh>
          ))}
        </mesh>

        <mesh ref={ringBRef} rotation={[-Math.PI / 3.2, -0.45, 0]}>
          <torusGeometry args={[2.22, 0.012, 12, 96]} />
          <meshStandardMaterial
            color="#f43f5e"
            emissive="#f43f5e"
            emissiveIntensity={0.95}
            transparent
            opacity={0.78}
          />
        </mesh>
      </group>
    </Float>
  );
}

function CameraRig({
  scrollProgressRef,
  reducedMotion,
  isCompact,
}: HeroSceneProps) {
  useFrame((state, delta) => {
    const scroll = scrollProgressRef.current;
    const baseZ = isCompact ? 7.6 : 6.4;
    const targetZ = baseZ - scroll * 1.3;
    const targetX = reducedMotion ? 0 : state.pointer.x * 0.28;
    const targetY =
      (isCompact ? 0.35 : 0.2) +
      (reducedMotion ? 0 : state.pointer.y * 0.18) -
      scroll * 0.35;

    const cam = state.camera;
    cam.position.x = THREE.MathUtils.damp(cam.position.x, targetX, 3.2, delta);
    cam.position.y = THREE.MathUtils.damp(cam.position.y, targetY, 3.2, delta);
    cam.position.z = THREE.MathUtils.damp(cam.position.z, targetZ, 3.2, delta);
    cam.lookAt(isCompact ? 0 : 0.7, 0, 0);
  });

  return null;
}

export function HeroScene({
  scrollProgressRef,
  reducedMotion,
  isCompact,
}: HeroSceneProps) {
  return (
    <>
      <fog attach="fog" args={["#040711", 5.5, 16]} />
      <ambientLight intensity={0.45} color="#a5c4ff" />
      <directionalLight position={[4, 6, 4]} intensity={1.35} color="#dbeafe" />
      <pointLight position={[2.8, 1.5, 2.5]} intensity={2.4} color="#38bdf8" />
      <pointLight position={[-3.2, -1.5, 1.8]} intensity={1.4} color="#f43f5e" />

      <CameraRig
        scrollProgressRef={scrollProgressRef}
        reducedMotion={reducedMotion}
        isCompact={isCompact}
      />

      <NeuralCoreAssembly
        scrollProgressRef={scrollProgressRef}
        reducedMotion={reducedMotion}
        isCompact={isCompact}
      />

      <OceanTerrainMesh
        scrollProgressRef={scrollProgressRef}
        reducedMotion={reducedMotion}
      />

      {!reducedMotion && (
        <Sparkles
          count={isCompact ? 28 : 50}
          scale={[11, 6, 6]}
          size={1.6}
          speed={0.3}
          opacity={0.48}
          color="#7dd3fc"
        />
      )}
    </>
  );
}
