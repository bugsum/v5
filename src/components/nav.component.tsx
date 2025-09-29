// components/FloatNav.tsx
"use client";

import { BookOpen, Code, Home, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useState } from "react";
import { ThemeSwitch } from "./theme.component";

type NavItem = {
  href: string;
  label: string;
  Icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  ariaLabel?: string;
};

const NAV_ITEMS: NavItem[] = [
  { href: "/", label: "Home", Icon: Home, ariaLabel: "Home" },
  { href: "/projects", label: "Projects", Icon: Code, ariaLabel: "Projects" },
  { href: "/blog", label: "Blog", Icon: BookOpen, ariaLabel: "Blog" },
];

export default function Navigation() {
  const pathname = usePathname() || "/";
  const [open, setOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      {/* Desktop floating pill (center-top) */}
      <nav
        aria-label="Primary"
        className="fixed top-6 left-1/2 z-50 hidden -translate-x-1/2 transform md:flex"
      >
        <div className="border-border bg-card/70 flex w-full max-w-3xl items-center justify-between gap-4 rounded-full border px-4 py-2 shadow-md backdrop-blur-lg transition-all duration-200">
          <ul className="flex items-center gap-2">
            {NAV_ITEMS.map(({ href, label, Icon }) => (
              <li key={href}>
                <Link
                  href={href}
                  className={`group flex items-center gap-3 rounded-full px-3 py-2 text-sm font-medium transition ${
                    isActive(href)
                      ? "bg-accent text-accent-foreground scale-105"
                      : "hover:bg-muted text-foreground"
                  } focus-visible:ring-ring focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2`}
                  aria-current={isActive(href) ? "page" : undefined}
                >
                  <Icon className="h-5 w-5" />
                  <span className="hidden lg:inline">{label}</span>
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <div className="px-1">
              <ThemeSwitch />
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile floating bottom bar */}
      <nav
        aria-label="Primary mobile"
        className="fixed bottom-5 left-1/2 z-50 -translate-x-1/2 transform md:hidden"
      >
        <div className="border-border bg-card/80 flex w-[92vw] max-w-xl items-center justify-between rounded-2xl border px-3 py-2 shadow-lg backdrop-blur-md">
          {/* <div className="flex items-center gap-2">
            {NAV_ITEMS.slice(0, 3).map(({ href, Icon }) => (
              <Link
                key={href}
                href={href}
                className={`rounded-lg p-2 transition ${
                  isActive(href)
                    ? "bg-accent text-accent-foreground"
                    : "hover:bg-muted text-foreground"
                }`}
                aria-label={href}
              >
                <Icon className="h-5 w-5" />
              </Link>
            ))}
          </div> */}

          <div className="flex items-center gap-2">
            <div className="p-1">
              <ThemeSwitch />
            </div>
            <button
              aria-controls="mobile-menu"
              aria-expanded={open}
              onClick={() => setOpen((s) => !s)}
              className="focus-visible:ring-ring rounded-lg p-2 focus:outline-none focus-visible:ring-2"
            >
              {open ? (
                <X className="text-foreground h-6 w-6" />
              ) : (
                <Menu className="text-foreground h-6 w-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile slide-up menu */}
        <div
          id="mobile-menu"
          className={`border-border bg-popover/90 fixed inset-x-0 bottom-20 z-50 transform rounded-2xl border shadow-xl backdrop-blur-md transition-all duration-300 ${
            open
              ? "pointer-events-auto translate-y-0 opacity-100"
              : "pointer-events-none translate-y-6 opacity-0"
          }`}
          role="dialog"
          aria-modal={open}
        >
          <div className="p-4">
            <div className="mb-3 flex items-center justify-between">
              <div className="text-popover-foreground text-sm font-semibold">
                Navigation
              </div>
              <button
                onClick={() => setOpen(false)}
                className="focus-visible:ring-ring rounded-md p-2 focus:outline-none focus-visible:ring-2"
                aria-label="Close menu"
              >
                <X className="text-foreground h-5 w-5" />
              </button>
            </div>

            <ul className="grid grid-cols-1 gap-2">
              {NAV_ITEMS.map(({ href, label, Icon }) => (
                <li key={href}>
                  <Link
                    href={href}
                    onClick={() => setOpen(false)}
                    className={`flex items-center gap-3 rounded-lg px-3 py-2 transition ${
                      isActive(href)
                        ? "bg-accent text-accent-foreground"
                        : "hover:bg-muted text-foreground"
                    } focus-visible:ring-ring focus:outline-none focus-visible:ring-2`}
                    aria-current={isActive(href) ? "page" : undefined}
                  >
                    <Icon className="h-5 w-5" />
                    <span>{label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
}
