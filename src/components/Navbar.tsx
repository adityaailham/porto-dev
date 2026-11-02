"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { motion } from "framer-motion";

const navItems = [
  { id: "about", label: "About", hiddenOnMobile: true },
  { id: "expertise", label: "Expertise", hiddenOnMobile: false },
  { id: "projects", label: "Work", hiddenOnMobile: false },
  { id: "contact", label: "Contact", hiddenOnMobile: false },
];

export function Navbar() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [activeSection, setActiveSection] = useState("about");

  useEffect(() => {
    setMounted(true);

    const sectionIds = ["about", "expertise", "projects", "contact"];
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;

      if (scrollY + windowHeight >= documentHeight - 50) {
        setActiveSection("contact");
        return;
      }

      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const id = sectionIds[i];
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 160) {
            setActiveSection(id);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleTheme = () => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  };

  return (
    <header className="fixed top-3.5 sm:top-5 left-1/2 -translate-x-1/2 z-50 w-max max-w-[calc(100vw-1.5rem)]">
      <div className="flex items-center gap-2 sm:gap-4 md:gap-5 rounded-full border border-slate-200/80 bg-white/85 px-3 sm:px-5 md:px-6 py-2 sm:py-2.5 text-xs sm:text-sm shadow-sm backdrop-blur-md transition-colors duration-300 dark:border-zinc-800 dark:bg-black/85 dark:shadow-none">
        {/* Name / Brand */}
        <a
          href="#about"
          className="flex items-center gap-2 font-semibold tracking-tight text-slate-900 transition-opacity hover:opacity-80 dark:text-white shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 dark:focus-visible:ring-zinc-600 rounded-sm"
        >
          <div className="relative h-4 w-auto sm:h-5 aspect-[1212/884] shrink-0">
            <img
              src="/icon2.png"
              alt="Aditya Ilham Ramadhan Logo"
              width={1212}
              height={884}
              className="h-full w-auto object-contain dark:hidden"
            />
            <img
              src="/icon1.png"
              alt="Aditya Ilham Ramadhan Logo"
              width={1212}
              height={884}
              className="hidden h-full w-auto object-contain dark:block"
            />
          </div>
          <span className="sm:hidden">Aditya</span>
          <span className="hidden sm:inline">Aditya Ilham Ramadhan</span>
        </a>

        {/* Divider */}
        <div
          className="h-3.5 w-px bg-slate-300 dark:bg-zinc-800 shrink-0"
          aria-hidden="true"
        />

        {/* Navigation Links with Scrollspy & Smooth Active Pill */}
        <nav className="flex items-center gap-1 sm:gap-1.5 md:gap-2 text-slate-600 dark:text-zinc-400 shrink-0">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`relative px-2 sm:px-2.5 py-0.5 rounded-full text-xs sm:text-sm transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 dark:focus-visible:ring-zinc-600 ${
                  item.hiddenOnMobile ? "hidden md:inline-block" : "inline-block"
                } ${
                  isActive
                    ? "text-slate-950 font-medium dark:text-white"
                    : "text-slate-600 hover:text-slate-900 dark:text-zinc-400 dark:hover:text-white"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNavPill"
                    className="absolute inset-0 rounded-full bg-slate-200/80 dark:bg-zinc-800/80 -z-10"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Divider */}
        <div
          className="h-3.5 w-px bg-slate-300 dark:bg-zinc-800 shrink-0"
          aria-hidden="true"
        />

        {/* Theme Toggle */}
        <button
          type="button"
          onClick={toggleTheme}
          aria-label={
            mounted
              ? resolvedTheme === "dark"
                ? "Switch to light theme"
                : "Switch to dark theme"
              : "Toggle theme"
          }
          className="inline-flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center text-slate-600 transition-colors hover:text-slate-900 dark:text-zinc-400 dark:hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 dark:focus-visible:ring-zinc-600 rounded cursor-pointer shrink-0"
        >
          {mounted ? (
            resolvedTheme === "dark" ? (
              <Sun className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
            )
          ) : (
            <span className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
          )}
        </button>
      </div>
    </header>
  );
}
