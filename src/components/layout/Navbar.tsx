"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";

const navigation = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Work", href: "#projects" },
  { label: "Skills", href: "#skills" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="fixed left-0 top-0 z-50 w-full border-b border-white/[0.08] bg-background/85 backdrop-blur-xl">
      <nav className="mx-auto flex h-[72px] w-full max-w-[1920px] items-center justify-between px-[clamp(20px,7.8vw,100px)] min-[768px]:h-20">
        {/* Logo */}
        <Link
          href="#home"
          onClick={closeMenu}
          aria-label="Sanjaya Dewinda - Home"
          className="relative z-50 text-2xl font-bold tracking-tighter transition-opacity hover:opacity-80"
        >
          Sanjaya<span className="text-primary">Dewinda</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-7 lg:flex xl:gap-10">
          {navigation.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="relative py-2 text-sm font-medium text-muted transition-colors duration-300 hover:text-primary after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-primary after:transition-all after:duration-300 hover:after:w-full"
            >
              {item.label}
            </Link>
          ))}
        </div>

        {/* Desktop Contact */}
        <Link
          href="#contact"
          className="hidden items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-sm font-medium transition-all duration-300 hover:border-primary hover:bg-primary hover:text-background lg:flex"
        >
          Let's Talk
          <ArrowUpRight
            size={16}
            className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
          />
        </Link>

        {/* Mobile / Tablet Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          className="relative z-50 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-foreground transition-all duration-300 hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary lg:hidden"
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {/* Mobile / Tablet Navigation */}
      <div
        id="mobile-navigation"
        aria-hidden={!menuOpen}
        className={`absolute left-0 top-full w-full overflow-hidden border-b border-white/10 bg-[#0b0d0c]/95 shadow-2xl backdrop-blur-2xl transition-all duration-300 ease-in-out lg:hidden ${
          menuOpen
            ? "visible max-h-[420px] opacity-100"
            : "invisible max-h-0 opacity-0"
        }`}
      >
        <div className="mx-auto w-full max-w-[1920px] px-[clamp(20px,7.8vw,100px)] py-7">
          {/* Navigation Links */}
          <div className="flex flex-col gap-2">
            {navigation.map((item, index) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={closeMenu}
                tabIndex={menuOpen ? 0 : -1}
                className="group flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium text-muted transition-all duration-300 hover:bg-white/[0.04] hover:text-primary"
                style={{
                  transitionDelay: menuOpen ? `${index * 50}ms` : "0ms",
                }}
              >
                {item.label}

                <ArrowUpRight
                  size={17}
                  className="opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:opacity-100"
                />
              </Link>
            ))}
          </div>

          {/* Mobile Contact */}
          <div className="mt-5 border-t border-white/10 pt-5">
            <Link
              href="#contact"
              onClick={closeMenu}
              tabIndex={menuOpen ? 0 : -1}
              className="flex items-center justify-between rounded-full bg-primary px-6 py-4 text-sm font-semibold text-[#0b0d0c] transition-transform duration-300 hover:scale-[1.02]"
            >
              Let's Talk
              <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
