/**
 * Resource Progress Persistence Utilities
 * Handles localStorage persistence for resource progress tracking
 */

import { ResourceProgress, ResourceStatus } from "@/types";

const STORAGE_KEY = "resource-progress";

/**
 * Get all stored progress data
 */
export function getAllProgress(): Record<string, ResourceProgress> {
  if (typeof window === "undefined") return {};
  
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return {};
    
    const data = JSON.parse(stored);
    // Convert lastTouched strings back to Date objects
    return Object.fromEntries(
      Object.entries(data).map(([id, progress]: [string, any]) => [
        id,
        {
          ...progress,
          lastTouched: new Date(progress.lastTouched),
        },
      ])
    );
  } catch (error) {
    console.error("Error reading progress from localStorage:", error);
    return {};
  }
}

/**
 * Get progress for a specific resource
 */
export function getResourceProgress(resourceId: string): ResourceProgress | null {
  const allProgress = getAllProgress();
  return allProgress[resourceId] || null;
}

/**
 * Save progress for a resource
 */
export function saveResourceProgress(progress: ResourceProgress): void {
  if (typeof window === "undefined") return;
  
  try {
    const allProgress = getAllProgress();
    allProgress[progress.resourceId] = progress;
    
    // Convert Date to string for storage
    const toStore = Object.fromEntries(
      Object.entries(allProgress).map(([id, p]: [string, ResourceProgress]) => [
        id,
        {
          ...p,
          lastTouched: p.lastTouched.toISOString(),
        },
      ])
    );
    
    localStorage.setItem(STORAGE_KEY, JSON.stringify(toStore));
  } catch (error) {
    console.error("Error saving progress to localStorage:", error);
  }
}

/**
 * Update progress for a resource (merges with existing)
 */
export function updateResourceProgress(
  resourceId: string,
  updates: Partial<Omit<ResourceProgress, "resourceId">>
): void {
  const existing = getResourceProgress(resourceId);
  const now = new Date();
  
  const progress: ResourceProgress = {
    resourceId,
    percent: updates.percent ?? existing?.percent ?? 0,
    status: updates.status ?? existing?.status ?? "not_started",
    lastTouched: updates.lastTouched ?? existing?.lastTouched ?? now,
    videoTimestamp: updates.videoTimestamp ?? existing?.videoTimestamp,
    pdfPage: updates.pdfPage ?? existing?.pdfPage,
  };
  
  saveResourceProgress(progress);
}

/**
 * Mark resource as completed
 */
export function markResourceCompleted(resourceId: string): void {
  updateResourceProgress(resourceId, {
    percent: 100,
    status: "completed",
    lastTouched: new Date(),
  });
}

/**
 * Mark resource as in progress
 */
export function markResourceInProgress(resourceId: string, percent: number = 0): void {
  updateResourceProgress(resourceId, {
    percent,
    status: "in_progress",
    lastTouched: new Date(),
  });
}

/**
 * Clear all progress (for testing/reset)
 */
export function clearAllProgress(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(STORAGE_KEY);
}

