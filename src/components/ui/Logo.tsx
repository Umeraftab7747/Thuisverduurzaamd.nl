import React from "react";
import Link from "next/link";

interface LogoProps {
  className?: string;
  variant?: "default" | "light";
}

export const Logo: React.FC<LogoProps> = ({ className = "", variant = "default" }) => {
  const isLight = variant === "light";
  const primaryTextColor = isLight ? "#ffffff" : "#0d2b1d";
  const taglineColor = isLight ? "#d1fae5" : "#4a5c53";
  const leafColor1 = "#84cc16"; // fresh lime
  const leafColor2 = isLight ? "#a3e635" : "#1b633f"; // confident green / light lime

  return (
    <Link
      href="/"
      className={`inline-flex items-center gap-3.5 group focus:outline-none ${className}`}
      aria-label="Thuisverduurzaamd - Home"
    >
      {/* Precision architectural circular emblem */}
      <div className="relative w-10 h-10 flex-shrink-0 flex items-center justify-center">
        <svg
          viewBox="0 0 48 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full transform transition-transform duration-300 group-hover:scale-105"
        >
          {/* Subtle circular sustainability orbit */}
          <circle
            cx="24"
            cy="24"
            r="22"
            stroke={isLight ? "rgba(255,255,255,0.25)" : "rgba(27,99,63,0.2)"}
            strokeWidth="2"
            strokeDasharray="4 2"
          />
          
          {/* Stylized gabled home silhouette */}
          <path
            d="M14 26V36C14 37.1 14.9 38 16 38H32C33.1 38 34 37.1 34 36V26"
            stroke={isLight ? "#ffffff" : "#0d2b1d"}
            strokeWidth="2.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M10 22L24 10L38 22"
            stroke={isLight ? "#ffffff" : "#0d2b1d"}
            strokeWidth="2.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          
          {/* Organic sustainability leaf leaf accents inside home */}
          <path
            d="M24 18C24 18 20 22 20 26C20 28.2 21.8 30 24 30C26.2 30 28 28.2 28 26C28 22 24 18 24 18Z"
            fill={leafColor1}
          />
          <path
            d="M24 24C24 24 22 26 22 28C22 29.1 22.9 30 24 30C25.1 30 26 29.1 26 28C26 26 24 24 24 24Z"
            fill={leafColor2}
          />
        </svg>
      </div>

      <div className="flex flex-col">
        <span
          className="font-bold text-xl tracking-tight transition-colors duration-150 leading-tight"
          style={{ color: primaryTextColor }}
        >
          Thuisverduurzaamd
        </span>
        <span
          className="text-[11px] font-medium tracking-wide uppercase"
          style={{ color: taglineColor }}
        >
          Slimmer Wonen, Beter Leven.
        </span>
      </div>
    </Link>
  );
};
