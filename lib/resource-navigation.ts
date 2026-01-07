/**
 * Resource Navigation Utilities
 * Helper functions to determine which resource to navigate to
 */

import { LearningPlan, Pathway } from "@/types";
import { getResourceProgress } from "./resource-progress";

/**
 * Find the first in-progress resource in a learning plan
 * Returns the resource ID, or the first resource if none in progress
 * Client-side only - uses localStorage, so should only be called in useEffect or client components
 */
export function getContinueResourceId(plan: LearningPlan): string | null {
  if (typeof window === "undefined") {
    // Server-side: return first resource to avoid hydration mismatch
    return plan.resources.length > 0 ? plan.resources[0] : null;
  }

  if (plan.resources.length === 0) return null;

  // First, try to find an in-progress resource
  for (const resourceId of plan.resources) {
    const progress = getResourceProgress(resourceId);
    if (progress?.status === "in_progress") {
      return resourceId;
    }
  }

  // If no in-progress, find first not-completed resource
  for (const resourceId of plan.resources) {
    const progress = getResourceProgress(resourceId);
    if (progress?.status !== "completed") {
      return resourceId;
    }
  }

  // If all completed, return first resource
  return plan.resources[0];
}

/**
 * Find the first in-progress resource in a pathway
 * Returns the resource index, or the first resource if none in progress
 */
export function getContinueResourceIndex(pathway: Pathway): number {
  if (pathway.resources.length === 0) return 0;

  // First, try to find an in-progress resource
  for (let i = 0; i < pathway.resources.length; i++) {
    const resource = pathway.resources[i];
    const progress = getResourceProgress(resource.id);
    if (progress?.status === "in_progress") {
      return i;
    }
  }

  // If no in-progress, find first not-completed resource
  for (let i = 0; i < pathway.resources.length; i++) {
    const resource = pathway.resources[i];
    const progress = getResourceProgress(resource.id);
    if (progress?.status !== "completed") {
      return i;
    }
  }

  // If all completed, return first resource
  return 0;
}

/**
 * Get the next resource index in a learning plan (non-sequential)
 * Returns the next not-completed resource, or null if all completed
 */
export function getNextPlanResourceIndex(
  plan: LearningPlan,
  currentIndex: number
): number | null {
  // Find next not-completed resource
  for (let i = currentIndex + 1; i < plan.resources.length; i++) {
    const resourceId = plan.resources[i];
    const progress = getResourceProgress(resourceId);
    if (progress?.status !== "completed") {
      return i;
    }
  }

  // If no next resource found, check if there are any not-completed before current
  for (let i = 0; i < currentIndex; i++) {
    const resourceId = plan.resources[i];
    const progress = getResourceProgress(resourceId);
    if (progress?.status !== "completed") {
      return i;
    }
  }

  return null; // All resources completed
}

/**
 * Get the next resource index in a pathway (sequential)
 * Returns the next resource index if available and not locked, or null
 */
export function getNextPathwayResourceIndex(
  pathway: Pathway,
  currentIndex: number,
  completedResourceIds: string[]
): number | null {
  if (currentIndex >= pathway.resources.length - 1) {
    return null; // Already at last resource
  }

  const nextIndex = currentIndex + 1;
  const nextResource = pathway.resources[nextIndex];

  // Check if next resource is locked (for sequential pathways)
  if (pathway.sequential) {
    // Check prerequisites
    if (nextResource.prerequisites && nextResource.prerequisites.length > 0) {
      const hasAllPrereqs = nextResource.prerequisites.every((prereqId) =>
        completedResourceIds.includes(prereqId)
      );
      if (!hasAllPrereqs) {
        return null; // Locked
      }
    }

    // Check if previous resource is completed
    const previousResource = pathway.resources[currentIndex];
    if (!completedResourceIds.includes(previousResource.id)) {
      return null; // Locked - previous not completed
    }
  }

  return nextIndex;
}

