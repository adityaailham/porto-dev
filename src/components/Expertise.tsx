"use client";

import { motion } from "framer-motion";
import { Code2, Compass, Cpu, Users } from "lucide-react";

interface Pillar {
  title: string;
  description: string;
  icon: typeof Code2;
}

const pillars: Pillar[] = [
  {
    title: "Web Developer",
    description:
      "Building modern, high-performance web applications with clean code architecture, type safety, and intuitive user experiences.",
    icon: Code2,
  },
  {
    title: "Strategy & Business",
    description:
      "Aligning engineering decisions with real business objectives to deliver measurable value and sustainable product growth.",
    icon: Compass,
  },
  {
    title: "Technology & Product",
    description:
      "Architecting scalable, maintainable systems built for reliability, clean domain boundaries, and end-user performance.",
    icon: Cpu,
  },
  {
    title: "Collaboration & Execution",
    description:
      "Collaborating effectively across cross-functional teams, prioritizing clear communication and disciplined milestone delivery.",
    icon: Users,
  },
];

export function Expertise() {
  return (
    <motion.section
      id="expertise"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="mx-auto w-full max-w-4xl px-4 sm:px-6 scroll-mt-28 sm:scroll-mt-32"
    >
      <div className="mb-8 sm:mb-10">
        <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-white">
          What I Do
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 md:gap-10">
        {pillars.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.title} className="flex flex-col items-start">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100 text-slate-800 dark:bg-zinc-900 dark:text-zinc-200">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-zinc-400">
                {item.description}
              </p>
            </div>
          );
        })}
      </div>
    </motion.section>
  );
}
