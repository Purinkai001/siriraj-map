"use client";

import Image from "next/image";
import OverlayBlock from "./OverlayBlock";

export type CanvasOverlay = {
  id: string;
  name: string;
  x: string;
  y: string;
  width: string;
  height: string;
};

type MapCanvasProps<T extends CanvasOverlay> = {
  src: string;
  alt: string;
  aspectRatio: string;
  overlays: T[];
  selectedId?: string | null;
  onSelect: (overlay: T) => void;
  onClear: () => void;
  children?: React.ReactNode;
};

export default function MapCanvas<T extends CanvasOverlay>({
  src,
  alt,
  aspectRatio,
  overlays,
  selectedId,
  onSelect,
  onClear,
  children
}: MapCanvasProps<T>) {
  return (
    <div className="w-full" onClick={onClear}>
      <div
        className="relative mx-auto w-full max-w-5xl overflow-hidden rounded-3xl border border-white/10 bg-white/5 shadow-2xl"
        style={{ aspectRatio }}
      >
        <Image
          src={src}
          alt={alt}
          fill
          priority
          sizes="(max-width: 768px) 100vw, 1024px"
          className="object-contain select-none"
        />

        {overlays.map((overlay) => (
          <OverlayBlock
            key={overlay.id}
            label={overlay.name}
            active={overlay.id === selectedId}
            x={overlay.x}
            y={overlay.y}
            width={overlay.width}
            height={overlay.height}
            onClick={() => onSelect(overlay)}
          />
        ))}

        {children}
      </div>
    </div>
  );
}
