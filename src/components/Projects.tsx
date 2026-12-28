"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight, ImageIcon } from "lucide-react";

interface Project {
  title: string;
  techStack: string[];
  images: string[];
  demoUrl: string;
  problem: string;
  solution: string;
}

const projects: Project[] = [
  {
    title: "Dalas Swalayan Enterprise System",
    techStack: ["Next.js", "React", "TypeScript", "Prisma ORM", "MySQL", "Tailwind CSS"],
    images: ["/Dalas1.png", "/Dalas2.png"],
    demoUrl: "https://dalas-swalayan-demo.vercel.app/",
    problem:
      "Managing physical supermarket catalogs and promotional campaigns manually caused persistent data discrepancies between store shelves and customer information, making pre-visit shopping planning difficult.",
    solution:
      "Built an integrated full-stack web application featuring an interactive public e-catalog with cart price estimation, printable shopping lists, and a centralized CMS admin panel for promotional updates and catalog analytics.",
  },
  {
    title: "Estate Developer Management System",
    techStack: ["Next.js", "React", "TypeScript", "SQLite", "Tailwind CSS"],
    images: ["/Estate1.png", "/Estate2.png"],
    demoUrl: "https://estate-developer-demo.vercel.app/",
    problem:
      "Residential development cost tracking, warehouse material dispatches, and contractor labor rates suffered from frequent budget overruns due to slow, manual, and error-prone Cost of Goods Sold calculations.",
    solution:
      "Developed a lightweight Cost Control & Monitoring System (CCMS) ERP powered by a FIFO inventory engine, actual material coefficient analysis, dynamic cost sheets, and automated cost freezing upon unit handover.",
  },
  {
    title: "Computer Assisted Test (CAT) — SKD CPNS Practice App",
    techStack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "shadcn/ui", "Turso (libSQL)", "Vercel"],
    images: ["/CAT1.png", "/CAT2.png"],
    demoUrl: "https://cat-demo-murex.vercel.app/",
    problem:
      "SKD preparation needs a realistic 110-question CAT simulation with per-subject passing-grade checks, instead of practising from scattered PDFs.",
    solution:
      "Built a full-stack practice app with per-subject Latihan and a full 110-question / 100-minute Ujian simulation, passing-grade checks (TWK 65 / TIU 80 / TKP 166), a 550-question bank in 15 batches, plus Dashboard, Riwayat, and Admin batch management with import and backup.",
  },
];

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? "25%" : "-25%",
    opacity: 0,
  }),
  center: {
    zIndex: 1,
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    zIndex: 0,
    x: direction < 0 ? "25%" : "-25%",
    opacity: 0,
  }),
};

