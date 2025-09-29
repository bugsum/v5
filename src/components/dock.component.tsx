"use client";

import { Github, Linkedin, Twitter } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { dockItems } from "~/lib/constants";
import { ThemeSwitch } from "./theme.component";

type SocialLink = {
  name: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
};

type DockProps = {
  socialLinks?: SocialLink[];
  showThemeSwitch?: boolean;
  className?: string;
};

export function Dock({
  socialLinks = [
    { name: "GitHub", href: "https://github.com/yourprofile", icon: Github },
    { name: "Twitter", href: "https://twitter.com/yourprofile", icon: Twitter },
    {
      name: "LinkedIn",
      href: "https://linkedin.com/in/yourprofile",
      icon: Linkedin,
    },
  ],
  showThemeSwitch = true,
  className = "",
}: DockProps) {
  const pathname = usePathname();
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <header
      className={`fixed top-4 left-1/2 z-50 -translate-x-1/2 px-2 sm:px-0 ${className}`}
    >
      <nav className="bg-background/80 flex items-center gap-2 rounded-xl border p-2 shadow-lg backdrop-blur-md sm:p-3">
        {/* Main dock items */}
        {dockItems.map((item, index) => {
          const isActive =
            pathname === item.href ||
            (item.href !== "/" && pathname.startsWith(item.href));

          const isDimmed =
            hoveredIndex !== null && hoveredIndex !== index && !isActive;

          return (
            <Link
              key={item.name}
              href={item.href}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              onFocus={() => setHoveredIndex(index)}
              onBlur={() => setHoveredIndex(null)}
              className={`group hover:bg-primary/70 hover:text-primary-foreground relative flex items-center justify-center rounded-xl p-3 transition-all duration-300 ${isDimmed ? "opacity-50" : "opacity-100"} ${isActive ? "bg-primary text-primary-foreground" : ""} `}
              aria-label={item.name}
            >
              <item.icon className="h-5 w-5" />

              {/* Tooltip (hidden on mobile) */}
              <span className="bg-primary text-primary-foreground after:border-t-primary pointer-events-none absolute -top-10 left-1/2 hidden -translate-x-1/2 rounded-md px-2 py-1 text-[10px] whitespace-nowrap opacity-0 shadow-md transition-all duration-200 group-hover:-translate-y-1 group-hover:opacity-100 after:absolute after:top-full after:left-1/2 after:-translate-x-1/2 after:border-4 after:border-transparent sm:-top-12 sm:block sm:px-4 sm:py-2 sm:text-xs">
                {item.name}
              </span>
            </Link>
          );
        })}

        {dockItems.length > 0 &&
          (showThemeSwitch || socialLinks.length > 0) && (
            <div className="bg-border mx-1 h-6 w-px sm:mx-2" />
          )}

        {/* Theme Switch */}
        {showThemeSwitch && (
          <>
            <ThemeSwitch />
          </>
        )}

        {/* Social Media */}
        {socialLinks.length > 0 && (
          <div className="hidden items-center gap-1 sm:gap-2 lg:flex">
            <div className="bg-border mx-1 h-6 w-px sm:mx-2" />
            {socialLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="hover:bg-muted flex items-center justify-center rounded-xl p-2 sm:p-3"
                aria-label={link.name}
              >
                <link.icon className="h-5 w-5 sm:h-6 sm:w-6" />
              </Link>
            ))}
          </div>
        )}
      </nav>
    </header>
  );
}
