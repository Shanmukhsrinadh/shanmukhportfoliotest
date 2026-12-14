"use client";

import { lazy, Suspense, useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Layers, LayoutGrid, List } from "lucide-react";
import { LuxuryReveal, AppleMaskText } from "@/components/ui/LuxuryReveal";
import { portfolioProjects, type PortfolioProject } from "@/data/projects";

const CaseStudyDialog = lazy(
  () => import("@/components/sections/CaseStudyDialog")
);

const archiveCategories = ["All", "Design", "Development", "WordPress"] as const;

function ArchiveProjectImage({
  src,
  fallbackSrc,
  alt,
  discipline,
  className = "",
}: {
  src: string;
  fallbackSrc?: string;
  alt: string;
  discipline: string;
  className?: string;
}) {
  const [currentSrc, setCurrentSrc] = useState(src);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setCurrentSrc(src);
    setFailed(false);
  }, [src]);

  const handleError = () => {
    if (fallbackSrc && currentSrc !== fallbackSrc) {
      setCurrentSrc(fallbackSrc);
      return;
    }
    setFailed(true);
  };

  if (failed) {
    return (
      <div
        className={`w-full h-full flex flex-col items-center justify-center bg-neutral-50 text-neutral-500 p-4 text-center ${className}`}
      >
        <Layers className="w-6 h-6 mb-2 text-blue-600/70" />
        <p className="font-display font-semibold text-neutral-900 text-sm">
          {alt}
        </p>
        <p className="text-[11px] font-mono uppercase tracking-wider text-neutral-400 mt-0.5">
          {discipline}
        </p>
      </div>
    );
  }

  return (
    <img
      src={currentSrc}
      alt={alt}
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
      onError={handleError}
      className={`w-full h-full object-cover object-top ${className}`}
    />
  );
}

