
"use client";

import { useState } from "react";
import { Canvas } from "@react-three/fiber";
import {
  OrbitControls,
  Environment,
  ContactShadows,
} from "@react-three/drei";

function LivingRoom() {
  return (
    <group>
      {/* Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <planeGeometry args={[10, 10]} />
        <meshStandardMaterial color="#b9a78d" />
      </mesh>

      {/* Back wall */}
      <mesh position={[0, 2, -4]}>
        <boxGeometry args={[10, 4, 0.15]} />
        <meshStandardMaterial color="#eee7dc" />
      </mesh>

      {/* Left wall */}
      <mesh position={[-5, 2, 0]} rotation={[0, Math.PI / 2, 0]}>
        <boxGeometry args={[8, 4, 0.15]} />
        <meshStandardMaterial color="#d9cdbb" />
      </mesh>

      {/* Right wall */}
      <mesh position={[5, 2, 0]} rotation={[0, Math.PI / 2, 0]}>
        <boxGeometry args={[8, 4, 0.15]} />
        <meshStandardMaterial color="#eee7dc" />
      </mesh>

      {/* Sofa */}
      <mesh position={[0, 0.55, -2]}>
        <boxGeometry args={[3, 0.7, 1]} />
        <meshStandardMaterial color="#a28b70" />
      </mesh>

      <mesh position={[0, 1.1, -2.4]}>
        <boxGeometry args={[3, 0.8, 0.3]} />
        <meshStandardMaterial color="#8c765e" />
      </mesh>

      {/* Coffee table */}
      <mesh position={[0, 0.3, 0]}>
        <boxGeometry args={[2, 0.12, 1]} />
        <meshStandardMaterial color="#73553a" />
      </mesh>

      {/* Table legs */}
      {[-0.8, 0.8].map((x) =>
        [-0.3, 0.3].map((z) => (
          <mesh key={`${x}-${z}`} position={[x, 0.12, z]}>
            <boxGeometry args={[0.08, 0.35, 0.08]} />
            <meshStandardMaterial color="#73553a" />
          </mesh>
        ))
      )}

      {/* Window */}
      <mesh position={[0, 2, -3.88]}>
        <boxGeometry args={[2.5, 2, 0.04]} />
        <meshStandardMaterial
          color="#9db7b5"
          metalness={0.3}
          roughness={0.2}
        />
      </mesh>

      {/* Plant */}
      <mesh position={[-3.5, 0.5, -2]}>
        <cylinderGeometry args={[0.35, 0.4, 1, 16]} />
        <meshStandardMaterial color="#8b6749" />
      </mesh>

      <mesh position={[-3.5, 1.6, -2]}>
        <sphereGeometry args={[0.8, 20, 20]} />
        <meshStandardMaterial color="#627b5c" />
      </mesh>
    </group>
  );
}

function Bedroom() {
  return (
    <group>
      {/* Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <planeGeometry args={[10, 10]} />
        <meshStandardMaterial color="#b9a78d" />
      </mesh>

      {/* Walls */}
      <mesh position={[0, 2, -4]}>
        <boxGeometry args={[10, 4, 0.15]} />
        <meshStandardMaterial color="#eee7dc" />
      </mesh>

      <mesh position={[-5, 2, 0]} rotation={[0, Math.PI / 2, 0]}>
        <boxGeometry args={[8, 4, 0.15]} />
        <meshStandardMaterial color="#d9cdbb" />
      </mesh>

      <mesh position={[5, 2, 0]} rotation={[0, Math.PI / 2, 0]}>
        <boxGeometry args={[8, 4, 0.15]} />
        <meshStandardMaterial color="#eee7dc" />
      </mesh>

      {/* Bed frame */}
      <mesh position={[0, 0.35, -1]}>
        <boxGeometry args={[3, 0.5, 4]} />
        <meshStandardMaterial color="#765d46" />
      </mesh>

      {/* Mattress */}
      <mesh position={[0, 0.72, -1]}>
        <boxGeometry args={[2.9, 0.3, 3.8]} />
        <meshStandardMaterial color="#f4efe5" />
      </mesh>

      {/* Headboard */}
      <mesh position={[0, 1.3, -2.85]}>
        <boxGeometry args={[3.1, 1.5, 0.2]} />
        <meshStandardMaterial color="#94785d" />
      </mesh>

      {/* Pillows */}
      {[-0.8, 0.8].map((x) => (
        <mesh key={x} position={[x, 0.95, -2.1]}>
          <boxGeometry args={[0.9, 0.2, 0.6]} />
          <meshStandardMaterial color="#d7c6ad" />
        </mesh>
      ))}

      {/* Side tables */}
      {[-2.1, 2.1].map((x) => (
        <mesh key={x} position={[x, 0.45, -2]}>
          <boxGeometry args={[0.8, 0.8, 0.8]} />
          <meshStandardMaterial color="#73553a" />
        </mesh>
      ))}

      {/* Window */}
      <mesh position={[0, 2, -3.88]}>
        <boxGeometry args={[2.5, 2, 0.04]} />
        <meshStandardMaterial color="#9db7b5" />
      </mesh>

      {/* Rug */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0.03, 1.5]}
      >
        <planeGeometry args={[4, 2]} />
        <meshStandardMaterial color="#d5c4a9" />
      </mesh>
    </group>
  );
}

