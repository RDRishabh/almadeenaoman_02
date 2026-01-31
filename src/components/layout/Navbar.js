"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X, ChevronDown, ChevronUp } from "lucide-react";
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
  const closeTimeout = useRef(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  if (isOpen) {
    return (
      <div className="fixed inset-0 z-[999] bg-[#0B0D10]">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-6 border-b border-white/5">
          <Link href="/" onClick={() => setIsOpen(false)}>
            <img
              src="/logo.png"
              alt="Al Madeena Logo"
              className="h-12 w-auto"
            />
          </Link>

          <button
            onClick={() => setIsOpen(false)}
            className="text-[#F6F1E8]"
          >
            <X size={28} />
          </button>
        </div>

        {/* Menu */}
        <div className="px-6 pt-16 space-y-10 text-center">
          <Link
            href="/about"
            onClick={() => setIsOpen(false)}
            className="block text-3xl font-playfair text-[#F6F1E8] hover:text-[#C8A96A]"
          >
            About
          </Link>

          {/* Services Accordion */}
          <div className="space-y-4">
            <button
              onClick={() => setServicesOpen(!servicesOpen)}
              className="flex items-center justify-center gap-2 w-full text-3xl font-playfair text-[#F6F1E8]"
            >
              Services
              {servicesOpen ? <ChevronUp /> : <ChevronDown />}
            </button>

            {servicesOpen && (
              <div className="pt-4 space-y-3">
                {SERVICES.map((service) => (
                  <Link
                    key={service.href}
                    href={service.href}
                    onClick={() => setIsOpen(false)}
                    className="block text-base font-manrope text-[#7C818A] hover:text-[#C8A96A]"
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
            className="block text-3xl font-playfair text-[#F6F1E8] hover:text-[#C8A96A]"
          >
            Contact
          </Link>

          {/* CTA */}
          <div className="pt-12">
            <Link
              href="/contact"
              onClick={() => setIsOpen(false)}
              className="inline-block bg-[#C8A96A] text-[#0B0D10] px-8 py-3 rounded-full font-manrope text-xs font-bold uppercase tracking-widest"
            >
              Request a Call
            </Link>
          </div>
        </div>
      </div>
    );
  }
  const openServices = () => {
    clearTimeout(closeTimeout.current);
    setServicesOpen(true);
  };

  const closeServices = () => {
    closeTimeout.current = setTimeout(() => {
      setServicesOpen(false);
    }, 150); // small delay = better UX
  };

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
          <img
            src="/logo.png"
            alt="Al Madeena Logo"
            className="h-12 md:h-14 w-auto object-contain"
          />
        </Link>

        {/* DESKTOP NAV */}
        <div className="hidden md:flex items-center space-x-10">
          <Link href="/about" className="nav-link">
            About
          </Link>

          {/* SERVICES DROPDOWN */}
          <div
            className="relative"
            onMouseEnter={openServices}
            onMouseLeave={closeServices}
          >
            <button className="flex items-center gap-1 nav-link">
              Services <ChevronDown size={14} />
            </button>

            {servicesOpen && (
              <div
                className="absolute left-0 top-full mt-4 w-72 bg-[#13161C] border border-white/5 rounded-xl shadow-2xl overflow-hidden"
                onMouseEnter={openServices}
                onMouseLeave={closeServices}
              >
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

          <Link href="/contact" className="nav-link">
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
          {isOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* MOBILE MENU */}
      {isOpen && (
        <div className="fixed inset-0 bg-[#0B0D10] z-40 flex flex-col pt-32 items-center px-6">
          <div className="space-y-10 text-center">
            <Link
              href="/about"
              onClick={() => setIsOpen(false)}
              className="mobile-link"
            >
              About
            </Link>

            {/* SERVICES ACCORDION */}
            <div className="space-y-4">
              <button
                onClick={() => setServicesOpen(!servicesOpen)}
                className="flex items-center justify-center gap-2 mobile-link"
              >
                Services
                {servicesOpen ? <ChevronUp /> : <ChevronDown />}
              </button>

              {servicesOpen && (
                <div className="space-y-3">
                  {SERVICES.map((service) => (
                    <Link
                      key={service.href}
                      href={service.href}
                      onClick={() => setIsOpen(false)}
                      className="block text-base font-manrope text-[#7C818A] hover:text-[#C8A96A]"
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
              className="mobile-link"
            >
              Contact
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
