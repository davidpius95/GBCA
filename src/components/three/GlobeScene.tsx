"use client";

import { Suspense, useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Sphere, OrbitControls, Line } from "@react-three/drei";
import * as THREE from "three";

// CEMAC zone coordinates (lat, lng) converted to 3D positions
const cemacCities = [
  { name: "Bangui", lat: 4.3947, lng: 18.5582, isCapital: true },
  { name: "Douala", lat: 4.0511, lng: 9.7679, isCapital: false },
  { name: "Libreville", lat: 0.4162, lng: 9.4673, isCapital: false },
  { name: "Brazzaville", lat: -4.2634, lng: 15.2429, isCapital: false },
  { name: "Yaoundé", lat: 3.848, lng: 11.5021, isCapital: false },
  { name: "N'Djaména", lat: 12.1348, lng: 15.0557, isCapital: false },
  { name: "Malabo", lat: 3.7504, lng: 8.7371, isCapital: false },
];

function latLngToVector3(lat: number, lng: number, radius: number): THREE.Vector3 {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lng + 180) * (Math.PI / 180);
  return new THREE.Vector3(
    -(radius * Math.sin(phi) * Math.cos(theta)),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta)
  );
}

function GlobeMarker({ lat, lng, isCapital }: { lat: number; lng: number; isCapital: boolean }) {
  const position = useMemo(() => latLngToVector3(lat, lng, 2.02), [lat, lng]);
  const ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (ref.current) {
      const scale = 1 + Math.sin(state.clock.elapsedTime * 2) * 0.2;
      ref.current.scale.setScalar(isCapital ? scale * 1.5 : scale);
    }
  });

  return (
    <mesh ref={ref} position={position}>
      <sphereGeometry args={[isCapital ? 0.06 : 0.035, 8, 8]} />
      <meshBasicMaterial
        color={isCapital ? "#C8A54E" : "#52B788"}
        transparent
        opacity={0.9}
      />
    </mesh>
  );
}

function ConnectionArc({ from, to }: { from: { lat: number; lng: number }; to: { lat: number; lng: number } }) {
  const curve = useMemo(() => {
    const start = latLngToVector3(from.lat, from.lng, 2.02);
    const end = latLngToVector3(to.lat, to.lng, 2.02);
    const mid = new THREE.Vector3().addVectors(start, end).multiplyScalar(0.5);
    mid.normalize().multiplyScalar(2.5);
    return new THREE.QuadraticBezierCurve3(start, mid, end);
  }, [from, to]);

  const points = useMemo(
    () => curve.getPoints(50).map((p) => [p.x, p.y, p.z] as [number, number, number]),
    [curve]
  );

  return (
    <Line
      points={points}
      color="#C8A54E"
      transparent
      opacity={0.3}
      lineWidth={1}
    />
  );
}

function Globe() {
  const globeRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (globeRef.current) {
      globeRef.current.rotation.y = state.clock.elapsedTime * 0.05;
    }
  });

  const wireframeMaterial = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        color: "#1B3A5C",
        wireframe: true,
        transparent: true,
        opacity: 0.15,
      }),
    []
  );

  const bangui = cemacCities[0];

  return (
    <group ref={globeRef}>
      {/* Globe sphere */}
      <Sphere args={[2, 48, 48]}>
        <meshBasicMaterial
          color="#0F2640"
          transparent
          opacity={0.6}
        />
      </Sphere>

      {/* Wireframe overlay */}
      <Sphere args={[2.01, 24, 24]} material={wireframeMaterial} />

      {/* Outer glow ring */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[2.1, 2.15, 64]} />
        <meshBasicMaterial color="#C8A54E" transparent opacity={0.15} side={THREE.DoubleSide} />
      </mesh>

      {/* City markers */}
      {cemacCities.map((city) => (
        <GlobeMarker key={city.name} lat={city.lat} lng={city.lng} isCapital={city.isCapital} />
      ))}

      {/* Connection arcs from Bangui to other cities */}
      {cemacCities.slice(1).map((city) => (
        <ConnectionArc key={city.name} from={bangui} to={city} />
      ))}
    </group>
  );
}

export function GlobeScene() {
  return (
    <div className="absolute inset-0 opacity-80">
      <Canvas
        camera={{ position: [0, 0, 5.5], fov: 45 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
        style={{ background: "transparent" }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.5} />
          <Globe />
          <OrbitControls
            enableZoom={false}
            enablePan={false}
            autoRotate
            autoRotateSpeed={0.3}
            minPolarAngle={Math.PI / 3}
            maxPolarAngle={Math.PI / 1.5}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}
