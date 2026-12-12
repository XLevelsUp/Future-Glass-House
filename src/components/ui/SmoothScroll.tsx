"use client";

import { ReactLenis } from "lenis/react";

// Smooth, weighted scrolling across the whole page. In-page links (#services etc.)
// are animated too, offset so the fixed header doesn't cover the heading.
export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  return (
    <ReactLenis root options={{ lerp: 0.09, anchors: { offset: -80 } }}>
      {children}
    </ReactLenis>
  );
}
