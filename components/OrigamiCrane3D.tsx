"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";

function CraneMesh() {
  const groupRef = useRef<THREE.Group>(null);
  const leftWingRef = useRef<THREE.Mesh>(null);
  const rightWingRef = useRef<THREE.Mesh>(null);

  const { viewport } = useThree();
  const isMobile = viewport.width < 5;

  // スマホではボタンの下の余白にぴったり収まるよう Y をさらに下げる（-0.43）
  const posX = isMobile ? viewport.width * 0.25 : viewport.width * 0.36;
  const posY = isMobile ? -viewport.height * 0.43 : -viewport.height * 0.32;
  const craneScale = isMobile ? 0.38 : 0.55;

  const { bodyGeo, neckGeo, headGeo, tailGeo, leftWingGeo, rightWingGeo } =
    useMemo(() => {
      const createTriGeometry = (points: number[][]) => {
        const geo = new THREE.BufferGeometry();
        const vertices = new Float32Array(points.flat());
        geo.setAttribute("position", new THREE.BufferAttribute(vertices, 3));
        geo.computeVertexNormals();
        return geo;
      };

      const body = createTriGeometry([
        [0, 0.35, 0], [0.75, 0, 0], [0, -0.25, 0.32],
        [0, 0.35, 0], [0, -0.25, 0.32], [-0.75, 0, 0],
        [0, 0.35, 0], [0, -0.25, -0.32], [0.75, 0, 0],
        [0, 0.35, 0], [-0.75, 0, 0], [0, -0.25, -0.32],
        [0.75, 0, 0], [0, -0.25, -0.32], [0, -0.25, 0.32],
        [-0.75, 0, 0], [0, -0.25, 0.32], [0, -0.25, -0.32],
      ]);

      const neck = createTriGeometry([
        [0.5, 0.05, 0], [1.05, 0.95, 0], [0.75, 0, 0.08],
        [0.5, 0.05, 0], [0.75, 0, -0.08], [1.05, 0.95, 0],
        [0.75, 0, 0.08], [1.05, 0.95, 0], [0.75, 0, -0.08],
      ]);

      const head = createTriGeometry([
        [1.05, 0.95, 0], [1.42, 0.78, 0], [0.98, 0.82, 0.06],
        [1.05, 0.95, 0], [0.98, 0.82, -0.06], [1.42, 0.78, 0],
        [0.98, 0.82, 0.06], [1.42, 0.78, 0], [0.98, 0.82, -0.06],
      ]);

      const tail = createTriGeometry([
        [-0.5, 0.05, 0], [-0.75, 0, 0.08], [-1.15, 1.05, 0],
        [-0.5, 0.05, 0], [-1.15, 1.05, 0], [-0.75, 0, -0.08],
        [-0.75, 0, 0.08], [-0.75, 0, -0.08], [-1.15, 1.05, 0],
      ]);

      const leftWing = createTriGeometry([
        [0.45, 0.15, 0.12], [-0.45, 0.15, 0.12], [0.1, 0.55, 1.55],
        [-0.45, 0.15, 0.12], [-0.1, 0.55, 1.55], [0.1, 0.55, 1.55],
      ]);

      const rightWing = createTriGeometry([
        [0.45, 0.15, -0.12], [0.1, 0.55, -1.55], [-0.45, 0.15, -0.12],
        [-0.45, 0.15, -0.12], [0.1, 0.55, -1.55], [-0.1, 0.55, -1.55],
      ]);

      return {
        bodyGeo: body,
        neckGeo: neck,
        headGeo: head,
        tailGeo: tail,
        leftWingGeo: leftWing,
        rightWingGeo: rightWing,
      };
    }, []);

  const material = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color("#bae6fd"),
        transparent: true,
        opacity: 0.5,
        roughness: 0.3,
        metalness: 0.1,
        side: THREE.DoubleSide,
      }),
    []
  );

  const lineMaterial = useMemo(
    () =>
      new THREE.LineBasicMaterial({
        color: new THREE.Color("#ffffff"),
        transparent: true,
        opacity: 0.9,
      }),
    []
  );

    // useFrame の上あたりに追加
  const timeRef = useRef(0);

  // useFrame の中身を以下に差し替え
  useFrame((_, delta) => {
    timeRef.current += delta;
    const t = timeRef.current;
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(t * 0.5) * 0.4 - 0.65;
      groupRef.current.rotation.z = Math.cos(t * 0.4) * 0.08 + 0.12;
    }
    const flap = Math.sin(t * 2.0) * 0.22;
    if (leftWingRef.current) leftWingRef.current.rotation.x = flap;
    if (rightWingRef.current) rightWingRef.current.rotation.x = -flap;
  });


  const renderPart = (
    geometry: THREE.BufferGeometry,
    ref?: React.RefObject<THREE.Mesh | null>
  ) => (
    <mesh ref={ref} geometry={geometry} material={material}>
      <lineSegments material={lineMaterial}>
        <edgesGeometry args={[geometry]} />
      </lineSegments>
    </mesh>
  );

  return (
    <Float speed={1.8} rotationIntensity={0.25} floatIntensity={0.35}>
      <group ref={groupRef} position={[posX, posY, 0]} scale={craneScale}>
        {renderPart(bodyGeo)}
        {renderPart(neckGeo)}
        {renderPart(headGeo)}
        {renderPart(tailGeo)}
        {renderPart(leftWingGeo, leftWingRef)}
        {renderPart(rightWingGeo, rightWingRef)}
      </group>
    </Float>
  );
}

export default function OrigamiCrane3D() {
  return (
    <div className="pointer-events-none absolute inset-0 z-[5]">
      <Canvas
        camera={{ position: [0, 0.5, 5.5], fov: 45 }}
        dpr={[1, 2]}
        gl={{ alpha: true, antialias: true }}
      >
        <ambientLight intensity={1.5} />
        <directionalLight position={[5, 8, 5]} intensity={2.0} color="#ffffff" />
        <CraneMesh />
      </Canvas>
    </div>
  );
}