export default function RoomTour() {
  const [selectedRoom, setSelectedRoom] = useState("living");

  return (
    <section className="bg-[#292a24] px-6 py-20 text-white md:px-20 lg:px-28">

      <div className="mx-auto max-w-6xl">

        <p className="text-xs tracking-[0.3em] text-[#c6a574]">
          DISCOVER EVERY DETAIL
        </p>

        <h2 className="mt-5 font-serif text-4xl md:text-5xl">
          Step inside your home.
        </h2>

        <p className="mt-5 max-w-xl text-sm leading-7 text-[#bdb9ae]">
          Explore our thoughtfully designed interiors with an
          interactive 360-degree experience.
        </p>

        {/* Room selection */}
        <div className="mt-9 flex flex-wrap gap-4">

          <button
            onClick={() => setSelectedRoom("living")}
            className={`border px-7 py-3 text-xs tracking-[0.15em] transition ${
              selectedRoom === "living"
                ? "border-[#c6a574] bg-[#c6a574] text-[#292a24]"
                : "border-[#777164] text-white hover:border-[#c6a574]"
            }`}
          >
            LIVING ROOM
          </button>

          <button
            onClick={() => setSelectedRoom("bedroom")}
            className={`border px-7 py-3 text-xs tracking-[0.15em] transition ${
              selectedRoom === "bedroom"
                ? "border-[#c6a574] bg-[#c6a574] text-[#292a24]"
                : "border-[#777164] text-white hover:border-[#c6a574]"
            }`}
          >
            MASTER BEDROOM
          </button>

        </div>

        {/* 3D Room viewer */}
        <div className="relative mt-8 h-[380px] overflow-hidden border border-[#55564e] bg-[#e9e4d9] md:h-[520px]">

          <Canvas
            camera={{
              position: [7, 4, 7],
              fov: 55,
            }}
            dpr={[1, 2]}
          >
            <ambientLight intensity={1.5} />

            <directionalLight
              position={[5, 8, 5]}
              intensity={2}
            />

            <Environment preset="apartment" />

            {selectedRoom === "living" ? (
              <LivingRoom />
            ) : (
              <Bedroom />
            )}

            <ContactShadows
              position={[0, 0.02, 0]}
              opacity={0.35}
              scale={12}
              blur={2}
            />

            <OrbitControls
              enablePan={false}
              minDistance={4}
              maxDistance={11}
              minPolarAngle={0.5}
              maxPolarAngle={1.5}
            />
          </Canvas>

          <div className="absolute bottom-5 left-0 right-0 text-center text-xs tracking-[0.15em] text-[#292a24]">
            DRAG TO ROTATE · SCROLL TO ZOOM
          </div>

        </div>

        <p className="mt-5 text-xs text-[#bdb9ae]">
          Currently viewing:{" "}
          {selectedRoom === "living" ? "Luxury Living Room" : "Master Bedroom"}
        </p>

      </div>
    </section>
  );
}
