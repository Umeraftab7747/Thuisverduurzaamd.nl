"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/ui/Logo";
import { getWhatsAppUrl } from "@/config/site";
import { trackWhatsAppClick } from "@/lib/analytics";
import { MessageSquare, Menu, X, ChevronRight } from "lucide-react";

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "Isolatie", href: "/#isolatie-diensten" },
    { label: "Over ons", href: "/over-ons" },
    { label: "Advies & Nieuws", href: "/advies-nieuws" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-250 ${
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-xs border-b border-subtle py-2 sm:py-2.5"
          : "bg-cream/90 backdrop-blur-xs py-3 sm:py-4 border-b border-transparent"
      }`}
    >
      <div className="container-custom flex items-center justify-between">
        {/* Brand Logo */}
        <Logo />

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8 xl:gap-10" aria-label="Hoofdnavigatie">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.label}
                href={link.href}
                className={`text-[15px] font-medium transition-colors hover:text-turf-green relative py-1 font-sans ${
                  isActive ? "text-turf-green font-semibold" : "text-carbon"
                }`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-canary rounded-full" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Action Area */}
        <div className="hidden lg:flex items-center gap-4">
          <Link href="/#woningcheck" className="btn-primary font-display">
            Doe de woningcheck
          </Link>
        </div>

        {/* Mobile Hamburger Button */}
        <div className="flex lg:hidden items-center">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2.5 text-forest hover:bg-black/5 rounded-lg focus:outline-none focus:ring-2 focus:ring-canary"
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? "Menu sluiten" : "Menu openen"}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Accessible Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-full bg-white border-b border-subtle shadow-lg animate-in slide-in-from-top-2 duration-200">
          <div className="container-custom py-6 flex flex-col gap-4">
            <nav className="flex flex-col space-y-1" aria-label="Mobiele navigatie">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="flex items-center justify-between py-3 px-3 rounded-lg text-ink hover:bg-surface font-medium text-base transition-colors"
                >
                  <span>{link.label}</span>
                  <ChevronRight className="w-4 h-4 text-muted-custom" />
                </Link>
              ))}
            </nav>

            <div className="flex flex-col gap-3 pt-4 border-t border-subtle">
              <Link href="/#woningcheck" className="btn-primary btn-primary-lg font-display">
                Doe de gratis woningcheck
              </Link>

              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsAppClick({ ctaLocation: "header" })}
                className="btn-secondary w-full font-display"
              >
                <MessageSquare className="h-5 w-5 text-whatsapp" aria-hidden="true" />
                <span>Start via WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
