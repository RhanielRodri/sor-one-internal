type SorLogoProps = {
  variant?: "horizontal" | "mark" | "core" | "loading";
  className?: string;
};

const displayFamily = "var(--font-manrope), var(--font-inter), sans-serif";

function SorMark({
  className,
  ariaLabel = "SOR ONE",
}: {
  className?: string;
  ariaLabel?: string;
}) {
  return (
    <svg
      className={className}
      width="32"
      height="32"
      viewBox="0 0 128 128"
      fill="none"
      role="img"
      aria-label={ariaLabel}
    >
      <rect
        x="2"
        y="2"
        width="124"
        height="124"
        rx="28"
        fill="#0A0E12"
        stroke="#C9A86A"
        strokeWidth="3"
        strokeOpacity="0.55"
      />
      <text
        x="24"
        y="78"
        fontFamily="'Manrope','Inter',system-ui,sans-serif"
        fontSize="48"
        fontWeight="800"
        letterSpacing="-2"
        fill="#F2F0EB"
      >
        S
      </text>
      <rect
        x="61"
        y="42"
        width="3"
        height="36"
        rx="1.5"
        fill="#C9A86A"
        opacity="0.65"
      />
      <text
        x="73"
        y="78"
        fontFamily="'Manrope','Inter',system-ui,sans-serif"
        fontSize="48"
        fontWeight="800"
        letterSpacing="-1.5"
        fill="#C9A86A"
      >
        1
      </text>
      <rect x="24" y="94" width="80" height="5" rx="2.5" fill="#C9A86A" />
    </svg>
  );
}

export function SorLogo({
  variant = "horizontal",
  className,
}: SorLogoProps) {
  if (variant === "mark" || variant === "core") {
    return (
      <SorMark
        className={className}
        ariaLabel={variant === "mark" ? "SOR ONE Mark" : "SOR ONE"}
      />
    );
  }

  if (variant === "loading") {
    return (
      <svg
        className={className}
        width="48"
        height="48"
        viewBox="0 0 96 96"
        fill="none"
        role="img"
        aria-label="SOR ONE carregando"
      >
        <g
          className="motion-safe:animate-[spin_4s_linear_infinite]"
          style={{ transformOrigin: "48px 48px" }}
        >
          <circle cx="48" cy="48" r="28" fill="#0A0E12" />
          <path
            d="M48 20 A28 28 0 0 1 76 48"
            fill="none"
            stroke="#C9A86A"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <path
            d="M76 48 A28 28 0 0 1 20 48"
            fill="none"
            stroke="#C9A86A"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.22"
          />
          <circle cx="48" cy="20" r="3.5" fill="#F2F0EB" />
        </g>
        <rect x="46.5" y="38" width="3" height="20" rx="1.5" fill="#C9A86A" />
      </svg>
    );
  }

  return (
    <div
      className={className ? `inline-flex flex-col ${className}` : "inline-flex flex-col"}
      aria-label="SOR ONE — Soluções Digitais"
    >
      <div
        style={{ fontFamily: displayFamily }}
        className="flex items-center gap-2 leading-none"
      >
        <span className="text-[22px] font-extrabold tracking-[-0.04em] text-[#F2F0EB]">
          SOR
        </span>
        <span
          aria-hidden="true"
          className="h-[17px] w-[1.5px] shrink-0 rounded-full bg-[#C9A86A]/60"
        />
        <span className="text-[22px] font-extrabold tracking-[-0.02em] text-[#C9A86A]">
          ONE
        </span>
      </div>
      <div className="mt-1.5 flex items-center gap-2">
        <span
          aria-hidden="true"
          className="h-[2px] w-6 shrink-0 rounded-full bg-[#C9A86A]"
        />
        <span className="whitespace-nowrap text-[8px] font-semibold uppercase tracking-[0.24em] text-[#8C97A4]">
          Soluções Digitais
        </span>
      </div>
    </div>
  );
}
