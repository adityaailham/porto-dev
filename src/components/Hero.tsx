"use client";

import { motion } from "framer-motion";
import { Mail } from "lucide-react";
import { GithubIcon } from "@/components/GithubIcon";
import TechText from "@/components/reactbits/tech-text";
import Magnet from "@/components/reactbits/magnet";

export function Hero() {
  return (
    <motion.section
      id="about"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="mx-auto w-full max-w-4xl px-4 sm:px-6 scroll-mt-28 sm:scroll-mt-32"
    >
      <div className="flex flex-col items-start gap-4 sm:gap-6">
        <span className="text-xs sm:text-sm font-medium tracking-wide text-slate-500 uppercase dark:text-zinc-400">
          Hello, I am
        </span>

        <h1 className="sr-only">Aditya Ilham Ramadhan</h1>
        <div className="h-16 w-full max-w-[480px] sm:h-20 md:h-24" aria-hidden="true">
          <TechText
            text="Aditya Ilham Ramadhan"
            align="left"
            fontWeight={700}
            intro="assemble"
            introDuration={1.5}
            className="text-slate-900 dark:text-white"
          />
        </div>

        <p className="text-sm sm:text-base font-medium text-slate-800 dark:text-zinc-300">
          Web Developer · Strategy & Business · Technology & Product · Collaboration & Execution
        </p>

        <p className="text-base sm:text-lg text-slate-600 dark:text-zinc-400 leading-relaxed max-w-2xl">
          I build modern, scalable web applications with a focus on clean code, well-structured architecture, and practical digital solutions. Leveraging modern technologies and AI-assisted workflows to deliver reliable software efficiently.
        </p>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <Magnet magnetStrength={4} maxOffset={10}>
            <a
              href="mailto:hello.adityailham@gmail.com"
              className="inline-flex min-h-[44px] items-center justify-center gap-2.5 rounded-lg bg-slate-900 px-6 py-3 text-sm font-medium text-white transition-colors duration-200 hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 dark:bg-white dark:text-black dark:hover:bg-zinc-200 dark:focus-visible:ring-zinc-400 cursor-pointer"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>Send Email</span>
            </a>
          </Magnet>

          <Magnet magnetStrength={4} maxOffset={10}>
            <a
              href="https://github.com/adityaailham"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center gap-2.5 rounded-lg border border-slate-300 bg-transparent px-6 py-3 text-sm font-medium text-slate-800 transition-colors duration-200 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 dark:border-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-900 dark:focus-visible:ring-zinc-400 cursor-pointer"
            >
              <GithubIcon className="h-4 w-4" />
              <span>GitHub</span>
            </a>
          </Magnet>
        </div>
      </div>
    </motion.section>
  );
}
