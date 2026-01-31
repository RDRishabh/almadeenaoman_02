"use client";

import { useEffect, useState } from "react";
import {
  Menu,
  X,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import Link from "next/link";

const SERVICES = [
  { label: "Construction Services", href: "/services/construction-services" },
  { label: "Engineering Support", href: "/services/engineering-support" },
  { label: "Staffing Solutions", href: "/services/staffing-solutions" },
  { label: "Trading Services", href: "/services/trading-services" },
  { label: "JV Association", href: "/services/jv-association" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#0B0D10]/95 backdrop-blur-xl border-b border-white/5 py-4"
          : "bg-transparent py-8"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* LOGO */}
        <Link href="/" className="flex items-center gap-3 z-50">
          {/* Logo Image */}
          <img
            src="/logo.png"
            alt="Al Madeena Logo"
            className="h-14 w-auto object-contain"
          />

          {/* Text Fallback / Branding */}
          {/* <div className="flex flex-col leading-none">
            <span className="text-xl font-playfair font-bold text-[#F6F1E8] tracking-wide">
              AL MADEENA
            </span>
            <span className="text-[0.6rem] font-manrope text-[#C8A96A] tracking-[0.3em] uppercase">
              Construction & Trading
            </span>
          </div> */}
        </Link>

        {/* DESKTOP NAV */}
        <div className="hidden md:flex items-center space-x-10">
          <Link
            href="/about"
            className="text-sm font-manrope text-[#F6F1E8]/80 hover:text-[#C8A96A] transition"
          >
            About
          </Link>

          {/* SERVICES DROPDOWN */}
          <div
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button className="flex items-center gap-1 text-sm font-manrope text-[#F6F1E8]/80 hover:text-[#C8A96A] transition">
              Services
              <ChevronDown size={14} />
            </button>

            {servicesOpen && (
              <div className="absolute top-full left-0 mt-4 w-64 bg-[#13161C] border border-white/5 rounded-xl shadow-xl overflow-hidden">
                {SERVICES.map((service) => (
                  <Link
                    key={service.href}
                    href={service.href}
                    className="block px-6 py-3 text-sm font-manrope text-[#7C818A] hover:bg-[#0B0D10] hover:text-[#C8A96A] transition"
                  >
                    {service.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link
            href="/contact"
            className="text-sm font-manrope text-[#F6F1E8]/80 hover:text-[#C8A96A] transition"
          >
            Contact
          </Link>

          <button className="bg-[#C8A96A] hover:bg-[#b09257] text-[#0B0D10] px-6 py-2 rounded-full font-manrope text-xs font-bold uppercase tracking-wider transition-all hover:scale-105">
            Request a Call
          </button>
        </div>

        {/* MOBILE TOGGLE */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-[#F6F1E8] z-50"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* MOBILE MENU */}
      {isOpen && (
        <div className="fixed inset-0 bg-[#0B0D10] z-40 flex flex-col justify-center items-center space-y-8 px-6">
          <Link
            href="/about"
            onClick={() => setIsOpen(false)}
            className="text-3xl font-playfair text-[#F6F1E8] hover:text-[#C8A96A]"
          >
            About
          </Link>

          {/* MOBILE SERVICES ACCORDION */}
          <div className="w-full max-w-sm text-center">
            <button
              onClick={() => setServicesOpen(!servicesOpen)}
              className="flex items-center justify-center gap-2 text-3xl font-playfair text-[#F6F1E8] hover:text-[#C8A96A]"
            >
              Services
              {servicesOpen ? <ChevronUp /> : <ChevronDown />}
            </button>

            {servicesOpen && (
              <div className="mt-4 space-y-3">
                {SERVICES.map((service) => (
                  <Link
                    key={service.href}
                    href={service.href}
                    onClick={() => setIsOpen(false)}
                    className="block text-lg font-manrope text-[#7C818A] hover:text-[#C8A96A]"
                  >
                    {service.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link
            href="/contact"
            onClick={() => setIsOpen(false)}
            className="text-3xl font-playfair text-[#F6F1E8] hover:text-[#C8A96A]"
          >
            Contact
          </Link>
        </div>
      )}
    </nav>
  );
}
