import { useId } from "react";

export function BrandMark({
  className = "h-8 w-8",
}: {
  className?: string;
}) {
  const uid = useId().replace(/:/g, "");
  const bg = `saf-bg-${uid}`;
  const aura = `saf-aura-${uid}`;
  const wingL = `saf-wl-${uid}`;
  const wingR = `saf-wr-${uid}`;
  const core = `saf-cr-${uid}`;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={`${className} shrink-0 drop-shadow-[0_6px_18px_rgba(227,176,75,0.28)]`}
    >
      <defs>
        <linearGradient id={bg} x1="8" y1="4" x2="56" y2="60" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1E355B" />
          <stop offset="52%" stopColor="#0F1C33" />
          <stop offset="100%" stopColor="#070D1A" />
        </linearGradient>
        <radialGradient id={aura} cx="32" cy="21" r="27" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E8BC5A" stopOpacity="0.34" />
          <stop offset="65%" stopColor="#55B3E0" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#55B3E0" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={wingL} x1="14" y1="18" x2="32" y2="44" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FDE8A0" />
          <stop offset="100%" stopColor="#D49A30" />
        </linearGradient>
        <linearGradient id={wingR} x1="50" y1="18" x2="32" y2="44" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E8BE5E" />
          <stop offset="100%" stopColor="#B07A1C" />
        </linearGradient>
        <linearGradient id={core} x1="27" y1="9" x2="37" y2="28" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E8FAFF" />
          <stop offset="50%" stopColor="#6DC7EE" />
          <stop offset="100%" stopColor="#2B86B8" />
        </linearGradient>
      </defs>

      <rect x="2" y="2" width="60" height="60" rx="16" fill={`url(#${bg})`} />
      <rect x="2" y="2" width="60" height="60" rx="16" fill={`url(#${aura})`} />
      <rect
        x="2.75"
        y="2.75"
        width="58.5"
        height="58.5"
        rx="15.25"
        stroke="rgba(245,220,150,0.28)"
        strokeWidth="1.5"
      />
      <path d="M32 45 C23.5 41 12.5 32.5 13.5 19 C24 20 30 27.5 32 45 Z" fill={`url(#${wingL})`} />
      <path d="M32 45 C40.5 41 51.5 32.5 50.5 19 C40 20 34 27.5 32 45 Z" fill={`url(#${wingR})`} />
      <path
        d="M32 27.5 V45.5"
        stroke="#FFF4D2"
        strokeOpacity="0.65"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path d="M32 9.5 L37.8 19 L32 28.5 L26.2 19 Z" fill={`url(#${core})`} />
      <path d="M32 14 L34.6 19 L32 24 L29.4 19 Z" fill="#FFFFFF" fillOpacity="0.62" />
      <path
        d="M18.5 47.5 Q32 41.5 45.5 47.5"
        stroke="#79CEF2"
        strokeOpacity="0.88"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M24 52.8 Q32 48.6 40 52.8"
        stroke="#F0CA6C"
        strokeOpacity="0.88"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Brand({
  size = "md",
  onDark = false,
}: {
  size?: "sm" | "md" | "lg";
  onDark?: boolean;
}) {
  const text = size === "lg" ? "text-2xl" : size === "sm" ? "text-base" : "text-lg";
  const icon = size === "lg" ? "h-10 w-10" : size === "sm" ? "h-7 w-7" : "h-9 w-9";
  return (
    <div className="flex items-center gap-2.5">
      <BrandMark className={icon} />
      <div className="flex flex-col leading-none">
        <span
          className={`${text} font-display font-semibold tracking-[-0.02em] ${
            onDark ? "text-[#F5F3EC]" : "text-foreground"
          }`}
        >
          Smart
          <span
            className={
              onDark
                ? "mx-[1.5px] bg-gradient-to-r from-[#F4D27C] to-[#6DC7EE] bg-clip-text text-transparent"
                : "mx-[1.5px] text-gradient"
            }
          >
            AI
          </span>
          Farming
        </span>
      </div>
    </div>
  );
}
