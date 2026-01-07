"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { AlertCircle, Clock, Calendar, ArrowRight, ChevronRight, Bell } from "lucide-react";
import { mockPathways, mockPathwayAssignments, mockLearningPlans } from "@/lib/mock-data";
import { getCurrentUserId } from "@/lib/user";
import { checkPathwayAction, checkPlanAction, ActionItem } from "@/lib/action-required";
import { cn } from "@/lib/utils";

function getActionItems(): ActionItem[] {
  const currentUserId = getCurrentUserId();
  const pathwayAssignments = mockPathwayAssignments.filter((a) => a.userId === currentUserId);
  // Company assessments produce scores, not learning plans
  // Organisation-Led learning only includes pathways
  const organisationPlans: typeof mockLearningPlans = [];

  const actionItems: ActionItem[] = [];

  // Check pathways
  pathwayAssignments.forEach((assignment) => {
    const pathway = mockPathways.find((p) => p.id === assignment.pathwayId);
    if (!pathway) return;
    const actionItem = checkPathwayAction(assignment, pathway);
    if (actionItem) {
      actionItems.push(actionItem);
    }
  });

  // Check learning plans
  organisationPlans.forEach((plan) => {
    const actionItem = checkPlanAction(plan);
    if (actionItem) {
      actionItems.push(actionItem);
    }
  });

  // Sort by priority: overdue first, then due soon, then lapsing
  return actionItems.sort((a, b) => {
    if (a.type === "overdue") return -1;
    if (b.type === "overdue") return 1;
    if (a.type === "due_soon") return -1;
    if (b.type === "due_soon") return 1;
    return 0;
  });
}

function getItemLabel(item: ActionItem): string {
  if (item.type === "overdue") return "Overdue";
  if (item.type === "lapsing") return `Not accessed in ${item.daysSinceAccess} days`;
  if (item.type === "due_soon") {
    return `Due in ${item.daysRemaining} ${item.daysRemaining === 1 ? "day" : "days"}`;
  }
  return "";
}

function getItemIcon(item: ActionItem) {
  if (item.type === "overdue") return AlertCircle;
  if (item.type === "lapsing") return Clock;
  if (item.type === "due_soon") return Calendar;
  return AlertCircle;
}

function getItemColor(item: ActionItem): string {
  if (item.type === "overdue") return "text-orange-600";
  if (item.type === "lapsing") return "text-amber-600";
  if (item.type === "due_soon") return "text-blue-600";
  return "text-muted-foreground";
}

interface ActionRequiredDropdownProps {
  count: number;
}

export function ActionRequiredDropdown({ count }: ActionRequiredDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const actionItems = getActionItems();
  const previewItems = actionItems.slice(0, 5); // Show max 5 items in dropdown

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  if (count === 0) {
    return (
      <Link href="/action-required">
        <button className="relative p-2 rounded-md hover:bg-neutral-100 transition-colors">
          <Bell className="h-5 w-5" />
        </button>
      </Link>
    );
  }

  return (
    <div
      className="relative"
      ref={dropdownRef}
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      <Link href="/action-required" className="relative block">
        <button className="relative p-2 rounded-md hover:bg-neutral-100 transition-colors">
          <Bell className="h-5 w-5" />
          <span className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center bg-destructive text-destructive-foreground text-xs font-semibold rounded-full">
            {count > 9 ? "9+" : count}
          </span>
        </button>
      </Link>

      {isOpen && (
        <div
          className="absolute right-0 top-full pt-2 w-80 bg-white rounded-lg shadow-lg border border-border z-50"
        >
          <div className="p-4 border-b border-border">
            <h3 className="font-semibold text-sm">Action Required</h3>
            <p className="text-xs text-muted-foreground mt-1">{count} item{count !== 1 ? "s" : ""} need attention</p>
          </div>

          {previewItems.length > 0 ? (
            <>
              <div className="max-h-80 overflow-y-auto">
                {previewItems.map((item) => {
                  const Icon = getItemIcon(item);
                  const iconColor = getItemColor(item);
                  return (
                    <Link
                      key={item.id}
                      href={item.href}
                      className="block px-4 py-3 hover:bg-neutral-50 border-b border-border last:border-b-0 transition-colors"
                      onClick={() => setIsOpen(false)}
                    >
                      <div className="flex items-start gap-3">
                        <Icon className={cn("h-4 w-4 mt-0.5 flex-shrink-0", iconColor)} />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium truncate">{item.title}</p>
                          <p className="text-xs text-muted-foreground mt-0.5">{getItemLabel(item)}</p>
                        </div>
                        <ChevronRight className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                      </div>
                    </Link>
                  );
                })}
              </div>
              {actionItems.length > 5 && (
                <div className="p-3 border-t border-border bg-neutral-50">
                  <Link
                    href="/action-required"
                    className="flex items-center justify-between text-sm font-medium text-primary hover:text-primary/80 transition-colors"
                    onClick={() => setIsOpen(false)}
                  >
                    <span>View all {actionItems.length} items</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              )}
              {actionItems.length <= 5 && (
                <div className="p-3 border-t border-border bg-neutral-50">
                  <Link
                    href="/action-required"
                    className="flex items-center justify-between text-sm font-medium text-primary hover:text-primary/80 transition-colors"
                    onClick={() => setIsOpen(false)}
                  >
                    <span>View all</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              )}
            </>
          ) : (
            <div className="p-8 text-center">
              <AlertCircle className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
              <p className="text-sm text-muted-foreground">No action required</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

