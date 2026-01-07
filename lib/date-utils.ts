/**
 * Date utility functions for calculating time differences
 */

/**
 * Calculate the number of days until a due date
 * @param dueDate - The due date to calculate from
 * @returns Number of days until due (negative if overdue), or null if no due date
 */
export function getDaysUntilDue(dueDate?: Date): number | null {
  if (!dueDate) return null;
  const now = new Date();
  const diffTime = dueDate.getTime() - now.getTime();
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
}

/**
 * Calculate the number of days since last access
 * @param lastAccessed - The last accessed date
 * @returns Number of days since access, or null if never accessed
 */
export function getDaysSinceAccess(lastAccessed?: Date): number | null {
  if (!lastAccessed) return null;
  const now = new Date();
  const diffTime = now.getTime() - lastAccessed.getTime();
  return Math.floor(diffTime / (1000 * 60 * 60 * 24));
}

