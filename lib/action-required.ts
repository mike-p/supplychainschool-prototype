/**
 * Action Required utilities
 * Centralized logic for determining which learning items need attention
 */

import { PathwayAssignment, LearningPlan, Pathway } from "@/types";
import { getDaysUntilDue, getDaysSinceAccess } from "./date-utils";

export type ActionItemType = "overdue" | "lapsing" | "due_soon";

export interface ActionItem {
  id: string;
  title: string;
  type: ActionItemType;
  href: string;
  daysRemaining?: number;
  daysSinceAccess?: number;
}

/**
 * Check if a pathway assignment requires action
 */
export function checkPathwayAction(
  assignment: PathwayAssignment,
  pathway: Pathway
): ActionItem | null {
  const daysUntilDue = getDaysUntilDue(assignment.dueDate);
  const daysSinceAccess = getDaysSinceAccess(assignment.lastAccessedAt);

  if (daysUntilDue !== null && daysUntilDue < 0) {
    return {
      id: `pathway-${pathway.id}`,
      title: pathway.title,
      type: "overdue",
      href: `/learning-pathways/${pathway.slug}`,
    };
  }

  if (daysSinceAccess !== null && daysSinceAccess >= 7) {
    return {
      id: `pathway-${pathway.id}`,
      title: pathway.title,
      type: "lapsing",
      href: `/learning-pathways/${pathway.slug}`,
      daysSinceAccess,
    };
  }

  if (daysUntilDue !== null && daysUntilDue <= 7) {
    return {
      id: `pathway-${pathway.id}`,
      title: pathway.title,
      type: "due_soon",
      href: `/learning-pathways/${pathway.slug}`,
      daysRemaining: daysUntilDue,
    };
  }

  return null;
}

/**
 * Check if a learning plan requires action
 */
export function checkPlanAction(plan: LearningPlan): ActionItem | null {
  const daysUntilDue = getDaysUntilDue(plan.dueDate);
  const daysSinceAccess = getDaysSinceAccess(plan.lastAccessedAt);

  if (daysUntilDue !== null && daysUntilDue < 0) {
    return {
      id: `plan-${plan.id}`,
      title: plan.title,
      type: "overdue",
      href: `/plan/${plan.id}`,
    };
  }

  if (daysSinceAccess !== null && daysSinceAccess >= 7) {
    return {
      id: `plan-${plan.id}`,
      title: plan.title,
      type: "lapsing",
      href: `/plan/${plan.id}`,
      daysSinceAccess,
    };
  }

  if (daysUntilDue !== null && daysUntilDue <= 7) {
    return {
      id: `plan-${plan.id}`,
      title: plan.title,
      type: "due_soon",
      href: `/plan/${plan.id}`,
      daysRemaining: daysUntilDue,
    };
  }

  return null;
}

/**
 * Count action items for pathways and plans
 */
export function countActionItems(
  pathwayItems: ActionItem[],
  planItems: ActionItem[]
): number {
  return pathwayItems.length + planItems.length;
}

