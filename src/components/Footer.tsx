"use client";

import { motion } from "framer-motion";
import { Mail } from "lucide-react";
import { GithubIcon } from "@/components/GithubIcon";
import { TypingAnimation } from "@/components/magicui/typing-animation";
import Magnet from "@/components/reactbits/magnet";

export function Footer() {
  const currentYear = 2026;

  return (
    <motion.footer
      id="contact"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="w-full border-t border-slate-200/60 dark:border-zinc-800/80 transition-colors duration-300 scroll-mt-28 sm:scroll-mt-32"
    >
      <div className="mx-auto flex max-w-4xl flex-col items-center px-4 py-14 sm:py-20 text-center">
        <TypingAnimation
          as="h2"
          duration={30}
          className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-white"
        >
          Let&apos;s build something together.
        </TypingAnimation>

        <p className="mt-3 max-w-lg text-sm text-slate-600 dark:text-zinc-400">
          Open for new project inquiries, engineering collaborations, or developer roles.
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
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

        <div className="mt-10 sm:mt-12 text-xs text-slate-500 dark:text-zinc-500">
          <p>© {currentYear} Aditya Ilham Ramadhan. All rights reserved.</p>
        </div>
      </div>
    </motion.footer>
  );
}
