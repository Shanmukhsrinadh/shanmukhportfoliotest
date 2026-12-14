import type { ReactNode } from "react";
import { useRef } from "react";
import {
  motion,
  useInView,
  useReducedMotion,
} from "framer-motion";

export const APPLE_EASE = [0.16, 1, 0.3, 1] as const;
export const LUXURY_EASE = APPLE_EASE;

interface LuxuryRevealProps {
  children: ReactNode;
  delay?: number;
  y?: number;
  duration?: number;
  blur?: number;
  scale?: number;
  mode?: "scroll" | "mount";
  ready?: boolean;
  className?: string;
}

export function LuxuryReveal({
  children,
  delay = 0,
  y = 18,
  duration = 0.78,
  blur = 0,
  scale = 0.99,
  mode = "scroll",
  ready = true,
  className = "",
}: LuxuryRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: "some" });
  const shouldReduceMotion = useReducedMotion();

  const hidden = shouldReduceMotion
    ? { opacity: 0 }
    : blur > 0
      ? { opacity: 0, y, scale, filter: `blur(${blur}px)` }
      : { opacity: 0, y, scale };

  const visible = shouldReduceMotion
    ? { opacity: 1 }
    : blur > 0
      ? { opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }
      : { opacity: 1, y: 0, scale: 1 };

  const active = mode === "mount" ? ready : inView;

  return (
    <div ref={ref} className={className}>
      <motion.div
        initial={hidden}
        animate={active ? visible : hidden}
        transition={{ duration, delay, ease: APPLE_EASE }}
      >
        {children}
      </motion.div>
    </div>
  );
}

interface AppleMaskTextProps {
  children: ReactNode;
  delay?: number;
  duration?: number;
  mode?: "scroll" | "mount";
  ready?: boolean;
  className?: string;
  as?: "div" | "span";
}

/**
 * Apple Keynote-style masked baseline reveal:
 * Observes the static outer wrapper via useInView({ amount: "some" })
 * and slides content cleanly up out of an overflow-y-clip baseline mask
 * so subheadings, italics, and multi-line paragraphs are always visible and crisp.
 */
export function AppleMaskText({
  children,
  delay = 0,
  duration = 0.8,
  mode = "scroll",
  ready = true,
  className = "",
  as = "div",
}: AppleMaskTextProps) {
  const wrapRef = useRef<HTMLDivElement & HTMLSpanElement>(null);
  const inView = useInView(wrapRef, { once: true, amount: "some" });
  const shouldReduceMotion = useReducedMotion();

  const hidden = shouldReduceMotion
    ? { opacity: 0 }
    : { opacity: 0, y: 26 };
  const visible = shouldReduceMotion
    ? { opacity: 1 }
    : { opacity: 1, y: 0 };

  const active = mode === "mount" ? ready : inView;

  if (as === "span") {
    return (
      <span
        ref={wrapRef}
        className={`inline-block overflow-y-clip py-[0.14em] -my-[0.14em] px-[0.04em] -mx-[0.04em] align-baseline ${className}`}
      >
        <motion.span
          initial={hidden}
          animate={active ? visible : hidden}
          transition={{ duration, delay, ease: APPLE_EASE }}
          className="inline-block"
        >
          {children}
        </motion.span>
      </span>
    );
  }

  return (
    <div
      ref={wrapRef}
      className={`block overflow-y-clip py-[0.12em] -my-[0.12em] ${className}`}
    >
      <motion.div
        initial={hidden}
        animate={active ? visible : hidden}
        transition={{ duration, delay, ease: APPLE_EASE }}
        className="flow-root"
      >
        {children}
      </motion.div>
    </div>
  );
}

interface AppleWordSplitProps {
  text: string;
  delay?: number;
  stagger?: number;
  duration?: number;
  mode?: "scroll" | "mount";
  ready?: boolean;
  className?: string;
  wordClassName?: string;
}

/**
 * Word-by-word masked rise animation inspired by Apple product announcements.
 */
export function AppleWordSplit({
  text,
  delay = 0,
  stagger = 0.045,
  duration = 0.78,
  mode = "scroll",
  ready = true,
  className = "",
  wordClassName = "",
}: AppleWordSplitProps) {
  const wrapRef = useRef<HTMLSpanElement>(null);
  const inView = useInView(wrapRef, { once: true, amount: "some" });
  const shouldReduceMotion = useReducedMotion();
  const words = text.split(" ");
  const active = mode === "mount" ? ready : inView;

  if (shouldReduceMotion) {
    return <span className={className}>{text}</span>;
  }

  return (
    <span ref={wrapRef} className={className}>
      {words.map((word, idx) => (
        <span
          key={`${word}-${idx}`}
          className="inline-block overflow-y-clip py-[0.14em] -my-[0.14em] align-baseline"
        >
          <motion.span
            initial={{ opacity: 0, y: 24 }}
            animate={
              active ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }
            }
            transition={{
              duration,
              delay: delay + idx * stagger,
              ease: APPLE_EASE,
            }}
            className={`inline-block ${wordClassName}`}
          >
            {word}
          </motion.span>
          {idx < words.length - 1 ? "\u00A0" : ""}
        </span>
      ))}
    </span>
  );
}

export interface ScrubSegment {
  text: string;
  className?: string;
  render?: (animatedText: ReactNode) => ReactNode;
}

/**
 * Apple Keynote word-by-word cascade for editorial quotes:
 * Every word rises and illuminates crisply to 100% visibility once in view.
 */
export function AppleScrollQuote({
  segments,
  className = "",
}: {
  segments: ScrubSegment[];
  className?: string;
}) {
  const ref = useRef<HTMLQuoteElement>(null);
  const inView = useInView(ref, { once: true, amount: "some" });
  const shouldReduceMotion = useReducedMotion();

  const flatTokens = segments.flatMap((seg, segIdx) => {
    if (seg.render) {
      return [{ segIdx, word: seg.text, seg }];
    }
    return seg.text.split(" ").map((word) => ({
      segIdx,
      word,
      seg,
    }));
  });

  if (shouldReduceMotion) {
    return (
      <blockquote ref={ref} className={className}>
        {segments.map((seg, idx) =>
          seg.render ? (
            <span key={idx}>
              {seg.render(seg.text)}
              {idx < segments.length - 1 ? " " : ""}
            </span>
          ) : (
            <span key={idx} className={seg.className}>
              {seg.text}
              {idx < segments.length - 1 ? " " : ""}
            </span>
          )
        )}
      </blockquote>
    );
  }

  return (
    <blockquote ref={ref} className={className}>
      {flatTokens.map((token, idx) => {
        const content = token.seg.render ? (
          token.seg.render(token.word)
        ) : (
          <span className={token.seg.className}>{token.word}</span>
        );

        return (
          <span
            key={`${token.segIdx}-${idx}`}
            className="inline-block overflow-y-clip py-[0.14em] -my-[0.14em] align-baseline"
          >
            <motion.span
              initial={{ opacity: 0, y: 18 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
              transition={{
                duration: 0.68,
                delay: idx * 0.025,
                ease: APPLE_EASE,
              }}
              className="inline-block"
            >
              {content}
            </motion.span>
            {idx < flatTokens.length - 1 ? "\u00A0" : ""}
          </span>
        );
      })}
    </blockquote>
  );
}
