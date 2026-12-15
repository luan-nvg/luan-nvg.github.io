import { useCallback, useState } from "react"

const THEME_COLORS = { light: "#f5f6fb", dark: "#0a0c14" }

// The initial theme is set by the inline script in index.html (saved choice or OS preference).
export function useTheme() {
  const [theme, setTheme] = useState(
    () => document.documentElement.dataset.theme || "light"
  )

  const toggleTheme = useCallback(() => {
    setTheme((current) => {
      const next = current === "dark" ? "light" : "dark"
      document.documentElement.dataset.theme = next
      document.querySelector('meta[name="theme-color"]')?.setAttribute("content", THEME_COLORS[next])
      try {
        localStorage.setItem("theme", next)
      } catch {
        // Private mode: the choice just isn't remembered.
      }
      return next
    })
  }, [])

  return { theme, toggleTheme }
}
