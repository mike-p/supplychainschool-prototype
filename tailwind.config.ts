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
        // Blue variations
        "blue-50": "#E6F4FD",
        "blue-100": "#B3E0FA",
        "blue-200": "#80CCF7",
        "blue-300": "#4DB8F4",
        "blue-400": "#1AA4F1",
        "blue-500": "#158FDD",
        "blue-600": "#1072B0",
        "blue-700": "#0C5583",
        "blue-800": "#083856",
        "blue-900": "#041B29",
        // Secondary colors (complementary to blue)
        teal: "#0D9488",
        cyan: "#06B6D4",
        indigo: "#6366F1",
        // Status colors
        error: "#DC2626",
        success: "#059669",
        warning: "#D97706",
        info: "#158FDD",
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

