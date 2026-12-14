import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, ChevronDown, ChevronUp } from "lucide-react";
import { LuxuryReveal, AppleMaskText } from "@/components/ui/LuxuryReveal";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

const allCertificates = [
  {
    title: "Instruction Designer",
    issuer: "Dr Reddy's Foundation",
    year: "2026",
    image: "https://i.ibb.co/6RMJ1gfN/Screenshot-2026-05-15-002759.png",
  },
  {
    title: "Instruction Designer",
    issuer: "Dr Reddy's Foundation",
    year: "2025",
    image:
      "https://shanmukhsrinadh.github.io/Shannuportfolio/img/DrReddysFoundationcert.jpg",
  },
  {
    title: "UI/UX Developer",
    issuer: "Tech Mahindra Foundation",
    year: "2025",
    image:
      "https://shanmukhsrinadh.github.io/Shannuportfolio/img/Techmahindracert.png",
  },
  {
    title: "Graphic Design",
    issuer: "InAmigos Foundation",
    year: "2025",
    image:
      "https://shanmukhsrinadh.github.io/Shannuportfolio/img/internshala%20certificate.png",
  },
  {
    title: "Website UI/UX Designing",
    issuer: "SimpliLearn",
    year: "2025",
    image:
      "https://shanmukhsrinadh.github.io/Shannuportfolio/img/simplilern%20cert02.jpg",
  },
  {
    title: "Prompt Engineering",
    issuer: "SimpliLearn",
    year: "2025",
    image:
      "https://i.ibb.co/SXrxyMsx/Screenshot-2025-04-09-16-32-59-67-e2d5b3f32b79de1d45acd1fad96fbb0f.jpg",
  },
  {
    title: "Essentials of Cloud Computing",
    issuer: "Infosys",
    year: "2023",
    image: "https://i.ibb.co/s9p32c4C/Screenshot-2025-03-26-012554.png",
  },
  {
    title: "Digital Marketing",
    issuer: "Verzeo",
    year: "2022",
    image: "https://i.ibb.co/tpFcXJwf/693759316.jpg",
  },
  {
    title: "Azure AI Fundamentals",
    issuer: "Microsoft",
    year: "2022",
    image:
      "https://i.ibb.co/9QtdPj4/Whats-App-Image-2024-02-20-at-17-50-11-83a23df5.jpg",
  },
  {
    title: "HTML5 Application Development",
    issuer: "Microsoft",
    year: "2022",
    image:
      "https://i.ibb.co/m5CBxhWR/Whats-App-Image-2024-02-20-at-17-50-11-9ef3f995.jpg",
  },
];

export default function Certifications() {
  const [selectedCert, setSelectedCert] = useState<
    (typeof allCertificates)[0] | null
  >(null);
  const [showAll, setShowAll] = useState(false);

  const visibleCertificates = showAll
    ? allCertificates
    : allCertificates.slice(0, 5);

  return (
    <section
      id="certifications"
      className="py-14 md:py-20 bg-white border-y border-neutral-200/70"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
          <div>
            <AppleMaskText delay={0.04} duration={0.72}>
              <p className="text-xs font-mono uppercase tracking-[0.24em] text-blue-600 font-medium mb-3">
                Credentials
              </p>
            </AppleMaskText>
            <AppleMaskText delay={0.12} duration={0.85}>
              <h2 className="text-3xl md:text-5xl font-display font-bold tracking-tight text-neutral-900">
                Verified{" "}
                <span className="font-serif italic font-normal text-neutral-400">
                  Certifications
                </span>
              </h2>
            </AppleMaskText>
          </div>
          <AppleMaskText delay={0.18} duration={0.78}>
            <p className="text-sm text-neutral-500">
              Select any row to inspect the credential.
            </p>
          </AppleMaskText>
        </div>

        {/* Editorial Credential Ledger */}
        <LuxuryReveal y={20} delay={0.1} duration={0.78}>
          <div className="bg-white rounded-2xl border border-neutral-200 shadow-[0_2px_20px_rgba(17,17,17,0.03)] overflow-hidden">
          <AnimatePresence>
            {visibleCertificates.map((cert, index) => (
              <motion.button
                key={`${cert.title}-${cert.issuer}-${cert.year}`}
                type="button"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2, delay: index * 0.03 }}
                onClick={() => setSelectedCert(cert)}
                className="w-full text-left group grid grid-cols-1 md:grid-cols-12 items-center gap-3 px-6 py-5 border-b border-neutral-200/80 last:border-b-0 hover:bg-neutral-50/90 transition-colors cursor-pointer"
              >
                <span className="md:col-span-2 font-mono text-xs tabular-nums text-neutral-400 group-hover:text-blue-600 transition-colors">
                  {cert.year}
                </span>

                <span className="md:col-span-5 font-display font-bold text-lg md:text-xl text-neutral-900 group-hover:text-blue-600 group-hover:translate-x-1 transition-all duration-150">
                  {cert.title}
                </span>

                <span className="md:col-span-4 text-sm text-neutral-500">
                  {cert.issuer}
                </span>

                <span className="md:col-span-1 hidden md:flex justify-end text-neutral-400 group-hover:text-neutral-900 transition-colors">
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </motion.button>
            ))}
          </AnimatePresence>
          </div>
        </LuxuryReveal>

        {/* Toggle Button */}
        {allCertificates.length > 5 && (
          <div className="mt-10 flex justify-center">
            <Button
              variant="outline"
              onClick={() => setShowAll(!showAll)}
              className="rounded-full px-6 py-2.5 h-auto border-neutral-200 bg-white text-neutral-900 text-sm font-medium hover:border-neutral-900 hover:bg-neutral-50 hover:text-neutral-900 cursor-pointer transition-colors"
            >
              {showAll
                ? "Show Fewer"
                : `View All ${allCertificates.length} Credentials`}
              {showAll ? (
                <ChevronUp className="ml-2 w-4 h-4" />
              ) : (
                <ChevronDown className="ml-2 w-4 h-4" />
              )}
            </Button>
          </div>
        )}

        {/* Dialog Preview */}
        <Dialog
          open={!!selectedCert}
          onOpenChange={(open) => !open && setSelectedCert(null)}
        >
          <DialogContent className="max-w-4xl p-0 overflow-hidden bg-white border-neutral-200 rounded-2xl">
            <div className="aspect-[4/3] w-full bg-neutral-50">
              {selectedCert && (
                <img
                  src={selectedCert.image}
                  alt={selectedCert.title}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain"
                />
              )}
            </div>

            <div className="p-6 bg-white border-t border-neutral-200">
              <DialogHeader className="text-left">
                <DialogTitle className="text-2xl font-display font-bold text-neutral-900">
                  {selectedCert?.title}
                </DialogTitle>
                <DialogDescription className="text-neutral-500 pt-1">
                  {selectedCert?.issuer} · {selectedCert?.year}
                </DialogDescription>
              </DialogHeader>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
}