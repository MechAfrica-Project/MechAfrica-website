import * as React from "react";

import { cn } from "@/lib/utils";

/** Dark green call-to-action band with slanted lime edges above and below. */
export function SlantedBand({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className="relative">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[#a7ec33]"
        style={{ clipPath: "polygon(0 6vw, 100% 0, 100% 100%, 0 100%)" }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-primary"
        style={{ clipPath: "polygon(0 6vw, 100% 4.5vw, 100% 100%, 0 calc(100% - 2.5vw))" }}
      />
      <div className={cn("relative z-10 pb-[calc(2.5vw+2.5rem)] pt-[calc(6vw+2.5rem)] md:pb-[calc(2.5vw+3.5rem)] md:pt-[calc(6vw+3rem)]", className)}>
        {children}
      </div>
    </div>
  );
}