function ProjectSlider({ images, title }: { images: string[]; title: string }) {
  const [[page, direction], setPage] = useState([0, 0]);

  if (!images || images.length === 0) {
    return (
      <div className="relative my-4 sm:my-5 flex aspect-video w-full flex-col items-center justify-center rounded-xl border border-dashed border-slate-200 bg-slate-50/60 p-4 text-center dark:border-zinc-800 dark:bg-zinc-900/40">
        <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-500 dark:bg-zinc-800 dark:text-zinc-400">
          <ImageIcon className="h-5 w-5" aria-hidden="true" />
        </div>
        <p className="text-xs sm:text-sm font-medium text-slate-700 dark:text-zinc-300">
          Project Image Preview
        </p>
        <p className="mt-1 text-xs text-slate-500 dark:text-zinc-500 max-w-sm">
          Save image files into the <code className="rounded bg-slate-200/70 px-1 py-0.5 dark:bg-zinc-800">public/</code> directory and specify their paths in the <code className="rounded bg-slate-200/70 px-1 py-0.5 dark:bg-zinc-800">images</code> property.
        </p>
      </div>
    );
  }

  const imageIndex = ((page % images.length) + images.length) % images.length;

  const paginate = (newDirection: number) => {
    setPage(([prevPage]) => [prevPage + newDirection, newDirection]);
  };

  const goToSlide = (idx: number) => {
    if (idx === imageIndex) return;
    const newDirection = idx > imageIndex ? 1 : -1;
    setPage(([prevPage]) => [prevPage + (idx - imageIndex), newDirection]);
  };

  return (
    <div className="relative my-4 sm:my-5 rounded-2xl border border-slate-200/70 bg-slate-100/60 p-1.5 sm:p-2 transition-colors duration-300 dark:border-zinc-800/80 dark:bg-zinc-900/40">
      {/* Inner Image Canvas */}
      <div className="relative aspect-[21/10] w-full overflow-hidden rounded-xl bg-slate-100 dark:bg-zinc-900">
        <AnimatePresence initial={false} custom={direction}>
          <motion.img
            key={page}
            src={images[imageIndex]}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.35, ease: "easeInOut" }}
            alt={`${title} preview ${imageIndex + 1}`}
            className="absolute inset-0 h-full w-full object-contain select-none"
          />
        </AnimatePresence>

        {/* Ambient Inner Ring & Soft Vignette */}
        <div
          className="pointer-events-none absolute inset-0 z-10 rounded-xl ring-1 ring-inset ring-black/10 dark:ring-white/10 shadow-[inset_0_0_24px_rgba(0,0,0,0.15)] dark:shadow-[inset_0_0_36px_rgba(0,0,0,0.65)]"
          aria-hidden="true"
        />

        {/* Bottom soft gradient blend */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-16 bg-gradient-to-t from-black/50 via-black/15 to-transparent"
          aria-hidden="true"
        />

      </div>

      {/* Slider Controls */}
      {images.length > 1 && (
        <div className="mt-2 flex items-center justify-between px-1 pb-1">
          <button
            type="button"
            onClick={() => paginate(-1)}
            aria-label="Previous slide"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200/80 bg-white text-slate-700 transition-colors hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:focus-visible:ring-zinc-400 cursor-pointer"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>

          <div className="flex items-center gap-3">
            {/* Dots Indicator */}
            <div className="flex items-center gap-1.5">
              {images.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => goToSlide(idx)}
                  aria-label={`Go to slide ${idx + 1}`}
                  className={`h-1.5 rounded-full transition-all cursor-pointer ${
                    imageIndex === idx
                      ? "w-4 bg-slate-900 dark:bg-white"
                      : "w-1.5 bg-slate-300 hover:bg-slate-400 dark:bg-zinc-700 dark:hover:bg-zinc-600"
                  }`}
                />
              ))}
            </div>

            {/* Slide Counter */}
            <span
              className="text-xs font-medium tabular-nums text-slate-500 dark:text-zinc-400"
              aria-live="polite"
            >
              {imageIndex + 1} / {images.length}
            </span>
          </div>

          <button
            type="button"
            onClick={() => paginate(1)}
            aria-label="Next slide"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200/80 bg-white text-slate-700 transition-colors hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:focus-visible:ring-zinc-400 cursor-pointer"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState<{ x: number; y: number } | null>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const handleMouseLeave = () => {
    setMousePos(null);
  };

  return (
    <article
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="group relative rounded-2xl border border-slate-200/90 bg-white/50 p-5 sm:p-7 md:p-8 transition-colors duration-200 dark:border-zinc-800/90 dark:bg-zinc-950/50 overflow-hidden"
    >
      {/* Reactive Border Sheen (Glow follows cursor along border) */}
      <div
        className="pointer-events-none absolute -inset-[1px] rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: mousePos
            ? `radial-gradient(350px circle at ${mousePos.x}px ${mousePos.y}px, var(--card-border-sheen), transparent 75%)`
            : "none",
          mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
          WebkitMask:
            "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
          maskComposite: "exclude",
          WebkitMaskComposite: "xor",
          padding: "1.5px",
        }}
      />

      {/* Reactive Subtle Interior Ambient Highlight */}
      <div
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: mousePos
            ? `radial-gradient(400px circle at ${mousePos.x}px ${mousePos.y}px, var(--spotlight-color), transparent 75%)`
            : "none",
        }}
      />

      <div className="relative z-10">
        <h3 className="text-lg sm:text-xl font-semibold text-slate-900 dark:text-white">
          {project.title}
        </h3>

        {/* Tech Stack Badges */}
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-slate-200/80 bg-slate-50 px-2 py-0.5 text-xs text-slate-600 dark:border-zinc-800 dark:bg-zinc-900/60 dark:text-zinc-400"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Project Image Slider with Smooth Motion & Blended Outer Frame */}
        <ProjectSlider images={project.images} title={project.title} />

        {/* Problem & Solution */}
        <div className="mt-4 flex flex-col gap-2.5 sm:gap-3 text-sm leading-relaxed text-slate-600 dark:text-zinc-400">
          <p>
            <strong className="font-semibold text-slate-900 dark:text-zinc-200">
              Problem:{" "}
            </strong>
            {project.problem}
          </p>

          <p>
            <strong className="font-semibold text-slate-900 dark:text-zinc-200">
              Solution:{" "}
            </strong>
            {project.solution}
          </p>
        </div>

        {/* Live Demo */}
        <div className="mt-5">
          <a
            href={project.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-slate-900 px-5 py-2.5 text-sm font-medium text-white transition-colors duration-200 hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 dark:bg-white dark:text-black dark:hover:bg-zinc-200 dark:focus-visible:ring-zinc-400 cursor-pointer"
          >
            Live Demo
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
}

export function Projects() {
  return (
    <motion.section
      id="projects"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="mx-auto w-full max-w-4xl px-4 sm:px-6 scroll-mt-28 sm:scroll-mt-32"
    >
      <div className="mb-8 sm:mb-10">
        <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-white">
          Projects
        </h2>
      </div>

      <div className="flex flex-col gap-6 sm:gap-8">
        {projects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </motion.section>
  );
}
