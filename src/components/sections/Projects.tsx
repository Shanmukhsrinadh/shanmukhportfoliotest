"use client";

import { lazy, Suspense, useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Layers } from "lucide-react";
import { LuxuryReveal, AppleMaskText } from "@/components/ui/LuxuryReveal";
import { SmoothScrollArea } from "@/components/layout/SmoothScrollProvider";
import { portfolioProjects, type PortfolioProject } from "@/data/projects";

const CaseStudyDialog = lazy(
  () => import("@/components/sections/CaseStudyDialog")
);

const categories = ["Design", "Development"] as const;

function ProjectImage({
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

export default function Projects() {
  const [activeCategory, setActiveCategory] =
    useState<(typeof categories)[number]>("Development");

  const filteredProjects = portfolioProjects.filter(
    (p) => p.landingCategory === activeCategory
  );

  const [selectedId, setSelectedId] = useState<number>(filteredProjects[0].id);
  const [modalOpen, setModalOpen] = useState(false);

  const activeIndex = Math.max(
    0,
    filteredProjects.findIndex((p) => p.id === selectedId)
  );
  const activeProject = filteredProjects[activeIndex] || filteredProjects[0];

  const handleCategoryChange = (cat: (typeof categories)[number]) => {
    setActiveCategory(cat);
    const nextList = portfolioProjects.filter((p) => p.landingCategory === cat);
    if (nextList.length > 0) {
      setSelectedId(nextList[0].id);
    }
  };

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
        {/* Header & Design / Development Filter */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-5">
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

          <LuxuryReveal delay={0.12}>
            <div
              role="tablist"
              aria-label="Project categories"
              className="inline-flex items-center gap-7 self-start sm:self-auto"
            >
              {categories.map((cat) => {
                const isActive = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleCategoryChange(cat)}
                    className={`relative pb-2 text-sm sm:text-[15px] transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      isActive
                        ? "text-neutral-900 font-medium"
                        : "text-neutral-400 hover:text-neutral-700 font-normal"
                    }`}
                  >
                    {cat}
                    {isActive && (
                      <motion.span
                        layoutId="projects-category-underline"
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
          </LuxuryReveal>
        </div>

        {/* Main Showcase Card + Right Scrollable Project Tabs Rail */}
        <LuxuryReveal delay={0.18}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            {/* Left: Featured Showcase Card */}
            <div className="lg:col-span-9 md:h-[395px] lg:h-[410px] flex items-center rounded-2xl border border-neutral-200 bg-white p-5 sm:p-7 md:p-8 shadow-[0_2px_20px_rgba(17,17,17,0.03)]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeProject.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-7 items-center w-full h-full"
                >
                  {/* Project Visual Preview */}
                  <button
                    type="button"
                    onClick={() => handleOpenCaseStudy(activeProject)}
                    aria-label={`Open ${activeProject.title} case study`}
                    className="md:col-span-6 block aspect-[4/3] w-full overflow-hidden rounded-xl border border-neutral-200/80 bg-neutral-50 group cursor-pointer text-left"
                  >
                    <ProjectImage
                      src={activeProject.image}
                      fallbackSrc={activeProject.fallbackImage}
                      alt={activeProject.title}
                      discipline={activeProject.discipline}
                      className="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </button>

                  {/* Project Editorial Details */}
                  <div className="md:col-span-6 flex flex-col justify-between h-full py-0.5 min-w-0">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-500 mb-2.5">
                        <span className="font-medium text-neutral-700">
                          {activeProject.discipline}
                        </span>
                        {activeProject.status && (
                          <>
                            <span aria-hidden="true" className="text-neutral-300">
                              ·
                            </span>
                            <span className="font-mono uppercase tracking-wider text-blue-600 font-medium">
                              {activeProject.status}
                            </span>
                          </>
                        )}
                      </div>

                      <h3
                        onClick={() => handleOpenCaseStudy(activeProject)}
                        className="text-2xl sm:text-[28px] font-display font-bold tracking-tight text-neutral-900 leading-tight cursor-pointer hover:text-blue-600 transition-colors"
                      >
                        {activeProject.title}
                      </h3>

                      <p className="mt-3 text-sm text-neutral-600 leading-relaxed">
                        {activeProject.summary}
                      </p>

                      <p className="mt-4 text-[11px] font-mono text-neutral-500">
                        {activeProject.deliverables}
                      </p>
                    </div>

                    {/* Role, Category & Open Button */}
                    <div className="mt-6 pt-5 border-t border-neutral-200/80 flex items-end justify-between gap-3 flex-nowrap">
                      <div className="flex items-start gap-4 sm:gap-5 min-w-0">
                        <div className="min-w-0">
                          <p className="text-[11px] text-neutral-400 mb-0.5">
                            Role
                          </p>
                          <p className="text-xs sm:text-[13px] font-semibold text-neutral-900 truncate">
                            {activeProject.role}
                          </p>
                        </div>
                        <div className="shrink-0">
                          <p className="text-[11px] text-neutral-400 mb-0.5">
                            Category
                          </p>
                          <p className="text-xs sm:text-[13px] font-semibold text-neutral-900 whitespace-nowrap">
                            {activeProject.landingCategory}
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleOpenCaseStudy(activeProject)}
                        className="inline-flex items-center gap-1.5 rounded-full bg-neutral-900 text-white px-4 py-2 text-xs font-medium hover:bg-blue-600 transition-colors shrink-0 whitespace-nowrap cursor-pointer"
                      >
                        <span>Open</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Right: Scrollable Thumbnail Tabs Rail */}
            <div className="lg:col-span-3 flex flex-col">
              <SmoothScrollArea
                ariaLabel="Scrollable project selector"
                overscroll
                refreshKey={activeCategory}
                className="overflow-x-auto lg:overflow-y-auto lg:h-[410px] pb-2 lg:pb-0 lg:pr-1.5"
                contentClassName="flex lg:flex-col gap-3.5"
              >
                {filteredProjects.map((project) => {
                  const isSelected = activeProject.id === project.id;
                  return (
                    <button
                      key={project.id}
                      type="button"
                      onClick={() => setSelectedId(project.id)}
                      aria-label={`View ${project.title}`}
                      aria-pressed={isSelected}
                      className={`group relative shrink-0 w-44 sm:w-48 lg:w-full aspect-[16/10] overflow-hidden rounded-xl border bg-neutral-50 transition-all duration-200 cursor-pointer text-left ${
                        isSelected
                          ? "border-neutral-900 ring-2 ring-neutral-900/85 opacity-100"
                          : "border-neutral-200 opacity-70 hover:opacity-100 hover:border-neutral-400"
                      }`}
                    >
                      <ProjectImage
                        src={project.image}
                        fallbackSrc={project.fallbackImage}
                        alt={project.title}
                        discipline={project.discipline}
                        className="transition-transform duration-300 group-hover:scale-105"
                      />
                      <span className="sr-only">{project.title}</span>
                    </button>
                  );
                })}
              </SmoothScrollArea>
            </div>
          </div>
        </LuxuryReveal>
      </div>

      {/* Lazy-Loaded Case Study Modal */}
      {modalOpen && (
        <Suspense fallback={null}>
          <CaseStudyDialog
            open={modalOpen}
            onOpenChange={setModalOpen}
            projects={filteredProjects}
            activeProject={activeProject}
            activeIndex={activeIndex}
            onStep={handleStepProject}
            displayCategory={(p) => p.landingCategory}
          />
        </Suspense>
      )}
    </section>
  );
}