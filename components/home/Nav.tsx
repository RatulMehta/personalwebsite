"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useId, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { easeOut } from "@/lib/motion";
import { Container } from "@/components/ui/Container";
import { cn } from "@/components/ui/cn";

type NavLink = { label: string; href: string; external?: boolean; ariaLabel?: string };

const links: NavLink[] = [
  { label: "work", href: "/#work" },
  { label: "shipped products", href: "/projects-portfolio" },
  { label: "ai builds", href: "/tools" },
  { label: "journey", href: "/#journey" },
  // Ratul's résumé lives at public/Ratul_Mehta_Resume.pdf.
  { label: "résumé ↗", href: "/Ratul_Mehta_Resume.pdf", external: true, ariaLabel: "résumé (PDF, opens in a new tab)" },
];

function Wordmark() {
  return (
    <Link href="/" aria-label="Ratul Mehta, home" className="inline-flex items-center rounded-md">
      {/* Ratul's own logo mark (रतुल / Mehta), background made transparent. */}
      <Image
        src="/logo.png"
        alt="Ratul Mehta"
        width={286}
        height={272}
        priority
        className="h-11 w-auto transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-rotate-2"
      />
    </Link>
  );
}

function NavItem({ link, onNavigate, large }: { link: NavLink; onNavigate?: () => void; large?: boolean }) {
  const cls = cn(
    "rounded-full transition-colors duration-150",
    large
      ? "block px-1 py-3 font-display text-[28px] font-bold tracking-[-0.025em]"
      : "px-3 py-1.5 text-[15px] font-medium",
  );
  const linkCls = cn(cls, "text-ink-soft hover:bg-surface-sunk hover:text-ink");
  if (link.external) {
    return (
      <a
        href={link.href}
        target="_blank"
        rel="noopener"
        aria-label={link.ariaLabel}
        onClick={onNavigate}
        className={linkCls}
      >
        {link.label}
      </a>
    );
  }
  return (
    <Link
      href={link.href}
      onClick={onNavigate}
      className={linkCls}
    >
      {link.label}
    </Link>
  );
}

export function Nav() {
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  const menuId = useId();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper/80 backdrop-blur-md supports-[backdrop-filter]:bg-paper/70">
      <Container className="flex h-16 items-center justify-between">
        <Wordmark />

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {links.map((link) => (
              <li key={link.label}>
                <NavItem link={link} />
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          className="inline-flex h-10 items-center gap-2 rounded-full border border-line bg-surface px-4 font-mono text-[12px] font-medium tracking-[0.08em] uppercase md:hidden"
          aria-expanded={open}
          aria-controls={menuId}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "close" : "menu"}
          <span aria-hidden className="relative block h-2.5 w-3.5">
            <span
              className={cn(
                "absolute left-0 h-[1.5px] w-full bg-ink transition-transform duration-200",
                open ? "top-1 rotate-45" : "top-0",
              )}
            />
            <span
              className={cn(
                "absolute left-0 h-[1.5px] w-full bg-ink transition-transform duration-200",
                open ? "top-1 -rotate-45" : "top-2",
              )}
            />
          </span>
        </button>
      </Container>

      <AnimatePresence>
        {open ? (
          <motion.nav
            id={menuId}
            aria-label="Primary"
            className="border-t border-line bg-paper md:hidden"
            initial={reduce ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: reduce ? 0 : 0.25, ease: easeOut }}
          >
            <Container className="py-4">
              <ul className="flex flex-col">
                {links.map((link) => (
                  <li key={link.label} className="border-b border-line last:border-b-0">
                    <NavItem link={link} large onNavigate={() => setOpen(false)} />
                  </li>
                ))}
              </ul>
            </Container>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
