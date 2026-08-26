import React from "react";
import Link from "next/link";
import Image from "next/image";

interface LogoProps {
  className?: string;
  variant?: "default" | "light";
}

export const Logo: React.FC<LogoProps> = ({ className = "", variant = "default" }) => {
  const isLight = variant === "light";

  return (
    <Link
      href="/"
      className={`inline-flex items-center gap-3 group focus:outline-none ${className}`}
      aria-label="Thuisverduurzaamd - Home"
    >
      <div className="relative h-10 w-auto flex items-center">
        <Image
          src="/Logo/Opera Snapshot_2026-08-27_041613_drive.google.com.png"
          alt="Thuisverduurzaamd Logo"
          width={190}
          height={48}
          priority
          className={`h-9 md:h-10 w-auto object-contain transition-transform duration-200 group-hover:scale-[1.02] ${
            isLight ? "brightness-0 invert drop-shadow-xs" : ""
          }`}
        />
      </div>
    </Link>
  );
};
