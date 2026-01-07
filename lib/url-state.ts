/**
 * URL State Management
 * 
 * Handles query parameters for demo states and deep-linking
 */

export type UserState = "allocated" | "member" | "individual";

export interface URLState {
  state?: UserState;
  org?: string;
  user?: string;
}

/**
 * Parse URL query parameters into state object
 */
export function getURLState(searchParams: URLSearchParams): URLState {
  return {
    state: (searchParams.get("state") as UserState) || undefined,
    org: searchParams.get("org") || undefined,
    user: searchParams.get("user") || undefined,
  };
}

/**
 * Build URL with state parameters
 */
export function buildURLWithState(
  path: string,
  state?: URLState
): string {
  if (!state || Object.keys(state).length === 0) {
    return path;
  }

  const params = new URLSearchParams();
  if (state.state) params.set("state", state.state);
  if (state.org) params.set("org", state.org);
  if (state.user) params.set("user", state.user);

  return `${path}?${params.toString()}`;
}

/**
 * Get the primary CTA action based on user state
 */
export function getPrimaryAction(state?: UserState): {
  label: string;
  href: string;
} {
  switch (state) {
    case "allocated":
      return {
        label: "View Allocated Pathway",
        href: "/learning-pathways/allocated",
      };
    case "member":
      return {
        label: "Take Assessment",
        href: "/assessment?state=member",
      };
    case "individual":
      return {
        label: "Browse Learning Pathways",
        href: "/learning-pathways",
      };
    default:
      return {
        label: "Browse Learning Pathways",
        href: "/learning-pathways",
      };
  }
}

