"use client";

import Image from "next/image";
import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";

const navLinks = [
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#examples", label: "Examples" },
  { href: "#experience", label: "AI" },
  { href: "#growth", label: "Growth" },
];

export default function Navbar() {
  const [logoMissing, setLogoMissing] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/6 bg-black/25 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-[1200px] items-center justify-between gap-4 px-4 py-5 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="card glow-orange flex items-center gap-3 px-4 py-3 transition-transform duration-300 hover:scale-[1.02]"
        >
          <div className="relative flex h-12 w-12 items-center justify-center overflow-hidden rounded-2xl border border-orange-400/20 bg-black/40">
            {logoMissing ? (
              <span className="flex h-full w-full items-center justify-center bg-orange-500/10 text-orange-300">
                <Sparkles className="h-5 w-5" />
              </span>
            ) : (
              <Image
                src="/logo.webp"
                alt="HumanAI logo"
                width={48}
                height={48}
                priority
                sizes="48px"
                className="object-contain"
                onError={() => setLogoMissing(true)}
              />
            )}
          </div>

          <div>
            <p className="font-display text-lg uppercase tracking-[0.35em] text-white">
              HumanAI
            </p>
            <p className="text-xs uppercase tracking-[0.28em] text-zinc-400">
              Business System
            </p>
          </div>
        </a>

        <nav className="hidden items-center gap-6 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm uppercase tracking-[0.24em] text-zinc-300 transition-colors duration-200 hover:text-orange-300"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <motion.a
          href="#examples"
          whileHover={{ scale: 1.03, y: -1 }}
          whileTap={{ scale: 0.98 }}
          transition={{ type: "spring", stiffness: 240, damping: 18 }}
          className="glow-orange inline-flex items-center gap-2 rounded-full border border-orange-400/40 bg-orange-500 px-4 py-2.5 text-sm font-semibold text-black"
        >
          Experience Demo
          <ArrowUpRight className="h-4 w-4" />
        </motion.a>
      </div>
    </header>
  );
}
