"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

export function Navbar() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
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

        {/* Navigation Links */}
        <nav className="flex items-center gap-1.5 sm:gap-4 md:gap-5 text-slate-600 dark:text-zinc-400 shrink-0">
          <a
            href="#projects"
            className="px-1 py-0.5 transition-colors hover:text-slate-900 dark:hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 dark:focus-visible:ring-zinc-600 rounded-sm"
          >
            Work
          </a>
          <a
            href="#expertise"
            className="px-1 py-0.5 transition-colors hover:text-slate-900 dark:hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 dark:focus-visible:ring-zinc-600 rounded-sm"
          >
            Expertise
          </a>
          <a
            href="#about"
            className="hidden md:inline px-1 py-0.5 transition-colors hover:text-slate-900 dark:hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 dark:focus-visible:ring-zinc-600 rounded-sm"
          >
            About
          </a>
          <a
            href="#contact"
            className="px-1 py-0.5 transition-colors hover:text-slate-900 dark:hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 dark:focus-visible:ring-zinc-600 rounded-sm"
          >
            Contact
          </a>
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
