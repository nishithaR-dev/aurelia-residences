
"use client";

import { useState } from "react";
import { Canvas } from "@react-three/fiber";
import {
  OrbitControls,
  Environment,
  ContactShadows,
} from "@react-three/drei";
import {
  ArrowDown,
  ArrowRight,
  Menu,
  X,
  Building2,
  BedDouble,
  Maximize2,
} from "lucide-react";

import ApartmentDetails from "./components/ApartmentDetails";
import RoomTour from "./components/RoomTour";
import BookingForm from "./components/BookingForm";

const apartments = [
  {
    number: "A-1201",
    type: "2 BHK RESIDENCE",
    area: "1,250 sq.ft.",
    price: "₹ 1.45 Cr",
    beds: "2 Bedrooms",
    floor: 12,
  },
  {
    number: "A-1502",
    type: "3 BHK RESIDENCE",
    area: "1,850 sq.ft.",
    price: "₹ 2.10 Cr",
    beds: "3 Bedrooms",
    floor: 16,
  },
  {
    number: "B-1801",
    type: "PENTHOUSE",
    area: "2,400 sq.ft.",
    price: "₹ 3.25 Cr",
    beds: "4 Bedrooms",
    floor: 20,
  },
];

function Tower({
  position,
  floors,
  width,
  depth,
  selectedFloor,
}: {
  position: [number, number, number];
  floors: number;
  width: number;
  depth: number;
  selectedFloor: number;
}) {
  return (
    <group position={position}>
      {Array.from({ length: floors }).map((_, i) => {
        const floorNumber = (i + 1) * 2;
        const isSelected = floorNumber === selectedFloor;

        return (
          <group key={i} position={[0, i * 0.44 + 0.22, 0]}>
            <mesh>
              <boxGeometry args={[width, 0.42, depth]} />
              <meshStandardMaterial
                color={isSelected ? "#d7b475" : "#eee9df"}
                roughness={0.7}
              />
            </mesh>

            {[-1, 1].map((side) => (
              <mesh
                key={side}
                position={[side * (width / 4), 0, depth / 2 + 0.018]}
              >
                <boxGeometry args={[width * 0.27, 0.27, 0.025]} />
                <meshStandardMaterial
                  color="#b58b52"
                  metalness={0.3}
                  roughness={0.3}
                />
              </mesh>
            ))}

            <mesh position={[0, -0.19, depth / 2 + 0.08]}>
              <boxGeometry args={[width * 0.9, 0.035, 0.2]} />
              <meshStandardMaterial color="#b89a6a" />
            </mesh>
          </group>
        );
      })}

      <mesh position={[0, floors * 0.44 + 0.12, 0]}>
        <boxGeometry args={[width + 0.18, 0.24, depth + 0.18]} />
        <meshStandardMaterial color="#b89a6a" metalness={0.5} />
      </mesh>
    </group>
  );
}

function BuildingScene({
  selectedFloor,
}: {
  selectedFloor: number;
}) {
  return (
    <Canvas
      camera={{ position: [8, 7, 12], fov: 36 }}
      dpr={[1, 2]}
      gl={{ antialias: true }}
    >
      <ambientLight intensity={1.2} />
      <directionalLight position={[8, 12, 8]} intensity={2.5} />
      <Environment preset="city" />

      <group position={[0, -2.2, 0]}>
        <Tower
          position={[-1.65, 0, 0]}
          floors={12}
          width={2.3}
          depth={1.7}
          selectedFloor={selectedFloor}
        />

        <Tower
          position={[1.4, 0, -0.3]}
          floors={12}
          width={2.1}
          depth={1.7}
          selectedFloor={selectedFloor}
        />

        <mesh
          rotation={[-Math.PI / 2, 0, 0]}
          position={[0, -0.04, 0]}
        >
          <boxGeometry args={[12, 10, 0.3]} />
          <meshStandardMaterial color="#aaa08e" roughness={0.8} />
        </mesh>

        {[-4, 4].map((x) => (
          <group key={x} position={[x, 0, 2]}>
            <mesh position={[0, 0.9, 0]}>
              <cylinderGeometry args={[0.07, 0.12, 1.8, 8]} />
              <meshStandardMaterial color="#75583d" />
            </mesh>

            <mesh position={[0, 2, 0]}>
              <sphereGeometry args={[0.75, 12, 12]} />
              <meshStandardMaterial color="#526b54" roughness={1} />
            </mesh>
          </group>
        ))}
      </group>

      <ContactShadows
        position={[0, -2.2, 0]}
        opacity={0.35}
        scale={15}
        blur={2}
      />

      <OrbitControls
        enablePan={false}
        minDistance={8}
        maxDistance={19}
        maxPolarAngle={Math.PI / 2.05}
      />
    </Canvas>
  );
}

