/**
 * User management utilities
 * Centralized location for current user ID and user-related helpers
 */

// In a real app, this would come from auth context/session
export const CURRENT_USER_ID = "user-1";

/**
 * Get the current user ID
 * In production, this would be retrieved from auth context
 */
export function getCurrentUserId(): string {
  return CURRENT_USER_ID;
}

