"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header 
      className={`fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-5xl transition-all duration-500 ${
        isScrolled 
          ? "bg-black/40 backdrop-blur-xl rounded-2xl border border-white/10 py-3 shadow-[0_0_30px_rgba(0,0,0,0.5)]" 
          : "bg-transparent py-6"
      }`}
    >
      <div className="flex items-center justify-between px-8">
        {/* Logo */}
        <Link href="#" className="text-2xl font-bold tracking-tighter text-white uppercase italic transition-transform hover:scale-105">
          TRAVEL
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-12 md:flex">
          {["Products", "Technology", "Gallery", "Accessories"].map((item) => (
            <Link
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-zinc-400 transition-colors hover:text-white"
            >
              {item}
            </Link>
          ))}
        </nav>

        {/* CTA */}
        <div className="hidden items-center gap-6 md:flex">
          <Link
            href="#reserve"
            className="px-6 py-2 text-[10px] font-mono font-bold uppercase tracking-[0.2em] transition-all rounded-full bg-white text-black hover:bg-zinc-200"
          >
            Get the Gear
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="text-white md:hidden"
          aria-label="Toggle menu"
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 mt-4 w-full overflow-hidden border border-white/10 bg-black/90 backdrop-blur-2xl px-8 py-10 md:hidden rounded-2xl"
          >
            <nav className="flex flex-col gap-8">
              {["Products", "Technology", "Gallery", "Accessories"].map((item) => (
                <Link
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="text-2xl font-bold text-white uppercase italic tracking-tighter"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item}
                </Link>
              ))}
              <Link
                href="#reserve"
                className="mt-4 bg-white px-8 py-4 text-center text-xs font-mono font-bold text-black uppercase tracking-[0.2em] rounded-full"
                onClick={() => setIsMenuOpen(false)}
              >
                Get the Gear
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
