"use client";

import Link from "next/link";

type StatusCardProps = {
  name: string;
  x: string;
  y: string;
  href?: string;
  queue?: number;
  estimatedTime?: string;
};

export default function StatusCard({ name, x, y, href, queue, estimatedTime }: StatusCardProps) {
  return (
    <div
      onClick={(event) => event.stopPropagation()}
      className="absolute z-30 min-w-40 rounded-2xl border border-white/15 bg-[#08194f]/85 p-3 text-sm shadow-xl backdrop-blur-md"
      style={{ left: x, top: y, transform: "translateY(calc(-100% - 0.5rem))" }}
    >
      <div className="font-semibold text-white">{name}</div>

      {queue !== undefined && <div className="mt-2 text-cyan-100/90">Queue: {queue}</div>}
      {estimatedTime && <div className="text-cyan-100/90">Estimated time: {estimatedTime}</div>}

      {href && (
        <Link
          href={href}
          className="mt-3 block rounded-xl border border-cyan-200/40 bg-cyan-300/15 px-3 py-2 text-center font-medium text-cyan-50"
        >
          Enter
        </Link>
      )}
    </div>
  );
}
