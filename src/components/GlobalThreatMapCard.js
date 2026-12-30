"use client";

import { useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { Globe02Icon } from "@hugeicons/core-free-icons";

export default function GlobalThreatMapCard() {
  const [src, setSrc] = useState("/api/threat-map?v=2");
  const [imgError, setImgError] = useState(false);

  const handleImgError = () => {
    if (src.startsWith("/api/threat-map")) {
      setSrc("/threat-map.svg");
      return;
    }
    setImgError(true);
  };

  return (
    <div className="w-full flex flex-col rounded-2xl border-2 border-[#0B4FF0]/30 bg-[#F8FBFF] shadow-[0_24px_65px_-18px_rgba(8,28,68,0.16)] overflow-hidden">
      <div className="relative w-full aspect-[2000/1280] bg-[#F8FBFF] overflow-hidden flex items-center justify-center">
        {imgError ? (
          <div className="flex flex-col items-center justify-center p-6 text-center bg-[#F8FBFF]">
            <HugeiconsIcon
              icon={Globe02Icon}
              size={32}
              strokeWidth={1.5}
              className="text-[#0B4FF0]/60 mb-2"
            />
            <p className="font-display text-sm font-bold text-[#081C44]">
              Threat Intelligence Map Unavailable
            </p>
            <p className="mt-1 text-xs text-[#5D687D] max-w-xs">
              The scheduled telemetry SVG could not be loaded. Run the workflow
              to regenerate the map.
            </p>
          </div>
        ) : (
          <img
            key={src}
            src={src}
            alt="Global Cyber Threat Intelligence Map displaying live threat origins and recent observations"
            decoding="async"
            fetchPriority="high"
            onError={handleImgError}
            className="w-full h-full object-contain select-none"
          />
        )}
      </div>
    </div>
  );
}