function ViewModeToggle({
  viewMode,
  setViewMode,
}: {
  viewMode: "gallery" | "index";
  setViewMode: (mode: "gallery" | "index") => void;
}) {
  return (
    <div className="inline-flex items-center gap-1 p-1 bg-white border border-neutral-200 rounded-full">
      <button
        type="button"
        onClick={() => setViewMode("gallery")}
        aria-label="Gallery view"
        title="Gallery view"
        aria-pressed={viewMode === "gallery"}
        className={`w-8 h-8 rounded-full inline-flex items-center justify-center transition-colors cursor-pointer ${
          viewMode === "gallery"
            ? "bg-neutral-900 text-white"
            : "text-neutral-500 hover:text-neutral-900"
        }`}
      >
        <LayoutGrid className="w-3.5 h-3.5" />
      </button>
      <button
        type="button"
        onClick={() => setViewMode("index")}
        aria-label="Index view"
        title="Index view"
        aria-pressed={viewMode === "index"}
        className={`w-8 h-8 rounded-full inline-flex items-center justify-center transition-colors cursor-pointer ${
          viewMode === "index"
            ? "bg-neutral-900 text-white"
            : "text-neutral-500 hover:text-neutral-900"
        }`}
      >
        <List className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}

export default function AboutProjects() {
  const [activeCategory, setActiveCategory] =
    useState<(typeof archiveCategories)[number]>("All");
  const [viewMode, setViewMode] = useState<"gallery" | "index">("gallery");
  const [selectedId, setSelectedId] = useState<number>(portfolioProjects[0].id);
  const [modalOpen, setModalOpen] = useState(false);

  const filteredProjects =
    activeCategory === "All"
      ? portfolioProjects
      : portfolioProjects.filter((p) => p.category === activeCategory);

  const activeIndex = Math.max(
    0,
    filteredProjects.findIndex((p) => p.id === selectedId)
  );
  const activeProject = filteredProjects[activeIndex] || filteredProjects[0];

  const handleOpenCaseStudy = (project: PortfolioProject) => {
    setSelectedId(project.id);
    setModalOpen(true);
  };

  const handleStepProject = useCallback(
    (direction: -1 | 1) => {
      if (filteredProjects.length <= 1) return;
      const nextIndex =
        (activeIndex + direction + filteredProjects.length) %
        filteredProjects.length;
      setSelectedId(filteredProjects[nextIndex].id);
    },
    [activeIndex, filteredProjects]
  );

  return (
    <section id="projects" className="py-14 md:py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-8 gap-5">
          <div className="flex items-end justify-between gap-4">
            <div>
              <AppleMaskText delay={0.04} duration={0.72}>
                <p className="text-xs font-mono uppercase tracking-[0.24em] text-blue-600 font-medium mb-3">
                  Portfolio
                </p>
              </AppleMaskText>
              <AppleMaskText delay={0.12} duration={0.85}>
                <h2 className="text-4xl sm:text-5xl font-display font-bold tracking-tight text-neutral-900">
                  Selected{" "}
                  <span className="font-serif italic font-normal text-neutral-400">
                    Work
                  </span>
                </h2>
              </AppleMaskText>
            </div>

            {/* Mobile: Icon-only Gallery / Index Toggle aligned beside heading */}
            <LuxuryReveal
              y={12}
              delay={0.12}
              duration={0.72}
              className="lg:hidden shrink-0 pb-0.5"
            >
              <ViewModeToggle viewMode={viewMode} setViewMode={setViewMode} />
            </LuxuryReveal>
          </div>

          <LuxuryReveal y={14} delay={0.12} duration={0.72}>
            <div className="flex items-center justify-between lg:justify-end gap-6">
              {/* Category Filter */}
              <div
                role="tablist"
                aria-label="Project categories"
                className="inline-flex items-center gap-5 sm:gap-7 overflow-x-auto no-scrollbar max-w-full"
              >
                {archiveCategories.map((cat) => {
                  const isActive = activeCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveCategory(cat)}
                      className={`relative pb-2 text-sm sm:text-[15px] transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        isActive
                          ? "text-neutral-900 font-medium"
                          : "text-neutral-400 hover:text-neutral-700 font-normal"
                      }`}
                    >
                      {cat}
                      {isActive && (
                        <motion.span
                          layoutId="about-projects-category-underline"
                          transition={{
                            type: "spring",
                            stiffness: 380,
                            damping: 32,
                          }}
                          className="absolute left-0 right-0 bottom-0 h-[2px] bg-blue-600 rounded-full"
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Large Screens: Minimal Icon-only Gallery / Index Toggle */}
              <div className="hidden lg:block shrink-0 pb-0.5">
                <ViewModeToggle viewMode={viewMode} setViewMode={setViewMode} />
              </div>
            </div>
          </LuxuryReveal>
        </div>

        {/* Gallery vs Index */}
        <LuxuryReveal y={24} delay={0.1} duration={0.76}>
          <AnimatePresence mode="wait">
            {viewMode === "gallery" ? (
              <motion.div
                key={`gallery-${activeCategory}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7"
              >
                {filteredProjects.map((project) => (
                  <article
                    key={project.id}
                    onClick={() => handleOpenCaseStudy(project)}
                    className="group cursor-pointer rounded-2xl border border-neutral-200 bg-white overflow-hidden hover:border-neutral-400 transition-all duration-300 flex flex-col"
                  >
                    <div className="aspect-[4/3] w-full overflow-hidden bg-neutral-50 border-b border-neutral-200/80">
                      <ArchiveProjectImage
                        src={project.image}
                        fallbackSrc={project.fallbackImage}
                        alt={project.title}
                        discipline={project.discipline}
                        className="transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                      />
                    </div>

                    <div className="p-6 flex flex-col flex-1 justify-between">
                      <div>
                        <div className="flex items-center justify-between gap-2 text-xs text-neutral-500 mb-2">
                          <span className="font-mono uppercase tracking-wider">
                            {project.discipline}
                          </span>
                          {project.status && (
                            <span className="font-mono uppercase tracking-wider text-blue-600 font-medium">
                              {project.status}
                            </span>
                          )}
                        </div>

                        <h3 className="text-xl font-display font-bold text-neutral-900 group-hover:text-blue-600 transition-colors">
                          {project.title}
                        </h3>

                        <p className="mt-2.5 text-sm text-neutral-600 line-clamp-2 leading-relaxed">
                          {project.summary}
                        </p>
                      </div>

                      <div className="mt-5 pt-4 border-t border-neutral-200/70 flex items-center justify-between text-xs text-neutral-500">
                        <span className="font-medium text-neutral-700">
                          {project.role}
                        </span>
                        <span className="inline-flex items-center gap-1 text-neutral-900 font-medium group-hover:text-blue-600 transition-colors">
                          Inspect
                          <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </span>
                      </div>
                    </div>
                  </article>
                ))}
              </motion.div>
            ) : (
              <motion.div
                key={`index-${activeCategory}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="border-t border-neutral-200 bg-white"
              >
                {filteredProjects.map((project, index) => (
                  <button
                    key={project.id}
                    type="button"
                    onClick={() => handleOpenCaseStudy(project)}
                    className="w-full text-left group grid grid-cols-1 md:grid-cols-12 items-center gap-3 py-5 px-4 border-b border-neutral-200 hover:bg-neutral-50 transition-colors cursor-pointer"
                  >
                    <span className="md:col-span-1 font-mono text-xs tabular-nums text-neutral-400 group-hover:text-blue-600 transition-colors">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span className="md:col-span-4 font-display font-bold text-lg text-neutral-900 group-hover:text-blue-600 group-hover:translate-x-1 transition-all duration-150">
                      {project.title}
                    </span>

                    <span className="md:col-span-3 text-sm text-neutral-500">
                      {project.discipline}
                    </span>

                    <span className="md:col-span-3 text-xs font-mono uppercase tracking-wider text-neutral-400">
                      {project.category}
                    </span>

                    <span className="md:col-span-1 hidden md:flex justify-end text-neutral-400 group-hover:text-neutral-900 transition-colors">
                      <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </LuxuryReveal>

        {/* Lazy-Loaded Case Study Pop-Up Modal */}
        {modalOpen && (
          <Suspense fallback={null}>
            <CaseStudyDialog
              open={modalOpen}
              onOpenChange={setModalOpen}
              projects={filteredProjects}
              activeProject={activeProject}
              activeIndex={activeIndex}
              onStep={handleStepProject}
            />
          </Suspense>
        )}
      </div>
    </section>
  );
}
