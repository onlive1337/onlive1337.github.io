"use client"
import Link from "next/link"
import { usePathname } from "next/navigation"
import React, { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { Home, Briefcase, FolderGit2, FileText } from 'lucide-react'
import { ThemeToggle } from './ThemeToggle'

const navigation = [
  { name: "Home", href: "/", icon: Home },
  { name: "Experience", href: "/experience", icon: Briefcase },
  { name: "Portfolio", href: "/portfolio", icon: FolderGit2 },
  { name: "Resume", href: "/resume", icon: FileText },
] as const;

function normalizePath(path: string): string {
  if (path === "/") return "/";
  return path.replace(/\/+$/, "") || "/";
}

export function Navigation() {
  const pathname = normalizePath(usePathname() || "/");
  const [isMobileVisible, setIsMobileVisible] = useState(true);
  const lastScrollY = React.useRef(0);

  useEffect(() => {
    lastScrollY.current = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const scrollDelta = currentScrollY - lastScrollY.current;

      if (scrollDelta > 6 && currentScrollY > 60) {
        setIsMobileVisible(false);
      } else if (scrollDelta < -6 || currentScrollY <= 60) {
        setIsMobileVisible(true);
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Desktop compact floating top bar */}
      <header className="fixed top-5 left-1/2 -translate-x-1/2 z-40 hidden sm:flex items-center gap-2 print:hidden">
        <nav
          aria-label="Primary navigation"
          className="flex items-center gap-0.5 p-1 rounded-full bg-surface/85 backdrop-blur-md border border-border shadow-sm"
        >
          {navigation.map((item) => {
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.name}
                href={item.href}
                className={`relative px-4 py-1.5 text-xs font-medium rounded-full transition-colors select-none ${
                  isActive
                    ? "text-accent-fg"
                    : "text-fg-muted hover:text-fg"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="active-nav-desktop"
                    className="absolute inset-0 bg-accent rounded-full -z-10"
                    transition={{ type: "spring", stiffness: 320, damping: 32 }}
                  />
                )}
                {item.name}
              </Link>
            );
          })}
        </nav>

        <ThemeToggle className="shadow-sm bg-surface/85 backdrop-blur-md" />
      </header>

      {/* Mobile floating bottom bar */}
      <motion.div
        initial={{ y: 0 }}
        animate={{ y: isMobileVisible ? 0 : "160%" }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="fixed bottom-4 left-3 right-3 z-40 flex sm:hidden items-center gap-2 select-none print:hidden"
      >
        <nav
          aria-label="Mobile navigation"
          className="flex flex-1 min-w-0 h-14 items-center justify-between px-1.5 rounded-full bg-surface/90 backdrop-blur-md border border-border shadow-lg"
        >
          {navigation.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.name}
                href={item.href}
                className="relative flex flex-col items-center justify-center flex-1 min-w-0 h-11 rounded-full"
              >
                {isActive && (
                  <motion.span
                    layoutId="active-nav-mobile"
                    className="absolute inset-0 bg-accent rounded-full"
                    transition={{ type: "spring", stiffness: 320, damping: 32 }}
                  />
                )}
                <Icon
                  className={`relative z-10 h-4 w-4 transition-colors ${
                    isActive ? "text-accent-fg" : "text-fg-muted"
                  }`}
                />
                <span
                  className={`relative z-10 mt-0.5 text-[10px] leading-none font-medium tracking-tight transition-colors ${
                    isActive ? "text-accent-fg" : "text-fg-muted"
                  }`}
                >
                  {item.name}
                </span>
              </Link>
            );
          })}
        </nav>

        <ThemeToggle className="h-14 w-14 shadow-lg bg-surface/90 backdrop-blur-md" />
      </motion.div>
    </>
  );
}
