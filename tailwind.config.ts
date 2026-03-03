import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Brand colors - Blue-based palette
        primary: {
          DEFAULT: "#22384E",
          foreground: "#FFFFFF",
        },
        accent: {
          DEFAULT: "#158FDD",
          foreground: "#FFFFFF",
        },
        // Blue variations (using Tailwind defaults to match prototype)
        "blue-50": "#eff6ff",
        "blue-100": "#dbeafe",
        "blue-200": "#bfdbfe",
        "blue-300": "#93c5fd",
        "blue-400": "#60a5fa",
        "blue-500": "#3b82f6",
        "blue-600": "#2563eb",
        "blue-700": "#1d4ed8",
        "blue-800": "#1e40af",
        "blue-900": "#1e3a8a",
        // Red scale (for errors, alerts) - Tailwind defaults
        "red-50": "#fef2f2",
        "red-100": "#fee2e2",
        "red-200": "#fecaca",
        "red-300": "#fca5a5",
        "red-400": "#f87171",
        "red-500": "#ef4444",
        "red-600": "#dc2626",
        "red-700": "#b91c1c",
        "red-800": "#991b1b",
        "red-900": "#7f1d1d",
        // Amber scale (for warnings) - Tailwind defaults
        "amber-50": "#fffbeb",
        "amber-100": "#fef3c7",
        "amber-200": "#fde68a",
        "amber-300": "#fcd34d",
        "amber-400": "#fbbf24",
        "amber-500": "#f59e0b",
        "amber-600": "#d97706",
        "amber-700": "#b45309",
        "amber-800": "#92400e",
        "amber-900": "#78350f",
        // Yellow scale (for warnings) - Tailwind defaults
        "yellow-50": "#fefce8",
        "yellow-100": "#fef9c3",
        "yellow-200": "#fef08a",
        "yellow-300": "#fde047",
        "yellow-400": "#facc15",
        "yellow-500": "#eab308",
        "yellow-600": "#ca8a04",
        "yellow-700": "#a16207",
        "yellow-800": "#854d0e",
        "yellow-900": "#713f12",
        // Green scale (for success) - Tailwind defaults
        "green-50": "#f0fdf4",
        "green-100": "#dcfce7",
        "green-200": "#bbf7d0",
        "green-300": "#86efac",
        "green-400": "#4ade80",
        "green-500": "#22c55e",
        "green-600": "#16a34a",
        "green-700": "#15803d",
        "green-800": "#166534",
        "green-900": "#14532d",
        // Secondary colors (complementary to blue)
        teal: "#0D9488",
        cyan: "#06B6D4",
        indigo: "#6366F1",
        // Status colors (semantic mappings to Tailwind defaults)
        error: "#dc2626", // red-600
        success: "#16a34a", // green-600 (matching prototype usage)
        warning: "#f59e0b", // amber-500 (matching prototype usage)
        info: "#3b82f6", // blue-500 (matching prototype usage)
        // Neutrals
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
      },
      fontFamily: {
        heading: ["Bitter", "serif"],
        body: ["Inter", "system-ui", "-apple-system", "sans-serif"],
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      lineClamp: {
        2: "2",
        3: "3",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;

