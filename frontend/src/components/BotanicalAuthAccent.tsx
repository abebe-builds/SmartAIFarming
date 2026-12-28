import { useId, useMemo } from "react";
import { motion, useReducedMotion } from "motion/react";

const EASE = [0.22, 1, 0.36, 1] as const;
const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5)); // 137.508° phyllotaxis

type SeedDot = {
  cx: number;
  cy: number;
  r: number;
  tone: "inner" | "mid" | "outer";
};

function generateFibonacciSeeds(count = 116): SeedDot[] {
  const seeds: SeedDot[] = [];
  for (let i = 1; i <= count; i++) {
    const theta = i * GOLDEN_ANGLE;
    const dist = 2.62 * Math.sqrt(i);
    const ratio = i / count;
    seeds.push({
      cx: Number((Math.cos(theta) * dist).toFixed(2)),
      cy: Number((Math.sin(theta) * dist).toFixed(2)),
      r: Number((1.16 + ratio * 1.05).toFixed(2)),
      tone: ratio < 0.28 ? "inner" : ratio < 0.72 ? "mid" : "outer",
    });
  }
  return seeds;
}

type DewBead = {
  x: number;
  y: number;
  r: number;
  delay: string;
  dur: string;
};

type BroadLeaf = {
  topHalf: string;
  botHalf: string;
  midrib: string;
  veins: ReadonlyArray<string>;
  ox: number;
  oy: number;
  delay: number;
  tapClass: string;
  tapDelay: string;
  beads: ReadonlyArray<DewBead>;
};

/*
 * Coordinates framed safely inside viewBox="0 0 600 840" with preserveAspectRatio="xMaxYMax meet"
 * so 100% of the sunflower crown (centered at 420, 326, top petal ~236) stays visible on every
 * viewport height, while keeping clean breathing room away from bottom-left headline text.
 */
const SUNFLOWER_LEAVES: BroadLeaf[] = [
  // Lower-left leaf tucked neatly inside right half of the left panel
  {
    topHalf: "M466 672 C428 656 388 632 350 598 C382 594 422 598 466 672 Z",
    botHalf: "M466 672 C428 628 394 600 350 598 C382 594 422 598 466 672 Z",
    midrib: "M466 672 Q408 628 354 600",
    veins: [
      "M440 652 Q414 640 390 628",
      "M418 634 Q396 618 378 608",
      "M436 648 Q420 624 402 608",
    ],
    ox: 466,
    oy: 672,
    delay: 0.44,
    tapClass: "rain-leaf-tap-a",
    tapDelay: "1.4s",
    beads: [{ x: 406, y: 622, r: 2.3, delay: "0.8s", dur: "6.4s" }],
  },
  // Broad mid-right leaf holding collecting rain beads & releasing a gentle drop
  {
    topHalf: "M458 566 C500 532 544 504 584 490 C548 490 506 504 458 566 Z",
    botHalf: "M458 566 C498 548 546 522 584 490 C548 490 506 504 458 566 Z",
    midrib: "M458 566 Q518 520 580 492",
    veins: [
      "M484 544 Q510 518 538 504",
      "M508 528 Q532 508 556 498",
      "M488 546 Q516 532 546 516",
    ],
    ox: 458,
    oy: 566,
    delay: 0.62,
    tapClass: "rain-leaf-tap-b",
    tapDelay: "0.4s",
    beads: [
      { x: 522, y: 516, r: 2.7, delay: "0.2s", dur: "5.8s" },
      { x: 552, y: 502, r: 1.9, delay: "2.1s", dur: "6.9s" },
    ],
  },
  // Mid-left graceful leaf beneath the bloom
  {
    topHalf: "M446 474 C408 452 368 426 334 398 C366 398 408 418 446 474 Z",
    botHalf: "M446 474 C408 466 368 440 334 398 C366 398 408 418 446 474 Z",
    midrib: "M446 474 Q390 436 338 401",
    veins: [
      "M422 456 Q398 430 374 414",
      "M400 442 Q378 422 358 408",
      "M418 458 Q392 448 366 432",
    ],
    ox: 446,
    oy: 474,
    delay: 0.78,
    tapClass: "rain-leaf-tap-c",
    tapDelay: "2.2s",
    beads: [
      { x: 386, y: 430, r: 2.2, delay: "1.6s", dur: "6.2s" },
      { x: 360, y: 414, r: 1.6, delay: "3.1s", dur: "7.3s" },
    ],
  },
  // Upper-right collar leaf near the sunflower neck
  {
    topHalf: "M438 406 C468 386 498 372 524 366 C496 366 468 378 438 406 Z",
    botHalf: "M438 406 C466 398 498 384 524 366 C496 366 468 378 438 406 Z",
    midrib: "M438 406 Q480 380 520 368",
    veins: ["M462 392 Q482 378 502 372"],
    ox: 438,
    oy: 406,
    delay: 0.94,
    tapClass: "rain-leaf-tap-a",
    tapDelay: "3.0s",
    beads: [{ x: 486, y: 380, r: 1.8, delay: "0.5s", dur: "6.7s" }],
  },
];

