"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Our Management", href: "/management" },
    { name: "Our Clients", href: "/clients" },
    { name: "Gallery", href: "/gallery" },
  ];

  return (
    <div className="fixed top-0 left-0 right-0 z-50 px-4 pt-4 md:px-8 md:pt-6 pointer-events-none flex justify-center">
      <header
        className={`pointer-events-auto w-full max-w-7xl transition-all duration-500 rounded-full border ${
          scrolled 
            ? "bg-black/50 backdrop-blur-lg shadow-[0_0_15px_rgba(57,255,20,0.1)] border-white/10 py-2 px-6" 
            : "bg-black/80 backdrop-blur-md shadow-sm border-transparent py-4 px-8"
        }`}
      >
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <img 
              src="https://bharatidefence.com/images/50years(white).webp" 
              alt="Bharati Defence Logo" 
              className="h-10 object-contain transition-transform duration-500 group-hover:scale-105" 
            />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="relative text-[14px] uppercase tracking-wide font-bold text-white transition-colors py-2 px-1 after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2px] after:bg-accent after:origin-center after:scale-x-0 hover:after:scale-x-100 hover:text-accent after:transition-transform after:duration-300"
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Mobile Toggle */}
          <button className="md:hidden text-white pointer-events-auto hover:text-accent transition-colors" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Nav */}
        {isOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 bg-black/95 backdrop-blur-lg border-t border-white/10 shadow-lg py-4 px-6 flex flex-col gap-4 pointer-events-auto rounded-b-3xl">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-white font-bold hover:text-accent transition-colors"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </Link>
            ))}
          </div>
        )}
      </header>
    </div>
  );
}
