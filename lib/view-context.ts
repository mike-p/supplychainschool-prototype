/**
 * Utility to detect the current view context (personal vs organisation)
 */

export type ViewContext = "personal" | "organisation";

/**
 * Determines the current view context based on the pathname
 * @param pathname - The current pathname from Next.js router
 * @returns The view context
 */
export function getViewContext(pathname: string): ViewContext {
  // Organisation view routes
  if (pathname.startsWith("/organisation")) {
    return "organisation";
  }
  
  // All other routes are personal view
  return "personal";
}

