"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { audienceHub } from "@/content/pages/audiences";
import { site, type NavItem } from "@/content/site";
import { PillButton } from "@/components/ui/PillButton";
import { cn } from "@/lib/cn";

export function Nav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setOpenMenu(null);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;

    const panel = panelRef.current;
    const first = panel?.querySelector<HTMLElement>("a, button");
    first?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus();
        return;
      }
      if (event.key !== "Tab" || !panel) return;
      const focusable = [
        ...panel.querySelectorAll<HTMLElement>("a[href], button:not([disabled])"),
      ];
      if (focusable.length === 0) return;
      const firstEl = focusable[0];
      const lastEl = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === firstEl) {
        event.preventDefault();
        lastEl.focus();
      } else if (!event.shiftKey && document.activeElement === lastEl) {
        event.preventDefault();
        firstEl.focus();
      }
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenMenu(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-50 bg-paper transition-colors relative",
          scrolled || open ? "border-b border-rule" : "border-b border-transparent",
        )}
        style={{
          transitionDuration: "var(--duration-fast)",
          transitionTimingFunction: "var(--ease)",
        }}
      >
        <div
          className="relative mx-auto flex items-center justify-between"
          style={{
            maxWidth: "var(--container-max)",
            paddingInline: "var(--space-gutter)",
            paddingBlock: "1.2rem",
          }}
        >
          <Link
            href="/"
            className="shrink-0 font-display text-ink no-underline"
            style={{
              fontSize: "clamp(1.75rem, 1.3rem + 1.6vw, 2.35rem)",
              letterSpacing: "0.01em",
              lineHeight: 1,
            }}
          >
            {site.practice.logo}
          </Link>
          <nav className="hidden xl:flex items-center gap-4" aria-label="Primary">
            {site.nav
              .filter((item) => item.label !== "Contact")
              .map((item) => (
                <DesktopItem
                  key={item.href}
                  item={item}
                  openMenu={openMenu}
                  setOpenMenu={setOpenMenu}
                />
              ))}
          </nav>
          <div className="flex items-center justify-end gap-3 relative z-10">
            <span className="hidden xl:inline-flex">
              <PillButton href="/contact">{site.cta.book}</PillButton>
            </span>
            <button
              ref={menuButtonRef}
              type="button"
              className="xl:hidden bg-transparent border-0 p-2 text-ink"
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? "Close navigation" : "Open navigation"}
              onClick={() => setOpen((value) => !value)}
            >
              <span className="sr-only">{open ? "Close" : "Menu"}</span>
              <span aria-hidden className="block w-6 h-[2px] bg-ink mb-1.5" />
              <span aria-hidden className="block w-6 h-[2px] bg-ink mb-1.5" />
              <span aria-hidden className="block w-6 h-[2px] bg-ink" />
            </button>
          </div>
        </div>
        {open ? (
          <div
            ref={panelRef}
            id="mobile-nav"
            className="xl:hidden absolute inset-x-0 top-full bg-paper border-b border-rule overflow-y-auto max-h-[calc(100svh-5rem)]"
          >
            <nav
              aria-label="Mobile"
              className="px-[var(--space-gutter)] py-8 flex flex-col gap-6"
            >
              {site.nav.map((item) => (
                <MobileItem key={item.href + item.label} item={item} />
              ))}
              <PillButton href="/contact">{site.cta.book}</PillButton>
            </nav>
          </div>
        ) : null}
      </header>
    </>
  );
}

function DesktopItem({
  item,
  openMenu,
  setOpenMenu,
}: {
  item: NavItem;
  openMenu: string | null;
  setOpenMenu: (value: string | null) => void;
}) {
  const id = useId();
  const ref = useRef<HTMLDivElement>(null);
  const expanded = openMenu === item.label;
  const linkClass =
    "whitespace-nowrap text-ink no-underline font-sans uppercase bg-transparent border-0 p-0 cursor-pointer";
  const linkStyle = {
    fontSize: "0.7rem",
    letterSpacing: "0.12em",
  } as const;

  if (!item.children) {
    return (
      <Link href={item.href} className={linkClass} style={linkStyle}>
        {item.label}
      </Link>
    );
  }

  return (
    <div
      ref={ref}
      className="relative flex items-center"
      onMouseEnter={() => setOpenMenu(item.label)}
      onMouseLeave={() => setOpenMenu(null)}
    >
      <button
        type="button"
        className={linkClass}
        style={linkStyle}
        aria-expanded={expanded}
        aria-controls={id}
        aria-haspopup="true"
        onClick={() => setOpenMenu(expanded ? null : item.label)}
        onKeyDown={(event) => {
          if (event.key === "ArrowDown") {
            event.preventDefault();
            setOpenMenu(item.label);
            // The list renders on the next frame.
            requestAnimationFrame(() => ref.current?.querySelector("a")?.focus());
          }
        }}
      >
        {item.label}
      </button>
      {expanded ? (
        <ul
          id={id}
          className="absolute left-0 top-full m-0 list-none bg-paper border border-rule min-w-[16rem] p-3 z-10"
        >
          {item.children.map((child) => (
            <li key={child.href}>
              <Link
                href={child.href}
                className="block px-3 py-2 text-ink no-underline"
                style={{ fontSize: "var(--text-small)" }}
              >
                {child.label}
              </Link>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

function MobileItem({ item }: { item: NavItem }) {
  const [open, setOpen] = useState(false);

  if (!item.children) {
    return (
      <Link href={item.href} className="font-display text-ink no-underline text-h2">
        {item.label}
      </Link>
    );
  }

  return (
    <div>
      <button
        type="button"
        className="bg-transparent border-0 p-0 font-display text-ink text-h2 cursor-pointer"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        {item.label}
      </button>
      {open ? (
        <ul className="mt-3 ml-1 list-none p-0 flex flex-col gap-2">
          {[{ label: audienceHub.heading, href: item.href }, ...item.children].map((child) => (
            <li key={child.href}>
              <Link
                href={child.href}
                className="text-ink-soft no-underline"
                style={{ fontSize: "var(--text-body)" }}
              >
                {child.label}
              </Link>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
