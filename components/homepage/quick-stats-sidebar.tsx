"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { BookOpen, Clock, CheckCircle2, Target } from "lucide-react";
import { mockLearningPlans, mockPathways, mockPathwayAssignments } from "@/lib/mock-data";
import { getCurrentUserId } from "@/lib/user";
import { getResourceProgress } from "@/lib/resource-progress";
import { useEffect, useState } from "react";

export function QuickStatsSidebar() {
  const currentUserId = getCurrentUserId();
  const [stats, setStats] = useState({
    totalItems: 0,
    completedItems: 0,
    inProgressItems: 0,
    totalHours: 0,
    completionRate: 0,
  });

  useEffect(() => {
    // Get all pathway assignments
    const pathwayAssignments = mockPathwayAssignments.filter((a) => a.userId === currentUserId);
    const inProgressPathways = pathwayAssignments.filter((a) => a.status === "in_progress");
    const upcomingPathways = pathwayAssignments.filter((a) => a.status === "upcoming");

    // Get learning plans
    const personalLearningPlans = mockLearningPlans.filter(
      (p) => p.type === "assessment-driven" && p.userId === currentUserId
    );
    const inProgressPlans = personalLearningPlans.filter(
      (p) => p.status === "active" && p.lastAccessedAt !== undefined
    );
    const enrolledPlans = personalLearningPlans.filter(
      (p) => p.status === "active" && p.lastAccessedAt === undefined
    );

    // Calculate stats
    const allPathways = [...inProgressPathways, ...upcomingPathways].map((a) => {
      const pathway = mockPathways.find((p) => p.id === a.pathwayId);
      return pathway;
    }).filter(Boolean) as typeof mockPathways;

    const allPlans = [...inProgressPlans, ...enrolledPlans];
    const totalItems = allPathways.length + allPlans.length;

    // Count completed resources across all items
    let totalResources = 0;
    let completedResources = 0;
    let totalHours = 0;

    allPathways.forEach((pathway) => {
      totalResources += pathway.resources.length;
      totalHours += pathway.estimatedDuration / 60; // Convert to hours
      pathway.resources.forEach((resource) => {
        const progress = getResourceProgress(resource.id);
        if (progress?.status === "completed") {
          completedResources++;
        }
      });
    });

    allPlans.forEach((plan) => {
      totalResources += plan.resources.length;
      plan.resources.forEach((resourceId) => {
        const progress = getResourceProgress(resourceId);
        if (progress?.status === "completed") {
          completedResources++;
        }
        // Estimate duration (could be improved with actual resource data)
        totalHours += 0.5; // Rough estimate
      });
    });

    const completionRate = totalResources > 0 ? Math.round((completedResources / totalResources) * 100) : 0;
    const inProgressItems = inProgressPathways.length + inProgressPlans.length;

    setStats({
      totalItems,
      completedItems: completedResources,
      inProgressItems,
      totalHours: Math.round(totalHours),
      completionRate,
    });
  }, [currentUserId]);

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Quick Stats</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Total Items */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <BookOpen className="h-4 w-4" />
                <span>Active Learning</span>
              </div>
              <span className="text-lg font-semibold">{stats.totalItems}</span>
            </div>
          </div>

          {/* In Progress */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Target className="h-4 w-4" />
                <span>In Progress</span>
              </div>
              <span className="text-lg font-semibold">{stats.inProgressItems}</span>
            </div>
          </div>

          {/* Completion Rate */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <CheckCircle2 className="h-4 w-4" />
                <span>Completion Rate</span>
              </div>
              <span className="text-lg font-semibold">{stats.completionRate}%</span>
            </div>
            <Progress value={stats.completionRate} className="h-2 mt-2" />
          </div>

          {/* Total Hours */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Clock className="h-4 w-4" />
                <span>Total Hours</span>
              </div>
              <span className="text-lg font-semibold">{stats.totalHours}h</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

