import { createContext, useContext } from "react";

interface RouteTransitionState {
  committedLocation: string;
  isTransitionReady: boolean;
}

export const RouteTransitionContext = createContext<RouteTransitionState>({
  committedLocation: "/",
  isTransitionReady: true,
});

export function useCommittedLocation(): string {
  return useContext(RouteTransitionContext).committedLocation;
}

export function useIsTransitionReady(): boolean {
  return useContext(RouteTransitionContext).isTransitionReady;
}