/* Subtle diagonal falling rain streaks (calm, light spring drizzle — never stormy) */
const RAIN_DROPS = [
  { x: 256, y: -40, len: 26, dur: "3.4s", delay: "0.0s", op: 0.44, w: 1.0 },
  { x: 314, y: -60, len: 32, dur: "2.8s", delay: "1.1s", op: 0.56, w: 1.15 },
  { x: 362, y: -30, len: 22, dur: "3.9s", delay: "0.5s", op: 0.36, w: 0.9 },
  { x: 402, y: -70, len: 34, dur: "2.6s", delay: "1.9s", op: 0.58, w: 1.2 },
  { x: 438, y: -45, len: 24, dur: "3.6s", delay: "0.2s", op: 0.42, w: 0.95 },
  { x: 478, y: -55, len: 30, dur: "3.0s", delay: "2.3s", op: 0.54, w: 1.1 },
  { x: 518, y: -35, len: 28, dur: "3.3s", delay: "0.8s", op: 0.48, w: 1.0 },
  { x: 554, y: -65, len: 20, dur: "4.2s", delay: "1.5s", op: 0.34, w: 0.85 },
  { x: 284, y: -50, len: 19, dur: "4.1s", delay: "2.7s", op: 0.32, w: 0.85 },
  { x: 340, y: -42, len: 28, dur: "3.1s", delay: "3.0s", op: 0.48, w: 1.05 },
  { x: 462, y: -68, len: 32, dur: "2.9s", delay: "3.4s", op: 0.52, w: 1.1 },
  { x: 500, y: -48, len: 22, dur: "3.8s", delay: "2.0s", op: 0.38, w: 0.9 },
  { x: 576, y: -52, len: 26, dur: "3.5s", delay: "0.4s", op: 0.4, w: 0.95 },
  { x: 382, y: -36, len: 21, dur: "4.0s", delay: "2.5s", op: 0.36, w: 0.9 },
] as const;

function LeafUnit({
  leaf,
  litFill,
  shadeFill,
  reduced,
}: {
  leaf: BroadLeaf;
  litFill: string;
  shadeFill: string;
  reduced: boolean;
}) {
  return (
    <motion.g
      initial={reduced ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.28 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: reduced ? 0 : 1.0, delay: reduced ? 0 : leaf.delay, ease: EASE }}
      style={{ transformBox: "view-box", transformOrigin: `${leaf.ox}px ${leaf.oy}px` }}
    >
      {/* Gentle spring-tap flex whenever a light drop kisses the leaf */}
      <g
        className={reduced ? "" : leaf.tapClass}
        style={{
          transformBox: "view-box",
          transformOrigin: `${leaf.ox}px ${leaf.oy}px`,
          animationDelay: leaf.tapDelay,
        }}
      >
        <path d={leaf.botHalf} fill={shadeFill} />
        <path d={leaf.topHalf} fill={litFill} />
        <path
          d={leaf.midrib}
          stroke="var(--botanical-vein)"
          strokeOpacity="0.82"
          strokeWidth="1.05"
          strokeLinecap="round"
          fill="none"
        />
        <g
          stroke="var(--botanical-vein)"
          strokeOpacity="0.34"
          strokeWidth="0.65"
          strokeLinecap="round"
          fill="none"
        >
          {leaf.veins.map((v, i) => (
            <path key={i} d={v} />
          ))}
        </g>

        {/* Collecting translucent rain droplets resting on the leaf */}
        {leaf.beads.map((b, idx) => (
          <g key={idx} transform={`translate(${b.x} ${b.y})`}>
            <g
              className={reduced ? "" : "rain-bead-swell"}
              style={{
                transformOrigin: "0px 0px",
                animationDelay: b.delay,
                animationDuration: b.dur,
              }}
            >
              <ellipse cx="0.5" cy={b.r * 0.78} rx={b.r * 1.15} ry={b.r * 0.55} fill="var(--auth-dew-shadow)" />
              <circle cx="0" cy="0" r={b.r} fill="var(--botanical-dew)" fillOpacity="0.72" />
              <circle cx={-b.r * 0.34} cy={-b.r * 0.36} r={b.r * 0.36} fill="#FFFFFF" fillOpacity="0.92" />
            </g>
          </g>
        ))}
      </g>
    </motion.g>
  );
}

