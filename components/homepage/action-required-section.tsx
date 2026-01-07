"use client";

import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { AlertCircle, Clock, Calendar, ArrowRight } from "lucide-react";
import { mockPathways, mockPathwayAssignments, mockLearningPlans } from "@/lib/mock-data";
import { getCurrentUserId } from "@/lib/user";
import { checkPathwayAction, checkPlanAction, ActionItem } from "@/lib/action-required";

export function ActionRequiredSection() {
  const currentUserId = getCurrentUserId();

  // Get assigned learning items
  const pathwayAssignments = mockPathwayAssignments.filter((a) => a.userId === currentUserId);
  // Company assessments produce scores, not learning plans
  // Organisation-Led learning only includes pathways
  const organisationPlans: typeof mockLearningPlans = [];

  // Collect action items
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

  if (actionItems.length === 0) {
    return (
      <Card className="border border-neutral-200">
        <CardContent className="pt-6">
          <div className="text-center py-8">
            <AlertCircle className="h-10 w-10 text-muted-foreground mx-auto mb-3" />
            <CardTitle className="mb-2">No Action Required</CardTitle>
            <CardDescription>You're all caught up! No overdue items or upcoming deadlines.</CardDescription>
          </div>
        </CardContent>
      </Card>
    );
  }

  const overdueItems = actionItems.filter((item) => item.type === "overdue");
  const lapsingItems = actionItems.filter((item) => item.type === "lapsing");
  const dueSoonItems = actionItems.filter((item) => item.type === "due_soon");

  return (
    <div className="space-y-4">
      {overdueItems.length > 0 && (
        <div>
          <div className="flex items-center gap-2 mb-3">
            <AlertCircle className="h-5 w-5 text-orange-600" />
            <h3 className="font-semibold text-lg">Overdue</h3>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {overdueItems.map((item) => (
              <Card key={item.id} className="border border-border">
                <CardContent className="pt-4">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-base mb-1">{item.title}</CardTitle>
                      <CardDescription className="text-sm">Past due date</CardDescription>
                    </div>
                    <Button size="sm" variant="secondary" asChild>
                      <Link href={item.href}>
                        View <ArrowRight className="ml-1 h-3 w-3" />
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {lapsingItems.length > 0 && (
        <div>
          <div className="flex items-center gap-2 mb-3">
            <Clock className="h-5 w-5 text-amber-600" />
            <h3 className="font-semibold text-lg">Needs Attention</h3>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {lapsingItems.map((item) => (
              <Card key={item.id} className="border border-border">
                <CardContent className="pt-4">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-base mb-1">{item.title}</CardTitle>
                      <CardDescription className="text-sm">
                        Not accessed in {item.daysSinceAccess} days
                      </CardDescription>
                    </div>
                    <Button size="sm" variant="secondary" asChild>
                      <Link href={item.href}>
                        Continue <ArrowRight className="ml-1 h-3 w-3" />
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {dueSoonItems.length > 0 && (
        <div>
          <div className="flex items-center gap-2 mb-3">
            <Calendar className="h-5 w-5 text-blue-600" />
            <h3 className="font-semibold text-lg">Due Soon</h3>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {dueSoonItems.map((item) => (
              <Card key={item.id} className="border border-border">
                <CardContent className="pt-4">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-base mb-1">{item.title}</CardTitle>
                      <CardDescription className="text-sm">
                        Due in {item.daysRemaining} {item.daysRemaining === 1 ? "day" : "days"}
                      </CardDescription>
                    </div>
                    <Button size="sm" variant="secondary" asChild>
                      <Link href={item.href}>
                        View <ArrowRight className="ml-1 h-3 w-3" />
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

