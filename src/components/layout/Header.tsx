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
          ? "bg-white/95 backdrop-blur-md shadow-xs border-b border-[#e2e8e3] py-2 sm:py-2.5"
          : "bg-[#faf9f5]/90 backdrop-blur-xs py-3 sm:py-4 border-b border-transparent"
      }`}
    >
      <div className="container-custom flex items-center justify-between">
        {/* Brand Logo */}
        <Logo />

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8" aria-label="Hoofdnavigatie">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.label}
                href={link.href}
                className={`text-[15px] font-medium transition-colors hover:text-[#1b633f] relative py-1 ${
                  isActive ? "text-[#1b633f] font-semibold" : "text-[#0c1a13]"
                }`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#84cc16] rounded-full" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Action Area */}
        <div className="hidden lg:flex items-center gap-4">
          <Link
            href="/#woningcheck"
            className="inline-flex items-center justify-center bg-[#0d2b1d] hover:bg-[#16402c] text-white text-[14px] font-semibold px-4 py-2.5 rounded-lg transition-all duration-200 shadow-xs hover:shadow-sm"
          >
            Doe de woningcheck
          </Link>
        </div>

        {/* Mobile Hamburger Button */}
        <div className="flex lg:hidden items-center">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2.5 text-[#0d2b1d] hover:bg-black/5 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#84cc16]"
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? "Menu sluiten" : "Menu openen"}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Accessible Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-full bg-white border-b border-[#e2e8e3] shadow-lg animate-in slide-in-from-top-2 duration-200">
          <div className="container-custom py-6 flex flex-col gap-4">
            <nav className="flex flex-col space-y-1" aria-label="Mobiele navigatie">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="flex items-center justify-between py-3 px-3 rounded-lg text-[#0c1a13] hover:bg-[#f3f6f3] font-medium text-base transition-colors"
                >
                  <span>{link.label}</span>
                  <ChevronRight className="w-4 h-4 text-[#4a5c53]" />
                </Link>
              ))}
            </nav>

            <div className="pt-4 border-t border-[#e2e8e3] flex flex-col gap-3">
              <Link
                href="/#woningcheck"
                className="w-full text-center py-3 px-4 bg-[#f3f6f3] hover:bg-[#e2e8e3] text-[#0d2b1d] font-semibold rounded-lg text-sm transition-colors"
              >
                Doe de gratis woningcheck
              </Link>
              
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsAppClick({ ctaLocation: "header" })}
                className="w-full flex items-center justify-center gap-2 bg-[#0d2b1d] hover:bg-[#16402c] text-white py-3 px-4 rounded-lg font-semibold text-sm transition-colors shadow-xs"
              >
                <MessageSquare className="w-4 h-4 text-[#84cc16]" />
                <span>Start via WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
