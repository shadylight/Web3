"use client"

import { useTheme } from "next-themes"

export function SpaceBackground() {
  const { theme } = useTheme()

  const backgroundStyle =
    theme === "light"
      ? "linear-gradient(to bottom, #ffffff 0%, #f8f9ff 50%, #f0f4ff 100%)"
      : "linear-gradient(to bottom, #0a0a1a 0%, #0f0f23 50%, #050510 100%)"

  return (
    <div className="fixed inset-0 z-0" style={{ background: backgroundStyle }}>
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(${theme === "light" ? "#6366f1" : "#8b5cf6"} 1px, transparent 1px),
            linear-gradient(90deg, ${theme === "light" ? "#6366f1" : "#8b5cf6"} 1px, transparent 1px)
          `,
          backgroundSize: "50px 50px",
        }}
      />
    </div>
  )
}
