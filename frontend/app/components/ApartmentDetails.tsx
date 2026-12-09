
"use client";

import { X, BedDouble, Maximize2 } from "lucide-react";

type Apartment = {
  number: string;
  type: string;
  area: string;
  price: string;
  beds: string;
};

export default function ApartmentDetails({
  apartment,
  onClose,
}: {
  apartment: Apartment;
  onClose: () => void;
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/70 p-4">
      <div className="relative my-auto w-full max-w-4xl bg-[#f5f2eb] p-6 md:p-10">

        <button
          onClick={onClose}
          className="absolute right-5 top-5"
          aria-label="Close apartment details"
        >
          <X size={25} />
        </button>

        <p className="text-xs tracking-[0.3em] text-[#ad8955]">
          AURELIA PRIVATE COLLECTION
        </p>

        <h2 className="mt-4 font-serif text-3xl md:text-4xl">
          {apartment.number}
        </h2>

        <p className="mt-2 text-sm text-[#777164]">
          {apartment.type}
        </p>

        <div className="mt-6 flex flex-wrap gap-6 text-sm text-[#777164]">
          <span className="flex items-center gap-2">
            <BedDouble size={17} />
            {apartment.beds}
          </span>

          <span className="flex items-center gap-2">
            <Maximize2 size={17} />
            {apartment.area}
          </span>

          <span className="font-medium text-[#ad8955]">
            {apartment.price}
          </span>
        </div>

        <div className="mt-9 border-t border-[#d8d0c1] pt-7">
          <p className="text-xs tracking-[0.25em] text-[#ad8955]">
            RESIDENCE LAYOUT
          </p>

          <h3 className="mt-3 font-serif text-2xl">
            Explore your floor plan.
          </h3>
        </div>

        <div className="mt-7 flex justify-center overflow-x-auto bg-[#e9e4d9] p-4 md:p-8">
          <svg
            viewBox="0 0 600 390"
            className="w-full max-w-[600px]"
            role="img"
            aria-label="Illustrative apartment floor plan"
          >
            <rect
              x="35" y="25" width="530" height="335"
              fill="#faf8f3"
              stroke="#5e584c"
              strokeWidth="9"
            />

            <rect
              x="44" y="34" width="250" height="190"
              fill="#e8ddc9"
              stroke="#5e584c"
              strokeWidth="5"
            />
            <text x="169" y="125" textAnchor="middle" fontSize="18" fill="#39362e">
              LIVING ROOM
            </text>

            <rect
              x="302" y="34" width="254" height="105"
              fill="#d9d0bd"
              stroke="#5e584c"
              strokeWidth="5"
            />
            <text x="429" y="90" textAnchor="middle" fontSize="17" fill="#39362e">
              KITCHEN
            </text>

            <rect
              x="44" y="232" width="245" height="119"
              fill="#e5d8c3"
              stroke="#5e584c"
              strokeWidth="5"
            />
            <text x="166" y="295" textAnchor="middle" fontSize="17" fill="#39362e">
              BEDROOM 1
            </text>

            <rect
              x="302" y="147" width="254" height="204"
              fill="#e5d8c3"
              stroke="#5e584c"
              strokeWidth="5"
            />
            <text x="429" y="250" textAnchor="middle" fontSize="17" fill="#39362e">
              BEDROOM 2
            </text>

            <path d="M100 25 H205" stroke="#8ba6a0" strokeWidth="7" />
            <path d="M390 360 H485" stroke="#8ba6a0" strokeWidth="7" />
          </svg>
        </div>

        <p className="mt-4 text-xs text-[#777164]">
          *Illustrative layout for this website concept, not an architectural
          construction drawing.
        </p>

        <button
          onClick={onClose}
          className="mt-7 bg-[#292a24] px-7 py-3 text-xs tracking-[0.15em] text-white hover:bg-[#ad8955]"
        >
          CLOSE DETAILS
        </button>
      </div>
    </div>
  );
}
