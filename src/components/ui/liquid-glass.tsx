"use client";

import * as React from "react";

export interface LiquidGlassDockItem {
  label: string;
  href: string;
  icon: React.ReactNode;
  external?: boolean;
}

interface LiquidGlassFilterProps {
  id: string;
}

interface LiquidGlassLayersProps {
  filterId: string;
}

interface LiquidGlassDockProps {
  items: LiquidGlassDockItem[];
  className?: string;
  "aria-label"?: string;
}

export function useLiquidGlassFilterId(prefix = "liquid-glass") {
  const id = React.useId().replace(/:/g, "");
  return `${prefix}-${id}`;
}

export function LiquidGlassFilter({ id }: LiquidGlassFilterProps) {
  return (
    <svg aria-hidden="true" className="pointer-events-none absolute h-0 w-0 overflow-hidden">
      <defs>
        <filter id={id} x="-20%" y="-20%" width="140%" height="140%" colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency=".015 .045" numOctaves="1" seed="17" result="noise" />
          <feGaussianBlur in="noise" stdDeviation="1.7" result="softNoise" />
          <feDisplacementMap in="SourceGraphic" in2="softNoise" scale="28" xChannelSelector="R" yChannelSelector="B" />
        </filter>
      </defs>
    </svg>
  );
}

export function LiquidGlassLayers({ filterId }: LiquidGlassLayersProps) {
  return (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 rounded-[inherit] bg-white/[.025] opacity-60"
        style={{
          backdropFilter: "blur(12px) saturate(145%)",
          WebkitBackdropFilter: "blur(12px) saturate(145%)",
          filter: `url(#${filterId})`
        }}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] bg-[linear-gradient(135deg,rgba(100,181,246,.12),rgba(138,125,255,.055)_58%,rgba(255,255,255,.035))]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 rounded-[inherit] border border-white/15 shadow-[inset_2px_2px_1px_rgba(255,255,255,.18),inset_-1px_-1px_1px_rgba(255,255,255,.055),0_0_18px_rgba(100,181,246,.08)]"
      />
    </>
  );
}

export function LiquidGlassDock({
  items,
  className = "",
  "aria-label": ariaLabel = "Contact platforms"
}: LiquidGlassDockProps) {
  const filterId = useLiquidGlassFilterId("liquid-glass-dock");

  return (
    <nav
      aria-label={ariaLabel}
      className={`relative isolate rounded-2xl border border-white/15 bg-[#080c14]/50 p-3 shadow-[0_18px_46px_rgba(0,0,0,.34),0_0_30px_rgba(100,181,246,.08)] transition duration-300 hover:-translate-y-1 hover:scale-[1.015] hover:border-[#64b5f6]/35 ${className}`}
    >
      <LiquidGlassFilter id={filterId} />
      <LiquidGlassLayers filterId={filterId} />
      <ul className="relative z-30 grid grid-cols-3 gap-2 sm:grid-cols-6">
        {items.map(item => {
          const external = item.external ?? item.href.startsWith("http");

          return (
            <li key={item.label}>
              <a
                href={item.href}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
                aria-label={item.label}
                title={item.label}
                className="grid min-h-14 place-items-center rounded-xl border border-white/10 bg-[#080c14]/60 text-2xl shadow-[inset_0_1px_0_rgba(255,255,255,.06)] transition duration-300 hover:-translate-y-1 hover:scale-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#64b5f6]"
              >
                {item.icon}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

