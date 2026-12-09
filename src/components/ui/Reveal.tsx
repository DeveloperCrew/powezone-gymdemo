"use client";

import type { CSSProperties, ElementType, ReactNode } from "react";
import { useInView } from "@/hooks/useInView";
import { clsx } from "@/lib/clsx";

export type RevealVariant = "up" | "down" | "left" | "right" | "scale" | "fade" | "grow" | "clip-left";

interface RevealProps {
  as?: "div" | "section" | "article" | "li" | "p" | "h2" | "h3" | "span" | "blockquote";
  variant?: RevealVariant;
  /** Delay in ms before the animation starts once visible */
  delay?: number;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
}

/**
 * Wraps any element and plays an entrance animation the first time it scrolls into view.
 * Uses a CSS animation (not a transition) so hover transforms on the same element keep working afterwards.
 */
export default function Reveal({ as = "div", variant = "up", delay = 0, className, style, children }: RevealProps) {
  const Tag = as as ElementType;
  const { ref, inView } = useInView<HTMLElement>();

  return (
    <Tag
      ref={ref}
      data-variant={variant}
      className={clsx("reveal", inView && "is-visible", className)}
      style={{ ...style, ["--reveal-delay" as string]: `${delay}ms` }}
    >
      {children}
    </Tag>
  );
}