export default function Home() {
  const [selectedFloor, setSelectedFloor] = useState(12);
  const [menuOpen, setMenuOpen] = useState(false);

  const [selectedApartment, setSelectedApartment] =
    useState<(typeof apartments)[number] | null>(null);

  const floors = [4, 8, 12, 16, 20, 24];

  return (
    <main className="min-h-screen bg-[#f5f2eb] text-[#282820]">

      {/* Navigation */}
      <nav className="relative z-20 flex items-center justify-between border-b border-[#d8d0c1] px-6 py-5 md:px-14">

        <a
          href="#residences"
          className="font-serif text-lg tracking-[0.2em]"
        >
          AURELIA.RESIDENCES
        </a>

        <div className="hidden items-center gap-10 text-xs tracking-[0.18em] md:flex">
          <a href="#residences" className="hover:text-[#ad8955]">
            RESIDENCES
          </a>
          <a href="#architecture" className="hover:text-[#ad8955]">
            ARCHITECTURE
          </a>
          <a href="#apartments" className="hover:text-[#ad8955]">
            APARTMENTS
          </a>
          <a href="#contact" className="hover:text-[#ad8955]">
            CONTACT
          </a>
        </div>

        <button
          className="md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <a
          href="#contact"
          className="hidden border border-[#ad8955] px-5 py-3 text-[10px] tracking-[0.18em] transition hover:bg-[#ad8955] hover:text-white md:block"
        >
          BOOK A VISIT
        </a>

        {menuOpen && (
          <div className="absolute left-0 top-full flex w-full flex-col gap-5 border-b border-[#d8d0c1] bg-[#f5f2eb] p-6 text-sm md:hidden">
            <a href="#residences" onClick={() => setMenuOpen(false)}>
              Residences
            </a>
            <a href="#architecture" onClick={() => setMenuOpen(false)}>
              Architecture
            </a>
            <a href="#apartments" onClick={() => setMenuOpen(false)}>
              Apartments
            </a>
            <a href="#contact" onClick={() => setMenuOpen(false)}>
              Contact
            </a>
          </div>
        )}
      </nav>

      {/* Hero */}
      <section
        id="residences"
        className="grid min-h-[650px] items-center overflow-hidden bg-[#e9e4d9] md:grid-cols-2"
      >
        <div className="z-10 px-8 py-16 md:pl-20 lg:pl-28">

          <p className="mb-7 text-xs tracking-[0.35em] text-[#a17c48]">
            A NEW PERSPECTIVE ON LUXURY
          </p>

          <h1 className="max-w-xl font-serif text-5xl leading-[1.12] md:text-7xl">
            Elevated Living.
            <br />
            <span className="italic text-[#ad8955]">Timeless</span> Design.
          </h1>

          <p className="mt-7 max-w-md text-sm leading-7 text-[#777164]">
            Discover an exceptional residential experience where
            architectural elegance meets thoughtfully designed spaces.
          </p>

          <a
            href="#apartments"
            className="mt-10 inline-flex items-center gap-5 bg-[#292a24] px-7 py-4 text-xs tracking-[0.15em] text-white transition hover:bg-[#ad8955]"
          >
            EXPLORE RESIDENCES <ArrowRight size={16} />
          </a>

          <div className="mt-16 flex gap-12 border-t border-[#cfc6b7] pt-7">
            <div>
              <p className="font-serif text-3xl">02</p>
              <p className="mt-1 text-[9px] tracking-[0.18em] text-[#777164]">
                TOWERS
              </p>
            </div>

            <div>
              <p className="font-serif text-3xl">24</p>
              <p className="mt-1 text-[9px] tracking-[0.18em] text-[#777164]">
                FLOORS
              </p>
            </div>

            <div>
              <p className="font-serif text-3xl">360°</p>
              <p className="mt-1 text-[9px] tracking-[0.18em] text-[#777164]">
                VIEWS
              </p>
            </div>
          </div>
        </div>

        <div className="relative h-[480px] md:h-[680px]">
          <div className="absolute inset-0">
            <BuildingScene selectedFloor={selectedFloor} />
          </div>

          <div className="absolute bottom-7 right-7 text-[10px] tracking-[0.2em] text-[#777164]">
            DRAG TO EXPLORE THE ARCHITECTURE
          </div>
        </div>
      </section>

      {/* Architecture */}
      <section
        id="architecture"
        className="px-8 py-24 md:px-20 lg:px-28"
      >
        <div className="grid gap-12 md:grid-cols-2 md:items-end">
          <div>
            <p className="text-xs tracking-[0.3em] text-[#ad8955]">
              THE AURELIA EXPERIENCE
            </p>

            <h2 className="mt-5 font-serif text-4xl leading-tight md:text-5xl">
              Architecture that
              <br /> inspires everyday life.
            </h2>
          </div>

          <p className="max-w-lg text-sm leading-8 text-[#777164]">
            Every detail at Aurelia is designed to create a sense of balance,
            comfort and understated sophistication. Explore the building
            and discover a home designed around the way you live.
          </p>
        </div>
      </section>

      {/* Floor selector */}
      <section className="bg-[#292a24] px-8 py-20 text-white md:px-20 lg:px-28">
        <div className="grid gap-12 md:grid-cols-2">
          <div>
            <p className="text-xs tracking-[0.3em] text-[#c6a574]">
              EXPLORE YOUR SPACE
            </p>

            <h2 className="mt-5 font-serif text-4xl md:text-5xl">
              Find your floor.
            </h2>

            <p className="mt-5 max-w-md text-sm leading-7 text-[#bdb9ae]">
              Choose a level to explore the residences and discover the
              possibilities of your future home.
            </p>

            <div className="mt-10 flex max-w-sm flex-wrap gap-3">
              {floors.map((floor) => (
                <button
                  key={floor}
                  onClick={() => setSelectedFloor(floor)}
                  className={`h-12 w-14 border text-sm transition ${
                    selectedFloor === floor
                      ? "border-[#c6a574] bg-[#c6a574] text-[#292a24]"
                      : "border-[#777164] text-white hover:border-[#c6a574]"
                  }`}
                >
                  {floor}
                </button>
              ))}
            </div>

            <div className="mt-10 border-t border-[#55564e] pt-6">
              <p className="text-xs tracking-[0.2em] text-[#c6a574]">
                SELECTED LEVEL
              </p>
              <p className="mt-2 font-serif text-4xl">
                Floor {selectedFloor}
              </p>
            </div>
          </div>

          <div className="flex min-h-[300px] items-center justify-center border border-[#55564e] p-8">
            <div className="text-center">
              <Building2 size={45} className="mx-auto text-[#c6a574]" />

              <p className="mt-5 font-serif text-3xl">
                Level {selectedFloor}
              </p>

              <p className="mt-3 text-xs tracking-[0.18em] text-[#bdb9ae]">
                AURELIA RESIDENCES
              </p>

              <p className="mt-5 text-sm text-[#bdb9ae]">
                Explore the apartments on this floor.
              </p>

              {apartments.some((a) => a.floor === selectedFloor) && (
                <p className="mt-3 text-xs text-[#c6a574]">
                  {
                    apartments.filter((a) => a.floor === selectedFloor)
                      .length
                  }{" "}
                  residence available in this collection
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Interactive room tours */}
      <RoomTour />

      {/* Apartments */}
      <section
        id="apartments"
        className="px-8 py-24 md:px-20 lg:px-28"
      >
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="text-xs tracking-[0.3em] text-[#ad8955]">
              PRIVATE COLLECTION
            </p>

            <h2 className="mt-5 font-serif text-4xl md:text-5xl">
              Exceptional residences.
            </h2>
          </div>

          <p className="text-sm text-[#777164]">
            Discover a space that feels like yours.
          </p>
        </div>

        <div className="mt-12 grid gap-7 md:grid-cols-3">
          {apartments.map((apartment) => (
            <article
              key={apartment.number}
              className="group border border-[#ded7ca] bg-[#faf8f3] transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="flex h-48 items-center justify-center bg-[#e6e0d4]">
                <Building2
                  size={55}
                  strokeWidth={0.8}
                  className="text-[#ad8955]"
                />
              </div>

              <div className="p-7">
                <p className="text-[10px] tracking-[0.2em] text-[#ad8955]">
                  {apartment.type}
                </p>

                <h3 className="mt-3 font-serif text-2xl">
                  {apartment.number}
                </h3>

                <p className="mt-2 text-xs text-[#777164]">
                  Floor {apartment.floor}
                </p>

                <div className="mt-6 flex flex-wrap gap-5 text-xs text-[#777164]">
                  <span className="flex items-center gap-2">
                    <BedDouble size={15} /> {apartment.beds}
                  </span>

                  <span className="flex items-center gap-2">
                    <Maximize2 size={15} /> {apartment.area}
                  </span>
                </div>

                <div className="mt-7 flex items-center justify-between border-t border-[#ded7ca] pt-5">
                  <p className="font-serif text-xl">{apartment.price}</p>

                  <button
                    onClick={() => setSelectedApartment(apartment)}
                    className="flex items-center gap-2 text-xs tracking-wider text-[#ad8955] transition hover:translate-x-1"
                  >
                    VIEW PLAN <ArrowRight size={17} />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Contact and Booking Form */}
      <section
        id="contact"
        className="bg-[#e9e4d9] px-8 py-24 text-center md:px-20"
      >
        <p className="text-xs tracking-[0.3em] text-[#ad8955]">
          YOUR NEXT CHAPTER BEGINS HERE
        </p>

        <h2 className="mx-auto mt-5 max-w-2xl font-serif text-4xl md:text-6xl">
          Experience the art of living.
        </h2>

        <p className="mx-auto mt-6 max-w-lg text-sm leading-7 text-[#777164]">
          Take the first step towards discovering your new residence.
          Connect with our team to arrange a private visit.
        </p>

        <div className="mx-auto mt-10 max-w-xl text-left">
          <BookingForm />
        </div>
      </section>

      {/* Footer */}
      <footer className="flex flex-col items-center justify-between gap-5 bg-[#292a24] px-8 py-9 text-center text-xs text-[#bdb9ae] md:flex-row md:px-14">
        <p className="font-serif text-lg tracking-[0.2em] text-white">
          AURELIA RESIDENCES
        </p>

        <p>© 2026 Aurelia Residences. All rights reserved.</p>

        <a
          href="#residences"
          className="flex items-center gap-2 hover:text-white"
        >
          BACK TO TOP <ArrowDown className="rotate-180" size={14} />
        </a>
      </footer>

      {/* Apartment details popup */}
      {selectedApartment && (
        <ApartmentDetails
          apartment={selectedApartment}
          onClose={() => setSelectedApartment(null)}
        />
      )}
    </main>
  );
}
