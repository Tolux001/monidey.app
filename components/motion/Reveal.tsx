import type { ReactNode } from "react";

/**
 * Layout wrapper kept intentionally simple.
 *
 * Marketing sections stay visible without JavaScript, which keeps the copy
 * readable for every visitor and for search engines. Motion is used only for
 * real interactions (the menu and the interactive budget card), not to hide
 * content until it scrolls into view.
 */
type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "li" | "section" | "article" | "header";
};

export function Reveal({ children, className, as = "div" }: RevealProps) {
  const Tag = as;
  return <Tag className={className}>{children}</Tag>;
}
