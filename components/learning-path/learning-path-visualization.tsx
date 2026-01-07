"use client";

import { Pathway } from "@/types";
import { motion } from "framer-motion";
import { CheckCircle2, Lock, Circle } from "lucide-react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

interface LearningPathVisualizationProps {
  path: Pathway;
}

export function LearningPathVisualization({ path }: LearningPathVisualizationProps) {
  const completedResources: string[] = []; // Mock - would come from user progress

  // Check if resource is locked (for sequential pathways)
  const isResourceLocked = (resource: typeof path.resources[0], index: number) => {
    if (!path.sequential) return false; // Non-sequential pathways don't lock
    if (index === 0) return false; // First resource is never locked
    
    // Check prerequisites
    if (resource.prerequisites && resource.prerequisites.length > 0) {
      return resource.prerequisites.some(prereqId => !completedResources.includes(prereqId));
    }
    
    // Default: lock if previous resource not completed (sequential enforcement)
    const previousResource = path.resources[index - 1];
    return !completedResources.includes(previousResource.id);
  };

  return (
    <div className="py-8">
      <div className="relative">
        {/* Connection Lines */}
        <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-border" />

        {/* Resources */}
        <div className="relative space-y-8">
          {path.resources.map((resource, index) => {
            const isCompleted = completedResources.includes(resource.id);
            const isLocked = isResourceLocked(resource, index);
            const isActive = !isCompleted && !isLocked;

            return (
              <motion.div
                key={resource.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="relative flex items-start gap-4"
              >
                {/* Node */}
                <div className="relative z-10 flex-shrink-0">
                  <div
                    className={cn(
                      "flex items-center justify-center w-16 h-16 rounded-full border-2 transition-all",
                      isCompleted && "bg-accent border-accent",
                      isActive && "bg-primary border-primary",
                      isLocked && "bg-neutral-100 border-border"
                    )}
                  >
                    {isCompleted ? (
                      <CheckCircle2 className="h-8 w-8 text-accent-foreground" />
                    ) : isLocked ? (
                      <Lock className="h-6 w-6 text-muted-foreground" />
                    ) : (
                      <Circle className="h-6 w-6 text-white" />
                    )}
                  </div>
                  {index < path.resources.length - 1 && (
                    <div className="absolute left-1/2 top-16 w-0.5 h-8 bg-border transform -translate-x-1/2" />
                  )}
                </div>

                {/* Content */}
                <div className="flex-1 pt-2">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className={cn(
                      "font-semibold text-lg",
                      isLocked && "text-muted-foreground"
                    )}>
                      {resource.title}
                    </h3>
                    <Badge variant="secondary">
                      {resource.resourceType}
                    </Badge>
                    {isLocked && (
                      <Badge variant="outline" className="border-amber-500 text-amber-700 bg-amber-50">
                        Locked
                      </Badge>
                    )}
                  </div>
                  {resource.description && (
                    <p className="text-sm text-muted-foreground mb-2">
                      {resource.description}
                    </p>
                  )}
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <span>Resource {index + 1}</span>
                    <span>•</span>
                    <span>{Math.floor(resource.duration / 60)}h {resource.duration % 60}m</span>
                    {isLocked && (
                      <>
                        <span>•</span>
                        <span className="text-amber-600">Complete previous resources first</span>
                      </>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

