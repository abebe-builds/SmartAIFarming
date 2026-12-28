import { useId, useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

const EASE = [0.22, 1, 0.36, 1] as const;

type SculptedKernel = {
  x: number;
  y: number;
  angle: number;
  scale: number;
  awn: number;
  awnCurve: number;
  delay: number;
};

type TwoToneLeaf = {
  /** Sunlit upper half of the folded leaf lamina */
  topHalf: string;
  /** Shaded lower half of the folded leaf lamina */
  botHalf: string;
  /** Curved central midrib */
  midrib: string;
  /** Subtle parallel grass-blade veins */
  vein?: string;
  ox: number;
  oy: number;
  delay: number;
  sway: string;
};

function PlumpWheatKernel({
  x,
  y,
  angle,
  scale,
  awn,
  awnCurve,
  delay,
  fillLit,
  fillShade,
  reduced,
}: SculptedKernel & { fillLit: string; fillShade: string; reduced: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle})`}>
      <motion.g
        initial={reduced ? { opacity: 1, scale } : { opacity: 0, scale: scale * 0.25 }}
        animate={{ opacity: 1, scale }}
        transition={{ duration: reduced ? 0 : 0.62, delay: reduced ? 0 : delay, ease: EASE }}
        style={{ transformOrigin: "0px 0px" }}
      >
        {/* Tapered luminous wheat awn / beard curving gently outward */}
        <path
          d={`M0 -18.5 Q${awnCurve * 0.5} ${-18.5 - awn * 0.52} ${awnCurve} ${-18.5 - awn}`}
          stroke="var(--botanical-grain-hi)"
          strokeOpacity="0.62"
          strokeWidth="0.72"
          strokeLinecap="round"
          fill="none"
        />
        {/* Shaded right glume */}
        <path
          d="M0 0 C4.6 -4.6 5.6 -12.6 0 -19.2 C1.4 -12 1.2 -5.2 0 0 Z"
          fill={fillShade}
        />
        {/* Sunlit left glume */}
        <path
          d="M0 0 C-4.8 -4.4 -5.8 -12.8 0 -19.2 C1.4 -12 1.2 -5.2 0 0 Z"
          fill={fillLit}
        />
        {/* Crisp edge catchlight & dorsal ridge */}
        <path
          d="M-0.2 -1.2 C-3.9 -5.4 -4.5 -11.9 0 -18.2"
          stroke="var(--botanical-grain-hi)"
          strokeOpacity="0.72"
          strokeWidth="0.68"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M0 -1.2 C0.9 -6.2 0.9 -12.2 0 -17.6"
          stroke="var(--botanical-grain-shadow)"
          strokeOpacity="0.5"
          strokeWidth="0.55"
          strokeLinecap="round"
          fill="none"
        />
      </motion.g>
    </g>
  );
}

function FoldedFlagLeaf({
  leaf,
  litFill,
  shadeFill,
  reduced,
}: {
  leaf: TwoToneLeaf;
  litFill: string;
  shadeFill: string;
  reduced: boolean;
}) {
  return (
    <motion.g
      initial={reduced ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.28 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: reduced ? 0 : 1.05, delay: reduced ? 0 : leaf.delay, ease: EASE }}
      style={{ transformBox: "view-box", transformOrigin: `${leaf.ox}px ${leaf.oy}px` }}
    >
      <g
        className={leaf.sway}
        style={{ transformBox: "view-box", transformOrigin: `${leaf.ox}px ${leaf.oy}px` }}
      >
        <path d={leaf.botHalf} fill={shadeFill} />
        <path d={leaf.topHalf} fill={litFill} />
        <path
          d={leaf.midrib}
          stroke="var(--botanical-vein)"
          strokeOpacity="0.78"
          strokeWidth="0.95"
          strokeLinecap="round"
          fill="none"
        />
        {leaf.vein && (
          <path
            d={leaf.vein}
            stroke="var(--botanical-vein)"
            strokeOpacity="0.32"
            strokeWidth="0.55"
            strokeLinecap="round"
            fill="none"
          />
        )}
      </g>
    </motion.g>
  );
}

function buildLushEar(
  rachis: ReadonlyArray<{ x: number; y: number; tilt: number; s?: number; awn?: number }>,
  baseDelay: number,
): SculptedKernel[] {
  const out: SculptedKernel[] = [];
  rachis.forEach((p, idx) => {
    const s = p.s ?? 1.08 - idx * 0.055;
    const awn = p.awn ?? Math.max(22, 46 - idx * 2.8);
    // Left flanking floret
    out.push({
      x: p.x - 1.5,
      y: p.y,
      angle: p.tilt - 34,
      scale: s,
      awn,
      awnCurve: -12,
      delay: baseDelay + idx * 0.06,
    });
    // Right flanking floret
    out.push({
      x: p.x + 1.5,
      y: p.y - 2,
      angle: p.tilt + 33,
      scale: s * 0.96,
      awn: awn * 0.95,
      awnCurve: 11,
      delay: baseDelay + idx * 0.06 + 0.025,
    });
    // Center overlapping imbricated grain for rich 3D fullness
    if (idx < rachis.length - 1) {
      out.push({
        x: p.x,
        y: p.y - 7,
        angle: p.tilt + (idx % 2 === 0 ? -4 : 4),
        scale: s * 0.9,
        awn: awn * 0.85,
        awnCurve: idx % 2 === 0 ? -4 : 5,
        delay: baseDelay + idx * 0.06 + 0.04,
      });
    }
  });
  return out;
}

const LEFT_HERO_EAR = buildLushEar(
  [
    { x: 186, y: 268, tilt: 20, s: 1.08, awn: 42 },
    { x: 196, y: 245, tilt: 23, s: 1.06, awn: 46 },
    { x: 207, y: 223, tilt: 27, s: 1.02, awn: 46 },
    { x: 219, y: 202, tilt: 31, s: 0.97, awn: 43 },
    { x: 232, y: 182, tilt: 35, s: 0.9, awn: 38 },
    { x: 246, y: 164, tilt: 40, s: 0.81, awn: 34 },
    { x: 259, y: 149, tilt: 45, s: 0.68, awn: 28 },
  ],
  1.05,
);

const LEFT_MID_EAR = buildLushEar(
  [
    { x: 108, y: 312, tilt: -6, s: 0.95, awn: 38 },
    { x: 105, y: 292, tilt: -9, s: 0.92, awn: 40 },
    { x: 100, y: 272, tilt: -12, s: 0.88, awn: 37 },
    { x: 94, y: 254, tilt: -15, s: 0.82, awn: 33 },
    { x: 86, y: 237, tilt: -19, s: 0.72, awn: 28 },
  ],
  1.28,
);

const LEFT_LOW_EAR = buildLushEar(
  [
    { x: 242, y: 394, tilt: 32, s: 0.84, awn: 30 },
    { x: 252, y: 378, tilt: 36, s: 0.79, awn: 29 },
    { x: 263, y: 363, tilt: 41, s: 0.72, awn: 26 },
    { x: 274, y: 350, tilt: 46, s: 0.62, awn: 22 },
  ],
  1.45,
);

const RIGHT_HERO_EAR = buildLushEar(
  [
    { x: 234, y: 246, tilt: -21, s: 1.08, awn: 44 },
    { x: 223, y: 223, tilt: -24, s: 1.06, awn: 48 },
    { x: 211, y: 201, tilt: -28, s: 1.02, awn: 46 },
    { x: 198, y: 180, tilt: -33, s: 0.96, awn: 42 },
    { x: 184, y: 161, tilt: -38, s: 0.88, awn: 37 },
    { x: 170, y: 145, tilt: -43, s: 0.78, awn: 32 },
    { x: 156, y: 132, tilt: -48, s: 0.66, awn: 26 },
  ],
  1.12,
);

const RIGHT_MID_EAR = buildLushEar(
  [
    { x: 312, y: 322, tilt: 12, s: 0.96, awn: 38 },
    { x: 318, y: 302, tilt: 15, s: 0.92, awn: 38 },
    { x: 325, y: 282, tilt: 18, s: 0.86, awn: 35 },
    { x: 334, y: 264, tilt: 22, s: 0.79, awn: 30 },
    { x: 344, y: 248, tilt: 26, s: 0.69, awn: 25 },
  ],
  1.34,
);

const RIGHT_LOW_EAR = buildLushEar(
  [
    { x: 182, y: 404, tilt: -34, s: 0.85, awn: 30 },
    { x: 171, y: 388, tilt: -38, s: 0.8, awn: 28 },
    { x: 159, y: 373, tilt: -43, s: 0.73, awn: 25 },
    { x: 147, y: 360, tilt: -48, s: 0.62, awn: 21 },
  ],
  1.5,
);

const LEFT_LEAVES: TwoToneLeaf[] = [
  {
    topHalf: "M138 566 C100 520 56 480 8 456 Q72 496 138 566 Z",
    botHalf: "M138 566 C106 508 62 466 8 456 Q72 496 138 566 Z",
    midrib: "M138 566 Q72 496 10 457",
    vein: "M118 538 Q78 502 36 476",
    ox: 138,
    oy: 566,
    delay: 0.42,
    sway: "botanical-leaf-a",
  },
  {
    topHalf: "M148 486 C192 440 246 408 308 398 Q228 432 148 486 Z",
    botHalf: "M148 486 C198 458 254 422 308 398 Q228 432 148 486 Z",
    midrib: "M148 486 Q228 432 304 399",
    vein: "M172 468 Q226 432 276 412",
    ox: 148,
    oy: 486,
    delay: 0.64,
    sway: "botanical-leaf-b",
  },
  {
    topHalf: "M162 396 C126 350 82 320 34 304 Q98 338 162 396 Z",
    botHalf: "M162 396 C132 366 88 330 34 304 Q98 338 162 396 Z",
    midrib: "M162 396 Q98 338 38 306",
    vein: "M138 370 Q94 338 58 320",
    ox: 162,
    oy: 396,
    delay: 0.84,
    sway: "botanical-leaf-a",
  },
  {
    topHalf: "M154 636 C196 580 248 538 312 514 Q234 562 154 636 Z",
    botHalf: "M154 636 C204 596 258 552 312 514 Q234 562 154 636 Z",
    midrib: "M154 636 Q234 562 308 516",
    vein: "M186 602 Q238 560 280 534",
    ox: 154,
    oy: 636,
    delay: 0.34,
    sway: "botanical-leaf-b",
  },
  {
    topHalf: "M114 494 C78 468 42 468 12 496 Q62 478 114 494 Z",
    botHalf: "M114 494 C84 488 46 488 12 496 Q62 478 114 494 Z",
    midrib: "M114 494 Q62 478 16 495",
    ox: 114,
    oy: 494,
    delay: 0.72,
    sway: "botanical-leaf-a",
  },
];

const RIGHT_LEAVES: TwoToneLeaf[] = [
  {
    topHalf: "M278 568 C316 520 362 480 412 456 Q346 496 278 568 Z",
    botHalf: "M278 568 C310 508 356 466 412 456 Q346 496 278 568 Z",
    midrib: "M278 568 Q346 496 408 458",
    vein: "M300 538 Q342 502 384 478",
    ox: 278,
    oy: 568,
    delay: 0.45,
    sway: "botanical-leaf-b",
  },
  {
    topHalf: "M268 476 C222 430 166 400 104 390 Q186 424 268 476 Z",
    botHalf: "M268 476 C216 448 160 414 104 390 Q186 424 268 476 Z",
    midrib: "M268 476 Q186 424 108 391",
    vein: "M242 458 Q186 424 134 404",
    ox: 268,
    oy: 476,
    delay: 0.68,
    sway: "botanical-leaf-a",
  },
  {
    topHalf: "M256 382 C294 336 340 306 388 292 Q322 326 256 382 Z",
    botHalf: "M256 382 C286 352 332 316 388 292 Q322 326 256 382 Z",
    midrib: "M256 382 Q322 326 384 294",
    vein: "M282 356 Q326 324 362 308",
    ox: 256,
    oy: 382,
    delay: 0.88,
    sway: "botanical-leaf-b",
  },
  {
    topHalf: "M264 638 C222 582 170 540 106 516 Q184 564 264 638 Z",
    botHalf: "M264 638 C214 598 160 554 106 516 Q184 564 264 638 Z",
    midrib: "M264 638 Q184 564 110 518",
    vein: "M232 604 Q180 562 138 536",
    ox: 264,
    oy: 638,
    delay: 0.36,
    sway: "botanical-leaf-a",
  },
  {
    topHalf: "M306 498 C342 472 378 472 408 500 Q358 482 306 498 Z",
    botHalf: "M306 498 C336 492 374 492 408 500 Q358 482 306 498 Z",
    midrib: "M306 498 Q358 482 404 499",
    ox: 306,
    oy: 498,
    delay: 0.76,
    sway: "botanical-leaf-b",
  },
];

function TaperedCulm({
  d,
  delay,
  duration = 1.4,
  fill,
  reduced,
}: {
  d: string;
  delay: number;
  duration?: number;
  fill: string;
  reduced: boolean;
}) {
  return (
    <motion.path
      d={d}
      fill={fill}
      initial={reduced ? { opacity: 1, scaleY: 1 } : { opacity: 0.2, scaleY: 0 }}
      animate={{ opacity: 1, scaleY: 1 }}
      transition={{ duration: reduced ? 0 : duration, delay: reduced ? 0 : delay, ease: EASE }}
      style={{ transformBox: "fill-box", transformOrigin: "50% 100%" }}
    />
  );
}

export function BotanicalHeroGrowth() {
  const containerRef = useRef<HTMLDivElement>(null);
  const reduced = Boolean(useReducedMotion());
  const uid = useId().replace(/:/g, "");

  const ids = {
    stemL: `bhg-sl-${uid}`,
    stemR: `bhg-sr-${uid}`,
    leafLitL: `bhg-lll-${uid}`,
    leafShadeL: `bhg-lsl-${uid}`,
    leafLitR: `bhg-llr-${uid}`,
    leafShadeR: `bhg-lsr-${uid}`,
    grainLit: `bhg-gl-${uid}`,
    grainShade: `bhg-gs-${uid}`,
    halo: `bhg-hl-${uid}`,
    hillA: `bhg-ha-${uid}`,
    hillB: `bhg-hb-${uid}`,
  };

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });
  const driftBack = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : 18]);
  const driftFrontL = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : 34]);
  const driftFrontR = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : 42]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {/* Distant golden-hour atmospheric horizon & gently terraced agricultural ridge */}
      <svg
        viewBox="0 0 1440 240"
        preserveAspectRatio="none"
        className="absolute inset-x-0 bottom-0 h-44 w-full opacity-90 sm:h-52 lg:h-60"
      >
        <defs>
          <linearGradient id={ids.hillA} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--botanical-horizon-a)" />
            <stop offset="100%" stopColor="var(--botanical-horizon-base)" />
          </linearGradient>
          <linearGradient id={ids.hillB} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--botanical-horizon-b)" />
            <stop offset="100%" stopColor="var(--botanical-horizon-base)" />
          </linearGradient>
        </defs>
        <path d="M0 112 Q340 42 740 104 T1440 90 L1440 240 L0 240 Z" fill={`url(#${ids.hillA})`} />
        <path
          d="M0 148 Q420 96 860 142 T1440 124 L1440 240 L0 240 Z"
          fill={`url(#${ids.hillB})`}
        />
        <path
          d="M0 148 Q420 96 860 142 T1440 124"
          stroke="var(--botanical-horizon-rim)"
          strokeWidth="1"
          fill="none"
        />
      </svg>

      {/* Left volumetric wheat cluster (3-layer depth: backlit halo + soft mid-ground + crisp foreground) */}
      <motion.div
        style={{ y: driftFrontL }}
        className="absolute -left-24 bottom-0 w-[300px] opacity-55 sm:-left-16 sm:w-[350px] sm:opacity-75 lg:-left-6 lg:w-[420px] lg:opacity-95 xl:left-0"
      >
        <svg viewBox="0 0 420 680" fill="none" className="h-auto w-full overflow-visible">
          <defs>
            <radialGradient id={ids.halo} cx="0.5" cy="0.5" r="0.5">
              <stop offset="0%" stopColor="var(--botanical-halo)" stopOpacity="0.45" />
              <stop offset="55%" stopColor="var(--botanical-halo)" stopOpacity="0.12" />
              <stop offset="100%" stopColor="var(--botanical-halo)" stopOpacity="0" />
            </radialGradient>
            <linearGradient id={ids.stemL} x1="0" y1="680" x2="260" y2="140" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="var(--botanical-stem-dark)" />
              <stop offset="60%" stopColor="var(--botanical-stem)" />
              <stop offset="100%" stopColor="var(--botanical-grain)" />
            </linearGradient>
            <linearGradient id={ids.leafLitL} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="var(--botanical-leaf-lit)" />
              <stop offset="100%" stopColor="var(--botanical-leaf-mid)" />
            </linearGradient>
            <linearGradient id={ids.leafShadeL} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="var(--botanical-leaf-mid)" />
              <stop offset="100%" stopColor="var(--botanical-leaf-shade)" />
            </linearGradient>
            <linearGradient id={ids.grainLit} x1="-5" y1="-19" x2="4" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="var(--botanical-grain-hi)" />
              <stop offset="55%" stopColor="var(--botanical-grain)" />
              <stop offset="100%" stopColor="var(--botanical-grain-mid)" />
            </linearGradient>
            <linearGradient id={ids.grainShade} x1="0" y1="-19" x2="5" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="var(--botanical-grain)" />
              <stop offset="100%" stopColor="var(--botanical-grain-shadow)" />
            </linearGradient>
          </defs>

          {/* Soft golden dusk backlight behind the primary wheat ears */}
          <circle cx="212" cy="216" r="145" fill={`url(#${ids.halo})`} />

          {/* Back atmospheric silhouette stalks (subtle depth-of-field parallax) */}
          <motion.g
            style={{ y: driftBack, transformOrigin: "84px 680px", opacity: "var(--botanical-back-opacity)" }}
            className="botanical-sway-c"
          >
            <path
              d="M84 680 C74 520 62 380 46 250 C41 214 38 188 38 168"
              stroke="var(--botanical-stem)"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
            <path
              d="M190 680 C216 540 250 420 296 312 C310 278 324 252 340 226"
              stroke="var(--botanical-stem)"
              strokeWidth="2.6"
              strokeLinecap="round"
            />
            <path
              d="M39 224 C29 194 28 158 38 118 C50 156 50 192 39 224 Z"
              fill="var(--botanical-grain)"
              fillOpacity="0.48"
            />
            <path
              d="M318 274 C318 246 326 216 346 184 C346 218 336 248 318 274 Z"
              fill="var(--botanical-grain)"
              fillOpacity="0.42"
            />
          </motion.g>

          {/* Primary hero tapered culm + volumetric leaves + plump wheat ear */}
          <g className="botanical-sway-a" style={{ transformOrigin: "126px 680px" }}>
            <TaperedCulm
              d="M119 680 C128 585 138 498 152 418 C166 340 176 286 190 258 C206 226 232 184 263 147 L260 145 C228 182 200 224 183 255 C169 284 159 338 145 416 C131 496 121 583 111 680 Z"
              delay={0.04}
              duration={1.35}
              fill={`url(#${ids.stemL})`}
              reduced={reduced}
            />
            {/* Swollen stem nodes */}
            <ellipse cx="137" cy="566" rx="5.2" ry="2.6" transform="rotate(-10 137 566)" fill="var(--botanical-stem)" />
            <ellipse cx="148" cy="486" rx="4.8" ry="2.4" transform="rotate(-12 148 486)" fill="var(--botanical-stem)" />
            <ellipse cx="162" cy="396" rx="4.2" ry="2.2" transform="rotate(-14 162 396)" fill="var(--botanical-stem)" />
            {LEFT_LEAVES.map((leaf, i) => (
              <FoldedFlagLeaf
                key={i}
                leaf={leaf}
                litFill={`url(#${ids.leafLitL})`}
                shadeFill={`url(#${ids.leafShadeL})`}
                reduced={reduced}
              />
            ))}
            {LEFT_HERO_EAR.map((k, i) => (
              <PlumpWheatKernel
                key={i}
                {...k}
                fillLit={`url(#${ids.grainLit})`}
                fillShade={`url(#${ids.grainShade})`}
                reduced={reduced}
              />
            ))}
          </g>

          {/* Mid-height upright companion stalk */}
          <g className="botanical-sway-b" style={{ transformOrigin: "92px 680px" }}>
            <TaperedCulm
              d="M87 680 C95 574 104 476 112 392 C114 352 108 294 88 234 L85 235 C103 295 109 352 106 392 C98 475 88 574 80 680 Z"
              delay={0.2}
              duration={1.3}
              fill={`url(#${ids.stemL})`}
              reduced={reduced}
            />
            {LEFT_MID_EAR.map((k, i) => (
              <PlumpWheatKernel
                key={i}
                {...k}
                fillLit={`url(#${ids.grainLit})`}
                fillShade={`url(#${ids.grainShade})`}
                reduced={reduced}
              />
            ))}
          </g>

          {/* Low foreground leaning shoot for balanced fullness */}
          <g className="botanical-sway-c" style={{ transformOrigin: "152px 680px" }}>
            <TaperedCulm
              d="M148 680 C166 592 192 508 228 432 C244 398 260 374 277 348 L274 346 C256 372 239 396 222 430 C186 506 160 590 142 680 Z"
              delay={0.35}
              duration={1.2}
              fill={`url(#${ids.stemL})`}
              reduced={reduced}
            />
            {LEFT_LOW_EAR.map((k, i) => (
              <PlumpWheatKernel
                key={i}
                {...k}
                fillLit={`url(#${ids.grainLit})`}
                fillShade={`url(#${ids.grainShade})`}
                reduced={reduced}
              />
            ))}
          </g>

          {/* 3 ultra-subtle golden pollen/dew specks */}
          <circle cx="238" cy="148" r="2.1" fill="var(--botanical-dew)" className="botanical-mote" style={{ animationDuration: "8.8s" }} />
          <circle cx="148" cy="242" r="1.5" fill="var(--botanical-grain-hi)" className="botanical-mote" style={{ animationDuration: "10.6s", animationDelay: "1.9s" }} />
        </svg>
      </motion.div>

      {/* Right volumetric wheat cluster (naturally asymmetrical counterpart) */}
      <motion.div
        style={{ y: driftFrontR }}
        className="absolute -right-24 bottom-0 w-[300px] opacity-55 sm:-right-16 sm:w-[350px] sm:opacity-75 lg:-right-6 lg:w-[420px] lg:opacity-95 xl:right-0"
      >
        <svg viewBox="0 0 420 680" fill="none" className="h-auto w-full overflow-visible">
          <defs>
            <linearGradient id={ids.stemR} x1="420" y1="680" x2="160" y2="120" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="var(--botanical-stem-dark)" />
              <stop offset="60%" stopColor="var(--botanical-stem)" />
              <stop offset="100%" stopColor="var(--botanical-grain)" />
            </linearGradient>
            <linearGradient id={ids.leafLitR} x1="1" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--botanical-leaf-lit)" />
              <stop offset="100%" stopColor="var(--botanical-leaf-mid)" />
            </linearGradient>
            <linearGradient id={ids.leafShadeR} x1="1" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--botanical-leaf-mid)" />
              <stop offset="100%" stopColor="var(--botanical-leaf-shade)" />
            </linearGradient>
          </defs>

          <circle cx="204" cy="196" r="148" fill={`url(#${ids.halo})`} />

          {/* Back atmospheric silhouette stalks */}
          <motion.g
            style={{ y: driftBack, transformOrigin: "338px 680px", opacity: "var(--botanical-back-opacity)" }}
            className="botanical-sway-b"
          >
            <path
              d="M338 680 C348 524 360 384 374 258 C379 224 382 196 382 174"
              stroke="var(--botanical-stem)"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
            <path
              d="M234 680 C208 540 174 420 128 314 C112 278 98 250 82 224"
              stroke="var(--botanical-stem)"
              strokeWidth="2.6"
              strokeLinecap="round"
            />
            <path
              d="M381 228 C392 198 392 162 382 122 C370 160 370 196 381 228 Z"
              fill="var(--botanical-grain)"
              fillOpacity="0.48"
            />
            <path
              d="M104 272 C104 244 96 214 76 182 C76 216 86 246 104 272 Z"
              fill="var(--botanical-grain)"
              fillOpacity="0.42"
            />
          </motion.g>

          {/* Primary hero sweeping culm */}
          <g className="botanical-sway-c" style={{ transformOrigin: "294px 680px" }}>
            <TaperedCulm
              d="M300 680 C291 584 281 498 268 416 C255 336 244 274 230 242 C214 206 186 164 152 130 L155 128 C191 162 220 204 237 240 C252 272 263 334 276 414 C289 496 299 582 308 680 Z"
              delay={0.1}
              duration={1.38}
              fill={`url(#${ids.stemR})`}
              reduced={reduced}
            />
            <ellipse cx="280" cy="568" rx="5.2" ry="2.6" transform="rotate(10 280 568)" fill="var(--botanical-stem)" />
            <ellipse cx="268" cy="476" rx="4.8" ry="2.4" transform="rotate(12 268 476)" fill="var(--botanical-stem)" />
            <ellipse cx="256" cy="382" rx="4.2" ry="2.2" transform="rotate(14 256 382)" fill="var(--botanical-stem)" />
            {RIGHT_LEAVES.map((leaf, i) => (
              <FoldedFlagLeaf
                key={i}
                leaf={leaf}
                litFill={`url(#${ids.leafLitR})`}
                shadeFill={`url(#${ids.leafShadeR})`}
                reduced={reduced}
              />
            ))}
            {RIGHT_HERO_EAR.map((k, i) => (
              <PlumpWheatKernel
                key={i}
                {...k}
                fillLit={`url(#${ids.grainLit})`}
                fillShade={`url(#${ids.grainShade})`}
                reduced={reduced}
              />
            ))}
          </g>

          {/* Mid-height companion stalk */}
          <g className="botanical-sway-a" style={{ transformOrigin: "326px 680px" }}>
            <TaperedCulm
              d="M332 680 C324 574 316 478 308 394 C306 354 316 300 344 246 L347 248 C321 302 311 355 314 394 C322 478 331 574 339 680 Z"
              delay={0.26}
              duration={1.32}
              fill={`url(#${ids.stemR})`}
              reduced={reduced}
            />
            {RIGHT_MID_EAR.map((k, i) => (
              <PlumpWheatKernel
                key={i}
                {...k}
                fillLit={`url(#${ids.grainLit})`}
                fillShade={`url(#${ids.grainShade})`}
                reduced={reduced}
              />
            ))}
          </g>

          {/* Low foreground leaning shoot */}
          <g className="botanical-sway-b" style={{ transformOrigin: "268px 680px" }}>
            <TaperedCulm
              d="M274 680 C256 594 230 512 194 438 C178 404 162 380 144 358 L147 356 C166 378 184 402 200 436 C236 510 262 592 280 680 Z"
              delay={0.4}
              duration={1.22}
              fill={`url(#${ids.stemR})`}
              reduced={reduced}
            />
            {RIGHT_LOW_EAR.map((k, i) => (
              <PlumpWheatKernel
                key={i}
                {...k}
                fillLit={`url(#${ids.grainLit})`}
                fillShade={`url(#${ids.grainShade})`}
                reduced={reduced}
              />
            ))}
          </g>

          <circle cx="172" cy="140" r="2.0" fill="var(--botanical-grain-hi)" className="botanical-mote" style={{ animationDuration: "9.4s", animationDelay: "0.7s" }} />
          <circle cx="276" cy="240" r="1.4" fill="var(--botanical-dew)" className="botanical-mote" style={{ animationDuration: "11.2s", animationDelay: "2.4s" }} />
        </svg>
      </motion.div>
    </div>
  );
}