/**
 * Full-Body Golden-Hour Sunflower + Delicate Cinematic Rainfall
 * Uses preserveAspectRatio="xMaxYMax meet" so the entire crown, Fibonacci disc,
 * stem, leaves, companion bud, and gentle falling rain are cleanly visible on
 * every screen height — matching the exact Home page color palette.
 */
export function BotanicalAuthAccent() {
  const reduced = Boolean(useReducedMotion());
  const uid = useId().replace(/:/g, "");
  const seeds = useMemo(() => generateFibonacciSeeds(116), []);
  const backPetals = useMemo(() => Array.from({ length: 18 }, (_, i) => i * 20 + 10), []);
  const frontPetals = useMemo(() => Array.from({ length: 18 }, (_, i) => i * 20), []);

  const ids = {
    halo: `sf-h-${uid}`,
    stem: `sf-s-${uid}`,
    leafLit: `sf-ll-${uid}`,
    leafShade: `sf-ls-${uid}`,
    petalFront: `sf-pf-${uid}`,
    petalBack: `sf-pb-${uid}`,
    disc: `sf-d-${uid}`,
    hillA: `sf-ha-${uid}`,
    hillB: `sf-hb-${uid}`,
    rainGrad: `sf-rg-${uid}`,
  };

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden select-none">
      {/* Shared gentle horizon ridge uniting both Left & Right panels */}
      <svg
        viewBox="0 0 1440 200"
        preserveAspectRatio="none"
        className="absolute inset-x-0 bottom-0 h-32 w-full opacity-82 lg:h-40"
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
        <path d="M0 112 Q360 54 760 108 T1440 94 L1440 200 L0 200 Z" fill={`url(#${ids.hillA})`} />
        <path d="M0 146 Q420 102 880 138 T1440 124 L1440 200 L0 200 Z" fill={`url(#${ids.hillB})`} />
        <path
          d="M0 146 Q420 102 880 138 T1440 124"
          stroke="var(--botanical-horizon-rim)"
          strokeWidth="1"
          fill="none"
        />
      </svg>

      {/* Full-body Sunflower, Bud, Leaves, and Delicate Rainfall inside the left panel */}
      <svg
        viewBox="0 0 600 840"
        preserveAspectRatio="xMaxYMax meet"
        fill="none"
        className="absolute inset-y-0 left-0 hidden h-full w-1/2 overflow-visible lg:block"
      >
        <defs>
          <radialGradient id={ids.halo} cx="0.5" cy="0.5" r="0.5">
            <stop offset="0%" stopColor="var(--botanical-halo)" stopOpacity="0.44" />
            <stop offset="52%" stopColor="var(--botanical-halo)" stopOpacity="0.12" />
            <stop offset="100%" stopColor="var(--botanical-halo)" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={ids.stem} x1="470" y1="840" x2="420" y2="300" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="var(--botanical-stem-dark)" />
            <stop offset="58%" stopColor="var(--botanical-stem)" />
            <stop offset="100%" stopColor="var(--botanical-leaf-lit)" />
          </linearGradient>
          <linearGradient id={ids.leafLit} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="var(--botanical-leaf-lit)" />
            <stop offset="100%" stopColor="var(--botanical-leaf-mid)" />
          </linearGradient>
          <linearGradient id={ids.leafShade} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="var(--botanical-leaf-mid)" />
            <stop offset="100%" stopColor="var(--botanical-leaf-shade)" />
          </linearGradient>
          <linearGradient id={ids.petalFront} x1="0" y1="-24" x2="0" y2="-86" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="var(--botanical-grain-mid)" />
            <stop offset="38%" stopColor="var(--botanical-grain)" />
            <stop offset="100%" stopColor="var(--botanical-grain-hi)" />
          </linearGradient>
          <linearGradient id={ids.petalBack} x1="0" y1="-22" x2="0" y2="-80" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="var(--botanical-grain-shadow)" />
            <stop offset="55%" stopColor="var(--botanical-grain-mid)" />
            <stop offset="100%" stopColor="var(--botanical-grain)" />
          </linearGradient>
          <radialGradient id={ids.disc} cx="0.46" cy="0.42" r="0.58">
            <stop offset="0%" stopColor="#2E1C07" />
            <stop offset="52%" stopColor="var(--botanical-grain-shadow)" />
            <stop offset="88%" stopColor="var(--botanical-grain-mid)" />
            <stop offset="100%" stopColor="var(--botanical-grain)" />
          </radialGradient>
          <linearGradient id={ids.rainGrad} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--botanical-dew)" stopOpacity="0" />
            <stop offset="70%" stopColor="var(--botanical-dew)" stopOpacity="0.62" />
            <stop offset="100%" stopColor="var(--botanical-dew)" stopOpacity="0.95" />
          </linearGradient>
        </defs>

        {/* Subtle golden backlight behind the full sunflower head */}
        <circle cx="420" cy="326" r="168" fill={`url(#${ids.halo})`} />

        {/* Back layer of gentle falling drizzle behind the flower */}
        {!reduced && (
          <g className="rain-layer">
            {RAIN_DROPS.slice(0, 8).map((d, i) => (
              <line
                key={`rb-${i}`}
                x1={d.x}
                y1={d.y}
                x2={d.x - d.len * 0.14}
                y2={d.y + d.len}
                stroke={`url(#${ids.rainGrad})`}
                strokeWidth={d.w}
                strokeLinecap="round"
                opacity={d.op * 0.72}
                className="rain-streak"
                style={{ animationDuration: d.dur, animationDelay: d.delay }}
              />
            ))}
          </g>
        )}

        {/* Companion rising young bud */}
        <g className="botanical-sway-b" style={{ transformOrigin: "506px 840px" }}>
          <motion.path
            d="M510 840 C516 748 524 662 530 584 C534 532 538 484 550 442 L545 440 C533 482 528 530 524 582 C518 660 510 746 504 840 Z"
            fill={`url(#${ids.stem})`}
            initial={reduced ? { opacity: 1, scaleY: 1 } : { opacity: 0.2, scaleY: 0 }}
            animate={{ opacity: 1, scaleY: 1 }}
            transition={{ duration: reduced ? 0 : 1.3, delay: reduced ? 0 : 0.22, ease: EASE }}
            style={{ transformBox: "fill-box", transformOrigin: "50% 100%" }}
          />
          <g transform="translate(548 438) rotate(13)">
            <motion.g
              initial={reduced ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.3 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: reduced ? 0 : 0.85, delay: reduced ? 0 : 1.02, ease: EASE }}
              style={{ transformOrigin: "0px 0px" }}
            >
              <path d="M-10 -5 C-7 -25 -2 -34 0 -41 C2 -34 7 -25 10 -5 Z" fill={`url(#${ids.petalFront})`} />
              <path d="M-5 -5 C-11 -20 -11 -29 -8 -36 C-2 -27 0 -16 -2 -5 Z" fill={`url(#${ids.petalBack})`} />
              <path d="M0 4 C-16 -2 -23 -15 -18 -29 C-11 -18 -5 -9 0 4 Z" fill={`url(#${ids.leafShade})`} />
              <path d="M0 4 C16 -2 23 -15 18 -29 C11 -18 5 -9 0 4 Z" fill={`url(#${ids.leafLit})`} />
              <path d="M0 5 C-11 -4 -12 -18 0 -27 C12 -18 11 -4 0 5 Z" fill="var(--botanical-leaf-mid)" />
            </motion.g>
          </g>
        </g>

        {/* Primary tapered sunflower stem + broad leaves + full visible crown */}
        <g className="botanical-sway-a" style={{ transformOrigin: "476px 840px" }}>
          <motion.path
            d="M482 840 C476 734 468 638 460 546 C452 464 442 396 424 334 L415 336 C433 398 442 466 450 548 C458 640 465 736 471 840 Z"
            fill={`url(#${ids.stem})`}
            initial={reduced ? { opacity: 1, scaleY: 1 } : { opacity: 0.2, scaleY: 0 }}
            animate={{ opacity: 1, scaleY: 1 }}
            transition={{ duration: reduced ? 0 : 1.35, delay: reduced ? 0 : 0.05, ease: EASE }}
            style={{ transformBox: "fill-box", transformOrigin: "50% 100%" }}
          />

          {SUNFLOWER_LEAVES.map((leaf, i) => (
            <LeafUnit
              key={i}
              leaf={leaf}
              litFill={`url(#${ids.leafLit})`}
              shadeFill={`url(#${ids.leafShade})`}
              reduced={reduced}
            />
          ))}

          {/* Complete visible Fibonacci sunflower crown centered at (420, 326) */}
          <g transform="translate(420 326) rotate(-10)">
            <motion.g
              initial={reduced ? { opacity: 1, scale: 1, rotate: 0 } : { opacity: 0, scale: 0.2, rotate: -18 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: reduced ? 0 : 1.2, delay: reduced ? 0 : 0.86, ease: EASE }}
              style={{ transformOrigin: "0px 0px" }}
            >
              <g className={reduced ? "" : "sunflower-crown-breathe"} style={{ transformOrigin: "0px 0px" }}>
                {backPetals.map((deg) => (
                  <g key={`bp-${deg}`} transform={`rotate(${deg})`}>
                    <path d="M0 -22 C-8.5 -40 -10 -63 0 -79 C10 -63 8.5 -40 0 -22 Z" fill={`url(#${ids.petalBack})`} />
                  </g>
                ))}
                {frontPetals.map((deg) => (
                  <g key={`fp-${deg}`} transform={`rotate(${deg})`}>
                    <path d="M0 -24 C-9.5 -42 -11.5 -66 0 -85 C11.5 -66 9.5 -42 0 -24 Z" fill={`url(#${ids.petalFront})`} />
                    <path
                      d="M0 -28 L0 -77"
                      stroke="var(--botanical-grain-hi)"
                      strokeOpacity="0.48"
                      strokeWidth="0.65"
                      strokeLinecap="round"
                    />
                  </g>
                ))}
                <circle cx="0" cy="0" r="32" fill={`url(#${ids.disc})`} />
                <circle cx="0" cy="0" r="32" stroke="var(--botanical-grain)" strokeOpacity="0.32" strokeWidth="1.1" />
                {seeds.map((s, i) => (
                  <circle
                    key={i}
                    cx={s.cx}
                    cy={s.cy}
                    r={s.r}
                    fill={
                      s.tone === "inner"
                        ? "#1E1204"
                        : s.tone === "mid"
                          ? "var(--botanical-grain-shadow)"
                          : "var(--botanical-grain)"
                    }
                    fillOpacity={s.tone === "outer" ? 0.78 : s.tone === "mid" ? 0.82 : 0.9}
                  />
                ))}
              </g>
            </motion.g>
          </g>
        </g>

        {/* Foreground falling drizzle (soft cinematic depth-of-field) */}
        {!reduced && (
          <g className="rain-layer">
            {RAIN_DROPS.slice(8).map((d, i) => (
              <line
                key={`rf-${i}`}
                x1={d.x}
                y1={d.y}
                x2={d.x - d.len * 0.14}
                y2={d.y + d.len}
                stroke={`url(#${ids.rainGrad})`}
                strokeWidth={d.w}
                strokeLinecap="round"
                opacity={d.op}
                className="rain-streak"
                style={{ animationDuration: d.dur, animationDelay: d.delay }}
              />
            ))}
          </g>
        )}

        {/* Teardrop gently slipping off the broad right leaf tip */}
        {!reduced && (
          <g className="sunflower-dew-drop">
            <path
              d="M582 494 C578.5 500.5 578.5 505 582 507 C585.5 505 585.5 500.5 582 494 Z"
              fill="var(--botanical-dew)"
              fillOpacity="0.78"
            />
            <circle cx="580.9" cy="501.8" r="0.85" fill="#FFFFFF" fillOpacity="0.92" />
          </g>
        )}

        {/* Subtle elliptical surface ripples where soft raindrops kiss the horizon */}
        {!reduced && (
          <g stroke="var(--botanical-dew)" fill="none" strokeWidth="1">
            <ellipse
              cx="362"
              cy="804"
              rx="18"
              ry="4.5"
              className="rain-ripple"
              style={{ transformBox: "fill-box", transformOrigin: "center", animationDuration: "4.4s", animationDelay: "0.9s" }}
            />
            <ellipse
              cx="536"
              cy="796"
              rx="16"
              ry="4"
              className="rain-ripple"
              style={{ transformBox: "fill-box", transformOrigin: "center", animationDuration: "5.2s", animationDelay: "2.4s" }}
            />
          </g>
        )}
      </svg>
    </div>
  );
}
