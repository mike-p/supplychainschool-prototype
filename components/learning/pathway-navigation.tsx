"use client";

import { useState, useEffect } from "react";
import { Resource, Pathway } from "@/types";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Clock, CheckCircle2, Circle, Lock } from "lucide-react";
import { cn } from "@/lib/utils";
import { getResourceProgress } from "@/lib/resource-progress";

interface PathwayNavigationProps {
  pathway: Pathway;
  currentResourceId: string;
  onResourceSelect: (index: number) => void;
  completedResourceIds?: string[]; // Optional: pass in completed IDs from parent
}

export function PathwayNavigation({
  pathway,
  currentResourceId,
  onResourceSelect,
  completedResourceIds = [],
}: PathwayNavigationProps) {
  // Client-side only: merge localStorage progress with prop
  const [allCompletedIds, setAllCompletedIds] = useState<string[]>(completedResourceIds);

  useEffect(() => {
    // On client, merge localStorage progress with prop
    const localStorageCompleted = pathway.resources
      .filter((r) => {
        const progress = getResourceProgress(r.id);
        return progress?.status === "completed";
      })
      .map((r) => r.id);
    
    // Combine and deduplicate
    const combined = Array.from(new Set([...completedResourceIds, ...localStorageCompleted]));
    setAllCompletedIds(combined);
  }, [pathway.resources, completedResourceIds]);

  // Calculate progress using merged completed IDs
  const completedCount = allCompletedIds.length;
  const progressPercentage = (completedCount / pathway.resources.length) * 100;

  const isResourceCompleted = (resourceId: string) => {
    return allCompletedIds.includes(resourceId);
  };

  const isResourceLocked = (resource: Resource, index: number) => {
    if (!pathway.sequential) return false;
    if (index === 0) return false;

    // Check prerequisites
    if (resource.prerequisites && resource.prerequisites.length > 0) {
      return resource.prerequisites.some((prereqId) => !isResourceCompleted(prereqId));
    }

    // Default: lock if previous resource not completed
    const previousResource = pathway.resources[index - 1];
    return !isResourceCompleted(previousResource.id);
  };

  const canAccessResource = (resource: Resource, index: number) => {
    return !isResourceLocked(resource, index);
  };

  return (
    <aside className="w-60 border-r border-border bg-white overflow-y-auto">
      <div className="p-4 sticky top-0 bg-white border-b border-border z-10">
        <h2 className="text-lg font-heading font-bold mb-2 line-clamp-2">{pathway.title}</h2>
        <div className="flex items-center gap-2 mb-4">
          <Badge
            variant={
              pathway.level === "foundation"
                ? "level-foundation"
                : pathway.level === "intermediate"
                ? "level-intermediate"
                : "level-advanced"
            }
          >
            {pathway.level}
          </Badge>
          <span className="text-xs text-muted-foreground">{pathway.resources.length} resources</span>
        </div>
        <Progress value={progressPercentage} className="h-2" />
        <div className="text-xs text-muted-foreground mt-2">
          {completedCount} of {pathway.resources.length} completed
        </div>
      </div>

        <nav className="p-3 space-y-1">
        {pathway.resources.map((resource, index) => {
          const isCompleted = isResourceCompleted(resource.id);
          const isActive = resource.id === currentResourceId;
          const isLocked = isResourceLocked(resource, index);
          const canAccess = canAccessResource(resource, index);

          return (
            <button
              key={resource.id}
              onClick={() => canAccess && onResourceSelect(index)}
              disabled={!canAccess}
                 className={cn(
                   "w-full text-left p-3 rounded-lg transition-all",
                isActive && "bg-blue-50 border-2 border-blue-500",
                !isActive && canAccess && "hover:bg-neutral-50 hover:border hover:border-border",
                isLocked && "opacity-50 cursor-not-allowed bg-neutral-50"
              )}
            >
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 mt-0.5">
                  {isCompleted ? (
                    <CheckCircle2 className="h-5 w-5 text-blue-500" />
                  ) : isLocked ? (
                    <Lock className="h-5 w-5 text-muted-foreground" />
                  ) : (
                    <Circle
                      className={cn(
                        "h-5 w-5",
                        isActive ? "text-blue-500 fill-blue-500" : "text-muted-foreground"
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
                    {isLocked && (
                      <Badge variant="outline" className="text-xs border-amber-500 text-amber-700 bg-amber-50">
                        Locked
                      </Badge>
                    )}
                  </div>
                  <h3
                    className={cn(
                      "text-sm font-semibold mb-1 line-clamp-2",
                      isActive && "text-blue-600",
                      isLocked && "text-muted-foreground"
                    )}
                  >
                    {resource.title}
                  </h3>
                  <div className="flex items-center text-xs text-muted-foreground">
                    <Clock className="h-3 w-3 mr-1" />
                    {Math.floor(resource.duration / 60)}h {resource.duration % 60}m
                  </div>
                  {isLocked && resource.prerequisites && resource.prerequisites.length > 0 && (
                    <div className="text-xs text-amber-600 mt-1">
                      Complete previous resources first
                    </div>
                  )}
                </div>
              </div>
            </button>
          );
        })}
      </nav>
    </aside>
  );
}

