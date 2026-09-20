"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { site, type NavItem } from "@/content/site";
import { PillButton } from "@/components/ui/PillButton";
import { cn } from "@/lib/cn";

export function Nav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);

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
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        setOpenMenu(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-colors",
        scrolled || open ? "bg-paper border-b border-rule" : "bg-transparent",
      )}
      style={{
        transitionDuration: "var(--duration-fast)",
        transitionTimingFunction: "var(--ease)",
      }}
    >
      <div
        className="mx-auto flex items-center justify-between gap-4"
        style={{
          maxWidth: "var(--container-max)",
          paddingInline: "var(--space-gutter)",
          paddingBlock: "1.1rem",
        }}
      >
        <Link
          href="/"
          className="font-display text-ink no-underline"
          style={{
            letterSpacing: "0.16em",
            fontSize: "var(--text-small)",
          }}
        >
          {site.practice.wordmark}
        </Link>
        <nav className="hidden lg:flex items-center gap-8" aria-label="Primary">
          {site.nav.map((item) => (
            <DesktopItem
              key={item.href + item.label}
              item={item}
              openMenu={openMenu}
              setOpenMenu={setOpenMenu}
            />
          ))}
          <PillButton href="/contact">{site.cta.enquiry}</PillButton>
        </nav>
        <button
          type="button"
          className="lg:hidden bg-transparent border-0 p-2 text-ink"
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
      {open ? (
        <div
          id="mobile-nav"
          className="lg:hidden fixed inset-0 top-[64px] bg-paper overflow-y-auto"
        >
          <nav aria-label="Mobile" className="px-[var(--space-gutter)] py-8 flex flex-col gap-6">
            {site.nav.map((item) => (
              <MobileItem key={item.href + item.label} item={item} />
            ))}
            <PillButton href="/contact">{site.cta.enquiry}</PillButton>
          </nav>
        </div>
      ) : null}
    </header>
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

  if (!item.children) {
    return (
      <Link
        href={item.href}
        className="text-ink no-underline font-sans"
        style={{ fontSize: "var(--text-small)", letterSpacing: "0.04em" }}
      >
        {item.label}
      </Link>
    );
  }

  return (
    <div
      ref={ref}
      className="relative"
      onMouseEnter={() => setOpenMenu(item.label)}
      onMouseLeave={() => setOpenMenu(null)}
    >
      <button
        type="button"
        className="bg-transparent border-0 p-0 text-ink font-sans cursor-pointer"
        style={{ fontSize: "var(--text-small)", letterSpacing: "0.04em" }}
        aria-expanded={expanded}
        aria-controls={id}
        onClick={() => setOpenMenu(expanded ? null : item.label)}
        onKeyDown={(event) => {
          if (event.key === "ArrowDown") {
            event.preventDefault();
            setOpenMenu(item.label);
            const first = ref.current?.querySelector<HTMLAnchorElement>("a");
            first?.focus();
          }
        }}
      >
        {item.label}
      </button>
      {expanded ? (
        <ul
          id={id}
          className="absolute left-0 top-full m-0 list-none bg-paper border border-rule min-w-[16rem] p-3"
        >
          {item.children.map((child) => (
            <li key={child.href + child.label}>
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
          {item.children.map((child) => (
            <li key={child.href + child.label}>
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
