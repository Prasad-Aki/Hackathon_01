"use client";

import { useMemo, useRef } from "react";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import { Line, OrbitControls } from "@react-three/drei";
import { NETWORK_NODES } from "@/data/interactup";
import type { NetworkNode } from "@/types/interactup";

function latLngToVector3(lat: number, lng: number, radius: number): THREE.Vector3 {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lng + 180) * (Math.PI / 180);
  const x = -(radius * Math.sin(phi) * Math.cos(theta));
  const z = radius * Math.sin(phi) * Math.sin(theta);
  const y = radius * Math.cos(phi);
  return new THREE.Vector3(x, y, z);
}

const ATMOSPHERE_VERTEX = `
  varying vec3 vNormal;
  varying vec3 vPositionNormal;
  void main() {
    vNormal = normalize(normalMatrix * normal);
    vPositionNormal = normalize((modelViewMatrix * vec4(position, 1.0)).xyz);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const ATMOSPHERE_FRAGMENT = `
  uniform vec3 uColorPrimary;
  uniform vec3 uColorSecondary;
  varying vec3 vNormal;
  varying vec3 vPositionNormal;
  void main() {
    float intensity = pow(0.68 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 2.6);
    vec3 color = mix(uColorPrimary, uColorSecondary, clamp(vNormal.y * 0.5 + 0.5, 0.0, 1.0));
    gl_FragColor = vec4(color, intensity * 0.72);
  }
