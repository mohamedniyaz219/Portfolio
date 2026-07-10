"use client"

import { useState, useEffect } from "react"
import { Moon, Sun } from "lucide-react"
import { cn } from "@/lib/utils"

export function ThemeToggle({ className }) {
  // Initialize from localStorage or default to true (dark mode)
  const [isDark, setIsDark] = useState(true)
  const [mounted, setMounted] = useState(false)

  // Mount effect to sync with localStorage
  useEffect(() => {
    setMounted(true)
    const storedTheme = localStorage.getItem("theme")
    // If there is a stored theme and it's 'light', set isDark to false
    if (storedTheme === "light") {
      setIsDark(false)
      document.documentElement.classList.add("light")
    }
  }, [])

  // Update theme when isDark changes (skip initial render cycle to avoid flashing)
  useEffect(() => {
    if (!mounted) return

    if (isDark) {
      document.documentElement.classList.remove("light")
      localStorage.setItem("theme", "dark")
    } else {
      document.documentElement.classList.add("light")
      localStorage.setItem("theme", "light")
    }
  }, [isDark, mounted])

  return (
    <div
      className={cn(
        "relative flex items-center w-16 h-8 p-1 rounded-full cursor-pointer transition-all duration-300",
        "bg-[var(--color-surface-alt)] shadow-[var(--shadow-neo-inset)]",
        className
      )}
      onClick={() => setIsDark(!isDark)}
      role="button"
      tabIndex={0}
      aria-label="Toggle theme"
    >
      {/* Neumorphic Sliding Thumb */}
      <div 
        className={cn(
          "absolute top-1 bottom-1 w-6 rounded-full transition-transform duration-300",
          "bg-[var(--color-surface-tag,var(--color-surface))] shadow-[var(--shadow-neo-sm)]",
          isDark ? "left-1 translate-x-0" : "left-1 translate-x-8"
        )}
      />
      
      {/* Static Icons Container */}
      <div className="relative flex justify-between items-center w-full z-10 px-[2px]">
        <Moon 
          className={cn("w-4 h-4 transition-colors duration-300", isDark ? "text-white" : "text-[var(--color-text-soft)] opacity-70")}
          strokeWidth={isDark ? 2 : 1.5}
        />
        <Sun 
          className={cn("w-4 h-4 transition-colors duration-300", isDark ? "text-[var(--color-text-soft)] opacity-70" : "text-black")}
          strokeWidth={isDark ? 1.5 : 2}
        />
      </div>
    </div>
  )
}
