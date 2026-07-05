"use client";

import { useState } from "react";
import MapCanvas from "../components/MapCanvas";
import StatusCard from "../components/StatusCard";
import { mainMapImage, mainMapOverlays, type MainMapOverlay } from "../config/mainMapOverlays";

export default function Page() {
  const [selectedOverlay, setSelectedOverlay] = useState<MainMapOverlay | null>(null);

  return (
    <main className="min-h-dvh px-3 py-5 sm:px-6">
      <MapCanvas
        src={mainMapImage.src}
        alt="map"
        aspectRatio={mainMapImage.aspectRatio}
        overlays={mainMapOverlays}
        selectedId={selectedOverlay?.id}
        onSelect={setSelectedOverlay}
        onClear={() => setSelectedOverlay(null)}
      >
        {selectedOverlay && (
          <StatusCard
            name={selectedOverlay.name}
            href={selectedOverlay.href}
            x={selectedOverlay.x}
            y={selectedOverlay.y}
          />
        )}
      </MapCanvas>
    </main>
  );
}
