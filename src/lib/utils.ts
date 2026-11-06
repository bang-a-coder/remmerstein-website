import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

// Teaches tailwind-merge the design tokens. Without this it reads text-fine as a colour
// and silently drops the real colour class next to it.
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: ["fine", "body", "lead", "title", "subhead", "heading", "display", "hero"],
      spacing: ["f5", "f8", "f13", "f21", "f34", "f55", "f89", "f144", "gutter", "section"],
      radius: ["card", "image"],
      shadow: ["card"],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export type WithoutChild<T> = T extends { child?: unknown } ? Omit<T, "child"> : T;
export type WithoutChildren<T> = T extends { children?: unknown } ? Omit<T, "children"> : T;
export type WithoutChildrenOrChild<T> = WithoutChildren<WithoutChild<T>>;
export type WithElementRef<T, U extends HTMLElement = HTMLElement> = T & { ref?: U | null };
