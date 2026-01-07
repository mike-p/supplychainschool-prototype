"use client";

import { useState, useEffect } from "react";
import { LearningPlan } from "@/types";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Clock, CheckCircle2, Circle } from "lucide-react";
import { cn } from "@/lib/utils";
import { getResourceProgress } from "@/lib/resource-progress";
import { getResourceById } from "@/lib/mock-data";

interface PlanNavigationProps {
  plan: LearningPlan;
  currentResourceId: string;
  onResourceSelect: (index: number) => void;
  completedResourceIds?: string[]; // Optional: pass in completed IDs from parent
}

export function PlanNavigation({
  plan,
  currentResourceId,
  onResourceSelect,
  completedResourceIds = [],
}: PlanNavigationProps) {
  // Get all resources for the plan
  const planResources = plan.resources.map((id) => getResourceById(id)).filter(Boolean);

  // Client-side only: merge localStorage progress with prop
  const [allCompletedIds, setAllCompletedIds] = useState<string[]>(completedResourceIds);

  useEffect(() => {
    // On client, merge localStorage progress with prop
    const localStorageCompleted = plan.resources.filter((id) => {
      const progress = getResourceProgress(id);
      return progress?.status === "completed";
    });
    
    // Combine and deduplicate
    const combined = Array.from(new Set([...completedResourceIds, ...localStorageCompleted]));
    setAllCompletedIds(combined);
  }, [plan.resources, completedResourceIds]);

  // Calculate progress using merged completed IDs
  const completedCount = allCompletedIds.length;
  const progressPercentage = planResources.length > 0 ? (completedCount / planResources.length) * 100 : 0;

  const isResourceCompleted = (resourceId: string) => {
    return allCompletedIds.includes(resourceId);
  };

  return (
    <aside className="w-60 border-r border-border bg-white overflow-y-auto">
      <div className="p-4 sticky top-0 bg-white border-b border-border z-10">
        <h2 className="text-lg font-heading font-bold mb-2 line-clamp-2">{plan.title}</h2>
        <div className="flex items-center gap-2 mb-4">
          <Badge variant="outline" className="border-accent/50 text-accent bg-accent/5">
            Non-Sequential
          </Badge>
          <span className="text-xs text-muted-foreground">{planResources.length} resources</span>
        </div>
        <Progress value={progressPercentage} className="h-2" />
        <div className="text-xs text-muted-foreground mt-2">
          {completedCount} of {planResources.length} completed
        </div>
      </div>

        <nav className="p-3 space-y-1">
        {planResources.map((resource, index) => {
          if (!resource) return null;
          const isCompleted = isResourceCompleted(resource.id);
          const isActive = resource.id === currentResourceId;

          return (
            <button
              key={resource.id}
              onClick={() => onResourceSelect(index)}
                 className={cn(
                   "w-full text-left p-3 rounded-lg transition-all",
                isActive && "bg-accent/10 border-2 border-accent",
                !isActive && "hover:bg-neutral-50 hover:border hover:border-border"
              )}
            >
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 mt-0.5">
                  {isCompleted ? (
                    <CheckCircle2 className="h-5 w-5 text-accent" />
                  ) : (
                    <Circle
                      className={cn(
                        "h-5 w-5",
                        isActive ? "text-accent fill-accent" : "text-muted-foreground"
                      )}
                    />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-medium text-muted-foreground">
                      Resource {index + 1}
                    </span>
                    <Badge variant="secondary" className="text-xs">
                      {resource.resourceType}
                    </Badge>
                  </div>
                  <h3
                    className={cn(
                      "text-sm font-semibold mb-1 line-clamp-2",
                      isActive && "text-accent"
                    )}
                  >
                    {resource.title}
                  </h3>
                  <div className="flex items-center text-xs text-muted-foreground">
                    <Clock className="h-3 w-3 mr-1" />
                    {Math.floor(resource.duration / 60)}h {resource.duration % 60}m
                  </div>
                </div>
              </div>
            </button>
          );
        })}
      </nav>
    </aside>
  );
}

