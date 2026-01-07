/**
 * Design System Tokens
 * 
 * Brand colors and semantic mappings for Supply Chain Sustainability School
 */

export const colors = {
  // Brand / Core - Blue-based palette
  primary: "#22384E", // Navy
  accent: "#158FDD", // Bright Blue
  
  // Blue variations
  blue50: "#E6F4FD",
  blue100: "#B3E0FA",
  blue200: "#80CCF7",
  blue300: "#4DB8F4",
  blue400: "#1AA4F1",
  blue500: "#158FDD",
  blue600: "#1072B0",
  blue700: "#0C5583",
  blue800: "#083856",
  blue900: "#041B29",
  
  // Secondary / Supporting (complementary to blue)
  teal: "#0D9488",
  cyan: "#06B6D4",
  indigo: "#6366F1",
  
  // Status
  error: "#DC2626",
  success: "#059669",
  warning: "#D97706",
  info: "#158FDD",
  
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

