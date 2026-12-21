"use client"
import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"
import { useCallback, useEffect, useRef, useState } from "react"
import { flushSync } from "react-dom"

export function ThemeToggle({ className = "" }: { className?: string }) {
  const [mounted, setMounted] = useState(false)
  const { resolvedTheme, setTheme } = useTheme()
  const buttonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const raf = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(raf);
  }, [])

  const isDark = resolvedTheme === 'dark'

  const toggleTheme = useCallback(() => {
    const next = isDark ? 'light' : 'dark'
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    const targetTheme = (next === 'dark') === systemPrefersDark ? 'system' : next

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (!document.startViewTransition || prefersReducedMotion) {
      setTheme(targetTheme)
      return
    }

    const rect = buttonRef.current?.getBoundingClientRect()
    const x = rect ? rect.left + rect.width / 2 : window.innerWidth / 2
    const y = rect ? rect.top + rect.height / 2 : window.innerHeight / 2
    const radius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y),
    )

    const root = document.documentElement
    root.style.setProperty('--vt-x', `${x}px`)
    root.style.setProperty('--vt-y', `${y}px`)
    root.style.setProperty('--vt-r', `${radius}px`)
    root.classList.add('theme-vt')

    const transition = document.startViewTransition(() => {
      flushSync(() => setTheme(targetTheme))
    })

    transition.finished.finally(() => {
      root.classList.remove('theme-vt')
    })
  }, [isDark, setTheme])

  if (!mounted) {
    return (
      <div
        className={`h-9 w-9 shrink-0 rounded-full bg-surface border border-border ${className}`}
        aria-hidden="true"
      />
    )
  }

  return (
    <button
      ref={buttonRef}
      type="button"
      onClick={toggleTheme}
      className={`relative inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-surface hover:bg-surface-subtle border border-border text-fg transition-colors focus-visible:ring-2 focus-visible:ring-border-strong outline-none select-none cursor-pointer ${className}`}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
    >
      <div className="relative h-4 w-4 overflow-hidden pointer-events-none">
        <Sun
          className={`absolute inset-0 h-4 w-4 transform transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isDark
              ? 'translate-y-0 rotate-0 opacity-100'
              : 'translate-y-full rotate-90 opacity-0'
          }`}
        />
        <Moon
          className={`absolute inset-0 h-4 w-4 transform transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isDark
              ? '-translate-y-full -rotate-90 opacity-0'
              : 'translate-y-0 rotate-0 opacity-100'
          }`}
        />
      </div>
    </button>
  )
}
