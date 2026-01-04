declare module "@splidejs/react-splide" {
  import { ComponentType, ReactNode, RefObject } from "react";

  export interface SplideProps {
    options?: Record<string, unknown>;
    hasTrack?: boolean;
    tag?: string;
    id?: string;
    ref?: RefObject<unknown>;
    className?: string;
    "aria-label"?: string;
    children?: ReactNode;
  }

  export interface SplideSlideProps {
    className?: string;
    children?: ReactNode;
  }

  export const Splide: ComponentType<SplideProps>;
  export const SplideSlide: ComponentType<SplideSlideProps>;
}

declare module "@splidejs/react-splide/css";