`;

interface GlobeCoreProps {
  selectedNodeId: string;
  onSelectNode: (id: string) => void;
  isDark: boolean;
}

function GlobeCore({ selectedNodeId, onSelectNode, isDark }: GlobeCoreProps) {
  const groupRef = useRef<THREE.Group>(null);
  const radius = 1.85;

  const latticePositions = useMemo(() => {
    const count = 850;
    const positions = new Float32Array(count * 3);
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;
      positions[i * 3] = Math.cos(theta) * r * (radius + 0.01);
      positions[i * 3 + 1] = y * (radius + 0.01);
      positions[i * 3 + 2] = Math.sin(theta) * r * (radius + 0.01);
    }
    return positions;
  }, [radius]);

  const particlePositions = useMemo(() => {
    const count = 180;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 2.65 + ((i * 37) % 100) / 85;
      const theta = (i * 137.5 * Math.PI) / 180;
      const phi = Math.acos(1 - (2 * ((i + 0.5) / count)));
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.cos(phi);
      positions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    }
    return positions;
  }, []);

  const nodeVectors = useMemo(() => {
    return NETWORK_NODES.map((node) => ({
      node,
      pos: latLngToVector3(node.lat, node.lng, radius + 0.045),
    }));
  }, [radius]);

  const arcs = useMemo(() => {
    const delhi = nodeVectors.find((n) => n.node.id === "delhi-immersion");
    if (!delhi) return [];

    return nodeVectors
      .filter((n) => n.node.id !== "delhi-immersion")
      .map((target) => {
        const mid = delhi.pos
          .clone()
          .add(target.pos)
          .multiplyScalar(0.5)
          .normalize()
          .multiplyScalar(radius + 0.55);
        const curve = new THREE.QuadraticBezierCurve3(
          delhi.pos,
          mid,
          target.pos
        );
        return {
          id: target.node.id,
          points: curve.getPoints(36),
          kind: target.node.kind,
        };
      });
  }, [nodeVectors, radius]);

  const shaderUniforms = useMemo(
    () => ({
      uColorPrimary: { value: new THREE.Color("#8b5cf6") },
      uColorSecondary: { value: new THREE.Color("#f59e0b") },
    }),
    []
  );

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.085;
    }
  });

  const baseColor = isDark ? "#0d1323" : "#181f36";
  const wireColor = isDark ? "#6d28d9" : "#7c3aed";
  const dotColor = isDark ? "#a78bfa" : "#c4b5fd";

  return (
    <>
      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[particlePositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.025}
          color={isDark ? "#94a3b8" : "#6d28d9"}
          transparent
          opacity={0.55}
          sizeAttenuation
        />
      </points>

      <group ref={groupRef} rotation={[0.25, -2.95, 0]}>
        <mesh>
          <sphereGeometry args={[radius - 0.01, 32, 32]} />
          <meshStandardMaterial
            color={baseColor}
            roughness={0.75}
            metalness={0.2}
          />
        </mesh>

        <mesh>
          <sphereGeometry args={[radius + 0.004, 24, 24]} />
          <meshBasicMaterial
            color={wireColor}
            wireframe
            transparent
            opacity={0.14}
          />
        </mesh>

        <points>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              args={[latticePositions, 3]}
            />
          </bufferGeometry>
          <pointsMaterial
            size={0.026}
            color={dotColor}
            transparent
            opacity={0.75}
            sizeAttenuation
          />
        </points>

        <mesh scale={1.12}>
          <sphereGeometry args={[radius, 32, 32]} />
          <shaderMaterial
            vertexShader={ATMOSPHERE_VERTEX}
            fragmentShader={ATMOSPHERE_FRAGMENT}
            uniforms={shaderUniforms}
            transparent
            depthWrite={false}
            side={THREE.BackSide}
            blending={THREE.AdditiveBlending}
          />
        </mesh>

        {arcs.map((arc) => {
          const isSelected = arc.id === selectedNodeId;
          return (
            <Line
              key={arc.id}
              points={arc.points}
              color={
                arc.kind === "global-summit"
                  ? "#f59e0b"
                  : isSelected
                    ? "#f8fafc"
                    : "#8b5cf6"
              }
              lineWidth={isSelected ? 2.2 : 1.25}
              transparent
              opacity={isSelected ? 0.95 : 0.55}
            />
          );
        })}

        {nodeVectors.map(({ node, pos }) => (
          <NetworkMarker
            key={node.id}
            node={node}
            position={pos}
            isSelected={node.id === selectedNodeId}
            onSelect={onSelectNode}
          />
        ))}
      </group>
    </>
  );
}

interface NetworkMarkerProps {
  node: NetworkNode;
  position: THREE.Vector3;
  isSelected: boolean;
  onSelect: (id: string) => void;
}

function NetworkMarker({
  node,
  position,
  isSelected,
  onSelect,
}: NetworkMarkerProps) {
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (ringRef.current) {
      const s = isSelected
        ? 1.25 + Math.sin(clock.getElapsedTime() * 3) * 0.2
        : 1;
      ringRef.current.scale.setScalar(s);
    }
  });

  const markerColor =
    node.kind === "verified-hub"
      ? "#f59e0b"
      : node.kind === "global-summit"
        ? "#10b981"
        : "#a78bfa";

  return (
    <group position={position}>
      <mesh
        onClick={(e) => {
          e.stopPropagation();
          onSelect(node.id);
        }}
      >
        <sphereGeometry args={[isSelected ? 0.068 : 0.048, 16, 16]} />
        <meshBasicMaterial color={markerColor} />
      </mesh>

      <mesh
        ref={ringRef}
        onClick={(e) => {
          e.stopPropagation();
          onSelect(node.id);
        }}
      >
        <sphereGeometry args={[isSelected ? 0.12 : 0.095, 16, 16]} />
        <meshBasicMaterial
          color={markerColor}
          transparent
          opacity={isSelected ? 0.42 : 0.16}
        />
      </mesh>
    </group>
  );
}

interface NexusGlobeCanvasProps {
  selectedNodeId: string;
  onSelectNode: (id: string) => void;
  isDark: boolean;
}

export default function NexusGlobeCanvas({
  selectedNodeId,
  onSelectNode,
  isDark,
}: NexusGlobeCanvasProps) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0.15, 4.75], fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
    >
      <ambientLight intensity={0.85} />
      <directionalLight position={[4, 4, 4]} intensity={1.4} color="#ffffff" />
      <pointLight position={[-4, -2, -4]} intensity={0.8} color="#8b5cf6" />

      <GlobeCore
        selectedNodeId={selectedNodeId}
        onSelectNode={onSelectNode}
        isDark={isDark}
      />

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        rotateSpeed={0.55}
        minPolarAngle={Math.PI * 0.25}
        maxPolarAngle={Math.PI * 0.78}
      />
    </Canvas>
  );
}
