// Colors are CSS variables so the light/dark theme switches without re-rendering.
// Values live in src/index.css under :root[data-theme="light" | "dark"].
export const theme = {
  fonts: {
    body: "'Inter', system-ui, -apple-system, sans-serif",
    display: "'Space Grotesk', 'Inter', system-ui, sans-serif"
  },
  colors: {
    bg: "var(--bg)",
    surface: "var(--surface)",
    surfaceAlt: "var(--surface-alt)",
    dark: "var(--text)",
    accent: "var(--accent)",
    accentHover: "var(--accent-hover)",
    accentLight: "var(--accent-soft)",
    accentBorder: "var(--accent-border)",
    accentText: "var(--accent-text)",
    cyan: "var(--cyan)",
    muted: "var(--muted)",
    border: "var(--border)",
    borderStrong: "var(--border-strong)",
    success: "#10b981",
    successText: "var(--success-text)",
    glass: "var(--glass)",
    glassStrong: "var(--glass-strong)",
    tint: "var(--tint)",
    tintStrong: "var(--tint-strong)",
    navBg: "var(--nav-bg)",
    company: "var(--company)",
    gridLine: "var(--grid-line)",
    blobViolet: "var(--blob-violet)",
    blobCyan: "var(--blob-cyan)"
  },
  gradient: {
    accent: "var(--grad-accent)",
    text: "var(--grad-text)"
  },
  radius: {
    sm: "10px",
    md: "14px",
    lg: "20px",
    xl: "28px"
  },
  shadow: {
    card: "var(--shadow-card)",
    cardHover: "var(--shadow-card-hover)",
    glow: "var(--shadow-glow)",
    glowStrong: "var(--shadow-glow-strong)"
  },
  layout: {
    maxWidth: "1160px",
    navHeight: "72px"
  }
}
