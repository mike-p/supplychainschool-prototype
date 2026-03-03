/**
 * Design System Tokens
 * 
 * Brand colors and semantic mappings for Supply Chain Sustainability School
 */

export const colors = {
  // Brand / Core - Blue-based palette
  primary: "#22384E", // Navy
  accent: "#158FDD", // Bright Blue
  
  // Blue variations (using Tailwind defaults that match prototype)
  blue50: "#eff6ff", // Tailwind default
  blue100: "#dbeafe", // Tailwind default
  blue200: "#bfdbfe", // Tailwind default
  blue300: "#93c5fd", // Tailwind default
  blue400: "#60a5fa", // Tailwind default
  blue500: "#3b82f6", // Tailwind default
  blue600: "#2563eb", // Tailwind default
  blue700: "#1d4ed8", // Tailwind default
  blue800: "#1e40af", // Tailwind default
  blue900: "#1e3a8a", // Tailwind default
  
  // Red scale (for errors, alerts) - Tailwind defaults
  red50: "#fef2f2",
  red100: "#fee2e2",
  red200: "#fecaca",
  red300: "#fca5a5",
  red400: "#f87171",
  red500: "#ef4444",
  red600: "#dc2626",
  red700: "#b91c1c",
  red800: "#991b1b",
  red900: "#7f1d1d",
  
  // Amber scale (for warnings) - Tailwind defaults
  amber50: "#fffbeb",
  amber100: "#fef3c7",
  amber200: "#fde68a",
  amber300: "#fcd34d",
  amber400: "#fbbf24",
  amber500: "#f59e0b",
  amber600: "#d97706",
  amber700: "#b45309",
  amber800: "#92400e",
  amber900: "#78350f",
  
  // Yellow scale (for warnings) - Tailwind defaults
  yellow50: "#fefce8",
  yellow100: "#fef9c3",
  yellow200: "#fef08a",
  yellow300: "#fde047",
  yellow400: "#facc15",
  yellow500: "#eab308",
  yellow600: "#ca8a04",
  yellow700: "#a16207",
  yellow800: "#854d0e",
  yellow900: "#713f12",
  
  // Green scale (for success) - Tailwind defaults
  green50: "#f0fdf4",
  green100: "#dcfce7",
  green200: "#bbf7d0",
  green300: "#86efac",
  green400: "#4ade80",
  green500: "#22c55e",
  green600: "#16a34a",
  green700: "#15803d",
  green800: "#166534",
  green900: "#14532d",
  
  // Secondary / Supporting (complementary to blue)
  teal: "#0D9488",
  cyan: "#06B6D4",
  indigo: "#6366F1",
  
  // Status (semantic mappings to Tailwind defaults)
  error: "#dc2626", // red-600
  success: "#16a34a", // green-600 (matching prototype usage)
  warning: "#f59e0b", // amber-500 (matching prototype usage)
  info: "#3b82f6", // blue-500 (matching prototype usage)
  
  // Neutrals
  white: "#FFFFFF",
  neutral50: "#FAFAFA",
  neutral100: "#F5F5F5",
  neutral900: "#171717",
} as const;

export const typography = {
  heading: {
    fontFamily: "Bitter, serif",
    weights: {
      regular: 400,
      semibold: 600,
      bold: 700,
    },
  },
  body: {
    fontFamily: "Inter, system-ui, -apple-system, sans-serif",
    weights: {
      regular: 400,
      medium: 500,
      semibold: 600,
    },
  },
} as const;

export const spacing = {
  xs: "0.25rem", // 4px
  sm: "0.5rem", // 8px
  md: "1rem", // 16px
  lg: "1.5rem", // 24px
  xl: "2rem", // 32px
  "2xl": "3rem", // 48px
  "3xl": "4rem", // 64px
} as const;

