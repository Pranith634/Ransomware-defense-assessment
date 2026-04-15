"use client";

import { useState, useEffect } from "react";
import { Shield, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface HeaderProps {
  onStartAssessment: () => void;
  isLoggedIn?: boolean;
  onLogout?: () => void;
  onAdminClick?: () => void;
  userEmail?: string | null;
}

export function Header({ onStartAssessment, isLoggedIn, onLogout, onAdminClick, userEmail }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Features", href: "#features" },
    { name: "How It Works", href: "#how-it-works" },
    { name: "Methodology", href: "#methodology" },
  ];

  return (
    <header
      className={cn(
        "fixed top-0 z-50 w-full transition-all duration-300",
        isScrolled
          ? "bg-[#0b1437]/80 backdrop-blur-xl border-b border-white/5 py-3"
          : "bg-transparent py-5"
      )}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2 cursor-pointer group">
            <div className="h-9 w-9 rounded-lg bg-gradient-to-br from-[#4318ff] to-[#0075ff] flex items-center justify-center shadow-lg shadow-[#4318ff]/20 group-hover:scale-105 transition-transform">
              <Shield className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-bold text-white tracking-tight">
              Ransom<span className="text-[#0075ff]">Aware</span>
            </span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-[#a3aed0] hover:text-[#0075ff] transition-colors"
                onClick={(e) => {
                   // Ensure hash links don't trigger navigation if they don't exist
                   const el = document.querySelector(link.href);
                   if (!el) e.preventDefault();
                }}
              >
                {link.name}
              </a>
            ))}
            {isLoggedIn ? (
              <div className="flex items-center gap-4">
                {userEmail === "admin@ransomaware.com" && (
                  <Button
                    onClick={onAdminClick}
                    variant="ghost"
                    className="text-[#a3aed0] hover:text-white hover:bg-white/5 font-bold px-4 h-10 rounded-xl"
                  >
                    Admin Dashboard
                  </Button>
                )}
                <Button
                  onClick={onLogout}
                  variant="outline"
                  className="border-white/10 text-white hover:bg-white/5 bg-white/5 backdrop-blur-sm font-bold px-6 h-10 rounded-xl"
                >
                  Logout
                </Button>
              </div>
            ) : (
              <Button
                onClick={onStartAssessment}
                className="bg-[#4318ff] hover:bg-[#3311db] text-white font-bold px-6 h-10 rounded-xl shadow-lg shadow-[#4318ff]/20 transition-all active:scale-95"
              >
                Sign In
              </Button>
            )}
          </nav>

          {/* Mobile Toggle */}
          <button className="md:hidden text-white" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-[#0b1437] border-b border-white/5 py-6 px-4 animate-in fade-in slide-in-from-top-4">
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-lg font-medium text-[#a3aed0] hover:text-white"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
            {isLoggedIn ? (
              <Button 
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onLogout?.();
                }}
                variant="outline"
                className="w-full border-white/10 text-white font-bold h-12 rounded-xl"
              >
                Logout
              </Button>
            ) : (
              <Button 
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onStartAssessment();
                }}
                className="w-full bg-[#4318ff] text-white font-bold h-12 rounded-xl"
              >
                Sign In
              </Button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
