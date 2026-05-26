"use client";

import Image from "next/image";

const CREDIT_CARD_EMOJI =
  "https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Objects/Credit%20Card.png";

const MapComponent: React.FC = () => {
  return (
    <div className="relative w-full h-full rounded-3xl overflow-hidden">
      <Image
        alt="Map preview"
        className="w-full h-full object-cover opacity-40"
        height={300}
        src="/map.jpg"
        width={300}
      />
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-4 text-center bg-black/25 dark:bg-black/40">
        <Image
          alt="Low credits"
          className="w-14 h-14 md:w-16 md:h-16"
          height={64}
          src={CREDIT_CARD_EMOJI}
          width={64}
        />
        <p className="text-sm md:text-base font-medium text-white drop-shadow-md max-w-[14rem]">
          Mapbox API requires credits
        </p>
        <p className="text-xs text-white/80 drop-shadow-sm max-w-[12rem]">
          Map integration is ready — add billing to enable the live map.
        </p>
      </div>
    </div>
  );
};

export default MapComponent;
