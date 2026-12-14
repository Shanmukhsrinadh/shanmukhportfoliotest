import { useState, useEffect } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { SmoothScrollArea } from "@/components/layout/SmoothScrollProvider";
import { smoothScrollTo } from "@/lib/smoothScroll";
import type { PortfolioProject } from "@/data/projects";

const AVATAR_PRIMARY =
  "https://github.com/Shanmukhsrinadh/Shannuportfolio/blob/main/img/IMG_20230309_004942_142.jpg?raw=true";
const AVATAR_FALLBACK =
  "https://i.ibb.co/bJ1s686/IMG-20230309-004942-142.jpg";

function ModalCreatorAvatar() {
  const [src, setSrc] = useState(AVATAR_PRIMARY);
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <span className="w-8 h-8 rounded-full bg-neutral-900 text-white text-xs font-bold flex items-center justify-center shrink-0">
        SS
      </span>
    );
  }

  return (
    <img
      src={src}
      alt="Shanmukh S"
      width={32}
      height={32}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => {
        if (src !== AVATAR_FALLBACK) {
          setSrc(AVATAR_FALLBACK);
        } else {
          setFailed(true);
        }
      }}
      className="w-8 h-8 rounded-full object-cover object-top border border-neutral-200 bg-neutral-50 shrink-0"
    />
  );
}

interface CaseStudyDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  projects: PortfolioProject[];
  activeProject: PortfolioProject | undefined;
  activeIndex: number;
  onStep: (direction: -1 | 1) => void;
  displayCategory?: (project: PortfolioProject) => string;
}

export default function CaseStudyDialog({
  open,
  onOpenChange,
  projects,
  activeProject,
  activeIndex,
  onStep,
  displayCategory = (p) => p.category,
}: CaseStudyDialogProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        onStep(-1);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        onStep(1);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onStep]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        hideCloseButton
        className="max-w-4xl w-[94vw] max-h-[90vh] p-0 gap-0 overflow-hidden bg-white border border-neutral-200 rounded-2xl flex flex-col"
      >
        {activeProject && (
          <>
            {/* Top Modal Navigation Bar */}
            <div className="flex items-center justify-between px-5 sm:px-8 py-3.5 border-b border-neutral-200 bg-white shrink-0">
              <div className="flex items-center gap-3">
                <ModalCreatorAvatar />
                <p className="text-xs sm:text-sm text-neutral-600">
                  Made by{" "}
                  <span className="font-medium text-neutral-900 underline underline-offset-4 decoration-neutral-400">
                    Shanmukh S
                  </span>
                </p>
              </div>

              <div className="flex items-center gap-2 sm:gap-2.5">
                <button
                  type="button"
                  onClick={() => onStep(-1)}
                  aria-label="Previous project"
                  disabled={projects.length <= 1}
                  className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-neutral-200 flex items-center justify-center text-neutral-700 hover:border-neutral-900 hover:text-neutral-900 transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-default"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>

                <span className="text-xs sm:text-sm text-neutral-500 tabular-nums px-1 select-none">
                  {activeIndex + 1} of {projects.length}
                </span>

                <button
                  type="button"
                  onClick={() => onStep(1)}
                  aria-label="Next project"
                  disabled={projects.length <= 1}
                  className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-neutral-200 flex items-center justify-center text-neutral-700 hover:border-neutral-900 hover:text-neutral-900 transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-default"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => onOpenChange(false)}
                  aria-label="Close case study"
                  className="w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center text-neutral-500 hover:text-neutral-900 hover:bg-neutral-100 transition-colors cursor-pointer ml-1"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Scrollable Case Study Content */}
            <SmoothScrollArea
              overscroll={false}
              refreshKey={activeProject.id}
              resetScrollKey={activeProject.id}
              className="flex-1 min-h-0 overflow-y-auto"
              contentClassName="px-5 sm:px-10 py-7 sm:py-9 space-y-8"
            >
              {/* Title Row + Live Project / Contact Buttons */}
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-neutral-500 mb-1.5">
                    <span>{activeProject.discipline}</span>
                    {activeProject.status && (
                      <>
                        <span aria-hidden="true" className="text-neutral-300">
                          ·
                        </span>
                        <span className="font-mono uppercase tracking-wider text-blue-600 font-medium text-xs">
                          {activeProject.status}
                        </span>
                      </>
                    )}
                  </div>

                  <DialogTitle className="text-2xl sm:text-3xl md:text-4xl font-display font-bold tracking-tight text-neutral-900">
                    {activeProject.title}
                  </DialogTitle>
                </div>

                <div className="flex items-center gap-2.5 shrink-0">
                  <a
                    href={activeProject.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 bg-white text-neutral-900 px-4 sm:px-5 py-2 text-xs sm:text-sm font-medium hover:border-neutral-900 hover:bg-neutral-50 transition-colors"
                  >
                    <span>Live Project</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>

                  <button
                    type="button"
                    onClick={() => {
                      onOpenChange(false);
                      setTimeout(() => {
                        smoothScrollTo("#contact");
                      }, 180);
                    }}
                    className="inline-flex items-center justify-center rounded-full bg-neutral-900 text-white px-4 sm:px-5 py-2 text-xs sm:text-sm font-medium hover:bg-blue-600 transition-colors cursor-pointer"
                  >
                    Contact
                  </button>
                </div>
              </div>

              {/* Case Study Description */}
              <DialogDescription className="text-sm sm:text-base text-neutral-700 leading-relaxed max-w-3xl whitespace-pre-line">
                {activeProject.caseStudy}
              </DialogDescription>

              {/* 3-Column Metadata Strip */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-1">
                <div>
                  <p className="text-xs text-neutral-500 mb-1">Role</p>
                  <p className="text-sm sm:text-base font-semibold text-neutral-900">
                    {activeProject.role}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-neutral-500 mb-1">Category</p>
                  <p className="text-sm sm:text-base font-semibold text-neutral-900">
                    {displayCategory(activeProject)}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-neutral-500 mb-1">Deliverables</p>
                  <p className="text-sm sm:text-base font-semibold text-neutral-900">
                    {activeProject.deliverables}
                  </p>
                </div>
              </div>

              {/* Full-Length Case Study Visual */}
              {activeProject.caseStudyImage && (
                <div className="w-full overflow-hidden rounded-xl border border-neutral-200 bg-neutral-50">
                  <img
                    src={activeProject.caseStudyImage}
                    alt={`${activeProject.title} case study`}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-full h-auto block"
                  />
                </div>
              )}
            </SmoothScrollArea>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
