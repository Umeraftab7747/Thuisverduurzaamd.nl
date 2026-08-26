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
      className={`inline-flex items-center group focus:outline-none ${className}`}
      aria-label="Thuisverduurzaamd - Home"
    >
      <div className="relative h-14 sm:h-16 md:h-18 w-56 sm:w-64 md:w-72 flex items-center">
        <Image
          src="/Logo/Opera Snapshot_2026-08-27_041613_drive.google.com.png"
          alt="Thuisverduurzaamd Logo"
          fill
          priority
          className={`object-contain object-left transition-transform duration-200 group-hover:scale-[1.02] ${
            isLight ? "brightness-0 invert drop-shadow-xs" : ""
          }`}
          sizes="(max-width: 640px) 224px, (max-width: 768px) 256px, 288px"
        />
      </div>
    </Link>
  );
};
