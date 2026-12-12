"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Brand, BrandMark } from "@/components/layout/Brand";
import { Close, Menu } from "@/components/ui/Icons";
import { primaryNav } from "@/lib/site";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <header className="site-header" data-scrolled={scrolled ? "true" : "false"}>
        <div className="container header__inner">
          <Brand />

          <nav className="nav" aria-label="Main navigation">
            {primaryNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="nav__link"
                data-active={isActive(item.href) ? "true" : "false"}
                aria-current={isActive(item.href) ? "page" : undefined}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="header__actions">
            <Link href="/early-access" className="btn btn--sm">
              Get early access
            </Link>
            <button
              type="button"
              className="menu-btn"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label="Open menu"
              onClick={() => setOpen(true)}
            >
              <Menu />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            className="sheet"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            initial={reduce ? false : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: 0.24, ease: [0.22, 0.61, 0.36, 1] }}
          >
            <div className="sheet__top">
              <Link href="/" className="brand" aria-label="MoniDey home" onClick={() => setOpen(false)}>
                <BrandMark />
                <span className="brand__word">
                  Moni<span>Dey</span>
                </span>
              </Link>
              <button
                type="button"
                className="sheet__close"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                autoFocus
              >
                <Close />
              </button>
            </div>

            <nav className="sheet__nav" aria-label="Mobile navigation">
              <Link href="/" className="sheet__link" onClick={() => setOpen(false)}>
                Home <span>01</span>
              </Link>
              {primaryNav.map((item, index) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="sheet__link"
                  onClick={() => setOpen(false)}
                >
                  {item.label} <span>{String(index + 2).padStart(2, "0")}</span>
                </Link>
              ))}
            </nav>

            <div className="sheet__foot">
              <Link href="/early-access" className="btn btn--mint btn--block" onClick={() => setOpen(false)}>
                Get early access
              </Link>
              <p className="sheet__note">
                MoniDey is in development. Early access requests help us prepare a thoughtful
                first release.
              </p>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
