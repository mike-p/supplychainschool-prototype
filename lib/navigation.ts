/**
 * Navigation route configuration
 * Centralized logic for determining active navigation items
 */

export type NavItemKey = 
  | "required" 
  | "personal" 
  | "events" 
  | "carbon" 
  | "info" 
  | "pathways" 
  | "resources" 
  | "org-overview" 
  | "org-assessments" 
  | "org-level" 
  | "org-app" 
  | null;

interface NavRouteConfig {
  pattern: RegExp;
  getNavKey: (pathname: string, viewContext: "personal" | "organisation") => NavItemKey;
}

// Route configurations for navigation
const navRouteConfigs: NavRouteConfig[] = [
  // Organisation routes
  {
    pattern: /^\/organisation\/assessments/,
    getNavKey: () => "org-assessments",
  },
  {
    pattern: /^\/organisation\/level/,
    getNavKey: () => "org-level",
  },
  {
    pattern: /^\/organisation\/app/,
    getNavKey: () => "org-app",
  },
  {
    pattern: /^\/organisation/,
    getNavKey: () => "org-overview",
  },
  // Personal routes
  {
    pattern: /^\/action-required$/,
    getNavKey: () => null, // Action Required is accessed from a different menu
  },
  {
    pattern: /^\/learning-plans/,
    getNavKey: () => "personal",
  },
  {
    pattern: /^\/assessment/,
    getNavKey: () => "personal",
  },
  {
    pattern: /^\/plan\//,
    getNavKey: () => "personal",
  },
  {
    pattern: /^\/learning-pathways/,
    getNavKey: () => "pathways",
  },
  {
    pattern: /^\/courses/,
    getNavKey: () => "resources",
  },
  {
    pattern: /^\/events/,
    getNavKey: () => "events",
  },
  {
    pattern: /^\/learning-info/,
    getNavKey: () => "info",
  },
  {
    pattern: /^\/$/,
    getNavKey: () => "required",
  },
];

/**
 * Get the active navigation item key based on pathname and view context
 */
export function getActiveNavItem(
  pathname: string,
  viewContext: "personal" | "organisation"
): NavItemKey {
  // Organisation view - check org routes first
  if (viewContext === "organisation") {
    for (const config of navRouteConfigs) {
      if (config.pattern.test(pathname)) {
        const key = config.getNavKey(pathname, viewContext);
        if (key && key.startsWith("org-")) {
          return key;
        }
      }
    }
    return "org-overview"; // Default for organisation view
  }

  // Personal view - check personal routes
  for (const config of navRouteConfigs) {
    if (config.pattern.test(pathname)) {
      const key = config.getNavKey(pathname, viewContext);
      if (key !== null && !key.startsWith("org-")) {
        return key;
      }
    }
  }

  // Default to overview for personal view
  return "required";
}

