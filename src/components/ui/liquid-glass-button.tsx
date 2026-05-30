"use client";

import * as React from "react";

import { LiquidGlassFilter, LiquidGlassLayers, useLiquidGlassFilterId } from "./liquid-glass";

export interface LiquidGlassButtonProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  busy?: boolean;
}

export const LiquidGlassButton = React.forwardRef<HTMLAnchorElement, LiquidGlassButtonProps>(
  ({ busy = false, children, className = "", ...props }, ref) => {
    const filterId = useLiquidGlassFilterId("liquid-glass-button");

    return (
      <a
        ref={ref}
        aria-busy={busy}
        className={`relative isolate inline-flex min-h-11 items-center justify-center overflow-hidden rounded-full border border-[#64b5f6]/40 bg-[#080c14]/50 text-sm font-extrabold text-[#dff4ff] shadow-[0_12px_28px_rgba(0,0,0,.32),0_0_22px_rgba(100,181,246,.1)] transition duration-300 hover:-translate-y-0.5 hover:scale-[1.03] hover:border-[#64b5f6]/80 hover:shadow-[0_18px_40px_rgba(0,0,0,.38),0_0_34px_rgba(100,181,246,.34)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#64b5f6] aria-busy:pointer-events-none aria-busy:opacity-75 ${className}`}
        {...props}
      >
        <LiquidGlassFilter id={filterId} />
        <LiquidGlassLayers filterId={filterId} />
        <span className="relative z-30 flex items-center gap-2 px-4 py-3">{children}</span>
      </a>
    );
  }
);

LiquidGlassButton.displayName = "LiquidGlassButton";

