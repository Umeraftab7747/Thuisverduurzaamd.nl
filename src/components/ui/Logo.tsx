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
      className={`inline-flex items-center gap-2.5 group focus:outline-none sm:gap-3 ${className}`}
      aria-label="Thuis Verduurzaamd - Home"
    >
      <span className="relative h-11 w-11 shrink-0 overflow-hidden rounded-xl sm:h-12 sm:w-12 md:h-14 md:w-14">
        <Image
          src={isLight ? "/branding/logo-dark.jpg" : "/branding/logo-mark.jpg"}
          alt=""
          fill
          priority
          className="object-cover"
          sizes="56px"
        />
      </span>
      <span
        className={`font-display text-[0.95rem] font-bold leading-tight tracking-tight sm:text-base md:text-lg ${
          isLight ? "text-white" : "text-forest"
        }`}
      >
        Thuis Verduurzaamd
      </span>
    </Link>
  );
};
