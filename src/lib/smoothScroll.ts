import Lenis from "lenis";

let rootLenisInstance: Lenis | null = null;
const activeLenisInstances = new Set<Lenis>();

export function setLenisInstance(instance: Lenis | null) {
  rootLenisInstance = instance;
}

export function getLenis(): Lenis | null {
  return rootLenisInstance;
}

export function registerLenisInstance(instance: Lenis) {
  activeLenisInstances.add(instance);
}

export function unregisterLenisInstance(instance: Lenis) {
  activeLenisInstances.delete(instance);
}

export function tickLenisInstances(time: number) {
  activeLenisInstances.forEach((instance) => {
    instance.raf(time);
  });
}

export interface SmoothScrollOptions {
  offset?: number;
  immediate?: boolean;
  duration?: number;
  force?: boolean;
}

/**
 * Scrolls smoothly via the active Lenis instance (with graceful native fallback).
 */
export function smoothScrollTo(
  target: string | number | HTMLElement,
  options: SmoothScrollOptions = {}
) {
  if (rootLenisInstance) {
    rootLenisInstance.scrollTo(target, {
      offset: options.offset ?? 0,
      immediate: options.immediate,
      duration: options.duration,
      force: options.force,
    });
    return;
  }

  if (typeof target === "number") {
    window.scrollTo({
      top: target,
      behavior: options.immediate ? "auto" : "smooth",
    });
    return;
  }

  const el =
    typeof target === "string"
      ? document.querySelector<HTMLElement>(target)
      : target;

  if (el) {
    const top =
      el.getBoundingClientRect().top + window.scrollY + (options.offset ?? 0);
    window.scrollTo({
      top: Math.max(0, top),
      behavior: options.immediate ? "auto" : "smooth",
    });
  }
}
