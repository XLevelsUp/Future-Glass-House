"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

/**
 * A modern house drawn entirely from glass panes, assembled pane by pane on load:
 * ground-floor glass walls rise, the floor slab slides in, the upper storey follows,
 * then the railing and fittings appear and light glints across the glass.
 * Callout labels tie each part of the house to a Future Glass House service.
 */

const ease = [0.22, 1, 0.36, 1] as const;
const rise = (delay: number) => ({
  initial: { scaleY: 0, opacity: 0 },
  animate: { scaleY: 1, opacity: 1 },
  transition: { duration: 0.7, ease, delay },
  style: { transformBox: "fill-box" as const, transformOrigin: "bottom" },
});
const slide = (delay: number) => ({
  initial: { scaleX: 0 },
  animate: { scaleX: 1 },
  transition: { duration: 0.8, ease, delay },
  style: { transformBox: "fill-box" as const, transformOrigin: "left" },
});
const appear = (delay: number) => ({
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  transition: { duration: 0.6, delay },
});

// geometry (viewBox 0 0 600 440)
const GROUND = { x: 70, y: 240, w: 460, h: 160, panes: 6 };
const UPPER = { x: 150, y: 100, w: 410, h: 128, panes: 5 };
const paneXs = (f: typeof GROUND) => Array.from({ length: f.panes }, (_, i) => f.x + (i * f.w) / f.panes);

// Right-hand labels are anchored from the right so they never run off small screens.
const callouts: { label: string; top: string; left?: string; right?: string; delay: number }[] = [
  { label: "Glass facade", right: "0%", top: "8%", delay: 2.0 },
  { label: "Glass railing", left: "0%", top: "34%", delay: 2.15 },
  { label: "Automatic doors", left: "38%", top: "93%", delay: 2.3 },
  { label: "Staircase glass", right: "0%", top: "70%", delay: 2.45 },
];

type View = "blueprint" | "real";

export default function GlassHouse({ className = "" }: { className?: string }) {
  const groundW = GROUND.w / GROUND.panes;
  const upperW = UPPER.w / UPPER.panes;
  const reduce = useReducedMotion();

  // Once the drawing has assembled, reveal the real glass house — unless the visitor already chose a view.
  const [view, setView] = useState<View>("blueprint");
  const chosen = useRef(false);
  useEffect(() => {
    const t = setTimeout(() => !chosen.current && setView("real"), reduce ? 1200 : 4200);
    return () => clearTimeout(t);
  }, [reduce]);
  const choose = (v: View) => {
    chosen.current = true;
    setView(v);
  };

  return (
    <div className={className}>
    <div className="relative">
      <svg viewBox="0 0 600 440" className="h-auto w-full overflow-visible" role="img" aria-label="Illustration of a modern two-storey house built from glass panels">
        <defs>
          <linearGradient id="pane" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
            <stop offset="55%" stopColor="#d4eef8" stopOpacity="0.75" />
            <stop offset="100%" stopColor="#b3d5f1" stopOpacity="0.85" />
          </linearGradient>
          <linearGradient id="sweep" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
            <stop offset="50%" stopColor="#ffffff" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>
          <clipPath id="glass">
            {paneXs(GROUND).map((x) => (
              <rect key={`cg${x}`} x={x} y={GROUND.y} width={groundW} height={GROUND.h} />
            ))}
            {paneXs(UPPER).map((x) => (
              <rect key={`cu${x}`} x={x} y={UPPER.y} width={upperW} height={UPPER.h} />
            ))}
            <rect x="40" y="194" width="110" height="34" />
          </clipPath>
        </defs>

        {/* ground shadow */}
        <motion.ellipse cx="300" cy="404" rx="280" ry="10" fill="#1b3d59" opacity="0.12" {...appear(0.1)} />
        <motion.line x1="10" y1="400" x2="590" y2="400" stroke="#1b3d59" strokeOpacity="0.35" strokeWidth="1.5" {...slide(0.05)} />

        {/* ground floor glass walls */}
        {paneXs(GROUND).map((x, i) => (
          <motion.rect
            key={`g${x}`}
            x={x}
            y={GROUND.y}
            width={groundW}
            height={GROUND.h}
            fill="url(#pane)"
            stroke="#1b3d59"
            strokeWidth="2"
            {...rise(0.2 + i * 0.08)}
          />
        ))}

        {/* door handles (automatic doors) */}
        <motion.g {...appear(1.7)}>
          <rect x={GROUND.x + 3 * groundW - 7} y="300" width="3" height="44" rx="1.5" fill="#1b3d59" />
          <rect x={GROUND.x + 3 * groundW + 4} y="300" width="3" height="44" rx="1.5" fill="#1b3d59" />
        </motion.g>

        {/* staircase seen through the glass */}
        <motion.path
          d="M462 398 h12 v-18 h12 v-18 h12 v-18 h12 v-18 h12 v-18 h6"
          fill="none"
          stroke="#152026"
          strokeOpacity="0.35"
          strokeWidth="2"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1, delay: 1.6 }}
        />

        {/* floor slab */}
        <motion.rect x="40" y="228" width="520" height="12" rx="2" fill="#1b3d59" {...slide(0.8)} />

        {/* upper storey */}
        {paneXs(UPPER).map((x, i) => (
          <motion.rect
            key={`u${x}`}
            x={x}
            y={UPPER.y}
            width={upperW}
            height={UPPER.h}
            fill="url(#pane)"
            stroke="#1b3d59"
            strokeWidth="2"
            {...rise(1.0 + i * 0.08)}
          />
        ))}

        {/* spider fittings on the upper facade */}
        <motion.g {...appear(1.8)} fill="#6a97c0">
          {paneXs(UPPER)
            .slice(1)
            .flatMap((x) => [
              <circle key={`s1${x}`} cx={x} cy={UPPER.y + UPPER.h / 3} r="3.5" />,
              <circle key={`s2${x}`} cx={x} cy={UPPER.y + (2 * UPPER.h) / 3} r="3.5" />,
            ])}
        </motion.g>

        {/* roof slab */}
        <motion.rect x="130" y="88" width="450" height="12" rx="2" fill="#1b3d59" {...slide(1.45)} />

        {/* terrace glass railing */}
        <motion.g {...rise(1.6)}>
          <rect x="40" y="194" width="110" height="34" fill="url(#pane)" stroke="#1b3d59" strokeWidth="1.5" />
          <line x1="40" y1="194" x2="150" y2="194" stroke="#1b3d59" strokeWidth="3" strokeLinecap="round" />
        </motion.g>

        {/* static reflections */}
        <motion.g clipPath="url(#glass)" {...appear(1.9)} stroke="#ffffff" strokeOpacity="0.8" strokeWidth="3">
          <line x1="90" y1="380" x2="140" y2="260" />
          <line x1="250" y1="390" x2="290" y2="290" />
          <line x1="190" y1="210" x2="230" y2="120" />
          <line x1="420" y1="215" x2="460" y2="125" />
        </motion.g>

        {/* light sweeping across the glass */}
        <g clipPath="url(#glass)">
          <motion.rect
            y="60"
            width="90"
            height="380"
            fill="url(#sweep)"
            transform="skewX(-20)"
            initial={{ x: -150 }}
            animate={{ x: 760 }}
            transition={{ duration: 2.2, ease: "easeInOut", delay: 2.4, repeat: Infinity, repeatDelay: 3.5 }}
          />
        </g>
      </svg>

      {/* service callouts (blueprint view only) */}
      <motion.div className="pointer-events-none absolute inset-0" animate={{ opacity: view === "blueprint" ? 1 : 0 }} transition={{ duration: 0.4 }}>
        {callouts.map((c) => (
          <motion.span
            key={c.label}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease, delay: c.delay }}
            className="absolute inline-flex -translate-y-1/2 items-center gap-1.5 rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold whitespace-nowrap text-ocean shadow-[0_8px_20px_-8px_rgba(27,61,89,0.45)] sm:px-3 sm:py-1.5 sm:text-xs"
            style={{ left: c.left, right: c.right, top: c.top }}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-cyan" />
            {c.label}
          </motion.span>
        ))}
      </motion.div>

      {/* the real thing: a photo wipes in over the drawing */}
      <AnimatePresence>
        {view === "real" && (
          <motion.div
            key="photo"
            initial={{ clipPath: "inset(0% 100% 0% 0% round 24px)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0% round 24px)" }}
            exit={{ clipPath: "inset(0% 0% 0% 100% round 24px)" }}
            transition={{ duration: 1.1, ease }}
            className="absolute inset-0 overflow-hidden rounded-3xl shadow-[0_30px_60px_-24px_rgba(27,61,89,0.55)]"
          >
            <motion.div initial={{ scale: 1.12 }} animate={{ scale: 1 }} transition={{ duration: 1.6, ease }} className="absolute inset-0">
              <Image
                src="/images/glass-pavilion.webp"
                alt="A real glass house: glass walls in slim black frames, glowing warmly in a garden"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </motion.div>
            <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1.5 text-xs font-semibold text-ocean backdrop-blur sm:bottom-4 sm:left-4">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan" /> Built in glass
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>

      {/* blueprint / real switch */}
      <div className="mt-5 flex justify-center">
        <div role="tablist" aria-label="House view" className="inline-flex rounded-full bg-white p-1 shadow-[0_8px_20px_-10px_rgba(27,61,89,0.4)]">
          {(["blueprint", "real"] as const).map((v) => (
            <button
              key={v}
              type="button"
              role="tab"
              aria-selected={view === v}
              onClick={() => choose(v)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                view === v ? "bg-ocean text-white" : "text-ocean hover:bg-avalanche"
              }`}
            >
              {v === "blueprint" ? "Blueprint" : "Real home"}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
