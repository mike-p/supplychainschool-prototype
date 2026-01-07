"use client";

import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { ArrowRight, BookOpen, Calendar, Clock, CheckCircle2, PlayCircle, Route, ClipboardList } from "lucide-react";
import { mockLearningPlans, mockResources, mockPathways, mockPathwayAssignments } from "@/lib/mock-data";
import { getCurrentUserId } from "@/lib/user";
import { getDaysUntilDue, getDaysSinceAccess } from "@/lib/date-utils";

export function RequiredLearningView() {
  const currentUserId = getCurrentUserId();

  // Get assigned learning items (organization-assigned)
  const pathwayAssignments = mockPathwayAssignments.filter((a) => a.userId === currentUserId);
  const inProgressPathways = pathwayAssignments
    .filter((a) => a.status === "in_progress")
    .map((a) => {
      const pathway = mockPathways.find((p) => p.id === a.pathwayId);
      return pathway ? { pathway, assignment: a } : null;
    })
    .filter(Boolean) as Array<{ pathway: typeof mockPathways[0]; assignment: typeof mockPathwayAssignments[0] }>;

  const upcomingPathways = pathwayAssignments
    .filter((a) => a.status === "upcoming")
    .map((a) => {
      const pathway = mockPathways.find((p) => p.id === a.pathwayId);
      return pathway ? { pathway, assignment: a } : null;
    })
    .filter(Boolean) as Array<{ pathway: typeof mockPathways[0]; assignment: typeof mockPathwayAssignments[0] }>;

  // Get personal learning plans (assessment-driven) for current user
  const personalLearningPlans = mockLearningPlans.filter(
    (p) => p.type === "assessment-driven" && p.userId === currentUserId
  );
  
  // Distinguish between in-progress (started) and enrolled (not yet started)
  // Terminology: "Enrolled" means assigned/created but not yet started (consistent with pathways)
  const inProgressPlans = personalLearningPlans.filter(
    (p) => p.status === "active" && p.lastAccessedAt !== undefined
  );
  const enrolledPlans = personalLearningPlans.filter(
    (p) => p.status === "active" && p.lastAccessedAt === undefined
  );
  const completedPlans = personalLearningPlans.filter((p) => p.status === "completed");

  // Helper function for urgency status (uses date utilities)

  const getUrgencyStatus = (
    dueDate?: Date,
    lastAccessed?: Date
  ): "overdue" | "due_soon" | "lapsing" | "normal" => {
    const daysUntilDue = getDaysUntilDue(dueDate);
    const daysSinceAccess = getDaysSinceAccess(lastAccessed);

    if (daysUntilDue !== null && daysUntilDue < 0) return "overdue";
    if (daysUntilDue !== null && daysUntilDue <= 7) return "due_soon";
    if (daysSinceAccess !== null && daysSinceAccess >= 7) return "lapsing";
    return "normal";
  };


  // Helper to get badge for urgency (more subtle styling)
  const getUrgencyBadge = (urgency: string, daysUntilDue: number | null, daysSinceAccess: number | null) => {
    if (urgency === "overdue") {
      return (
        <Badge variant="outline" className="border-orange-500 text-orange-700 bg-orange-50">
          Overdue
        </Badge>
      );
    }
    if (urgency === "due_soon" && daysUntilDue !== null) {
      return (
        <Badge variant="outline" className="border-amber-500 text-amber-700 bg-amber-50">
          Due in {daysUntilDue} days
        </Badge>
      );
    }
    if (urgency === "lapsing" && daysSinceAccess !== null) {
      return (
        <Badge variant="outline" className="border-yellow-500 text-yellow-700 bg-yellow-50">
          Not accessed in {daysSinceAccess} days
        </Badge>
      );
    }
    return null;
  };

  return (
    <div className="space-y-8">
      {/* Section Header */}
      <div className="mb-8">
        <h1 className="text-5xl font-heading font-bold mb-4">My Learning</h1>
        <p className="text-xl text-muted-foreground">
          All your learning pathways and learning plans
        </p>
      </div>

      {/* Continue Learning Section */}
      {(inProgressPathways.length > 0 || inProgressPlans.length > 0) && (
        <div>
          <h3 className="text-2xl font-heading font-semibold mb-6">Continue Learning</h3>

          {/* In Progress Pathways */}
          <div className="mb-6">
            <div className="flex items-center gap-3 mb-4">
              <h4 className="text-lg font-semibold text-muted-foreground">In Progress Pathways</h4>
              <Button
                variant="ghost"
                size="sm"
                asChild
                className="h-auto px-2 py-0 text-sm text-primary underline underline-offset-4 hover:bg-neutral-100 hover:decoration-2"
              >
                <Link href="/learning-pathways?tab=in_progress" className="inline-flex items-center gap-1">
                  <span>View all</span>
                  <ArrowRight className="h-3 w-3" />
                </Link>
              </Button>
            </div>
            {inProgressPathways.length > 0 ? (
              <div className="grid gap-4 md:grid-cols-2">
                {inProgressPathways.map(({ pathway, assignment }) => {
                  const completedResources = 1; // Mock progress
                  const progressPercentage = (completedResources / pathway.resources.length) * 100;
                  const currentResourceIndex = completedResources;
                  const urgency = getUrgencyStatus(assignment.dueDate, assignment.lastAccessedAt);
                  const daysUntilDue = getDaysUntilDue(assignment.dueDate);
                  const daysSinceAccess = getDaysSinceAccess(assignment.lastAccessedAt);

                  return (
                    <Card
                      key={pathway.id}
                      className="hover:shadow-md transition-shadow border-2 border-primary/20"
                    >
                      <CardContent className="pt-6">
                        <div className="mb-3">
                          <div className="flex items-center gap-3 mb-3 flex-wrap">
                            <Route className="h-5 w-5 text-primary" />
                            <CardTitle className="text-lg font-heading">{pathway.title}</CardTitle>
                            <Badge variant="success" className="text-xs">In Progress</Badge>
                            {getUrgencyBadge(urgency, daysUntilDue, daysSinceAccess)}
                          </div>
                          <div className="space-y-2 mb-4">
                            <Progress value={progressPercentage} className="h-2" />
                            <div className="flex items-center justify-between text-sm text-muted-foreground">
                              <span>
                                {completedResources} of {pathway.resources.length} resources completed
                              </span>
                              <span>{Math.floor(pathway.estimatedDuration / 60)} hours</span>
                            </div>
                            {assignment.dueDate && (
                              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                <Calendar className="h-3 w-3" />
                                <span>
                                  Due: {assignment.dueDate.toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric' })}
                                  {daysUntilDue !== null && ` (${daysUntilDue > 0 ? daysUntilDue : "overdue"} days)`}
                                </span>
                              </div>
                            )}
                          </div>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="text-sm text-muted-foreground">{pathway.resources.length} resources</div>
                          <Button size="sm" asChild>
                            <Link href={`/learning-pathways/${pathway.slug}/learn?resource=${currentResourceIndex + 1}`}>
                              <span className="flex items-center">
                                Continue
                                <ArrowRight className="ml-2 h-4 w-4" />
                              </span>
                            </Link>
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            ) : (
              <Card className="border-dashed">
                <CardContent className="py-6">
                  <p className="text-sm text-muted-foreground">
                    You don't have any pathways in progress right now.
                  </p>
                </CardContent>
              </Card>
            )}
          </div>

          {/* In Progress Plans */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <h4 className="text-lg font-semibold text-muted-foreground">Learning Plans</h4>
              <Button
                variant="ghost"
                size="sm"
                asChild
                className="h-auto px-2 py-0 text-sm text-primary underline underline-offset-4 hover:bg-neutral-100 hover:decoration-2"
              >
                <Link href="/learning-plans" className="inline-flex items-center gap-1">
                  <span>View all</span>
                  <ArrowRight className="h-3 w-3" />
                </Link>
              </Button>
            </div>
            {inProgressPlans.length > 0 ? (
              <div className="grid gap-4 md:grid-cols-2">
                {inProgressPlans.map((plan) => {
                  const planResources = plan.resources?.length || 0;
                  const urgency = getUrgencyStatus(plan.dueDate, plan.lastAccessedAt);
                  const daysUntilDue = getDaysUntilDue(plan.dueDate);
                  const daysSinceAccess = getDaysSinceAccess(plan.lastAccessedAt);

                  return (
                    <Card
                      key={plan.id}
                      className="hover:shadow-md transition-shadow border-2 border-primary/20"
                    >
                      <CardContent className="pt-6">
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2 flex-wrap">
                              <ClipboardList className="h-4 w-4 text-primary" />
                              <CardTitle className="text-base font-heading">{plan.title}</CardTitle>
                              {getUrgencyBadge(urgency, daysUntilDue, daysSinceAccess)}
                            </div>
                            <p className="text-sm text-muted-foreground line-clamp-2">{plan.description}</p>
                            {plan.dueDate && (
                              <div className="flex items-center gap-2 text-xs text-muted-foreground mt-2">
                                <Calendar className="h-3 w-3" />
                                <span>
                                  Due: {plan.dueDate.toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric' })}
                                  {daysUntilDue !== null && ` (${daysUntilDue > 0 ? daysUntilDue : "overdue"} days)`}
                                </span>
                              </div>
                            )}
                          </div>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="text-sm text-muted-foreground">{planResources} resources</div>
                          <Button size="sm" asChild>
                            <Link href={`/plan/${plan.id}`}>
                              <span className="flex items-center">
                                Continue
                                <ArrowRight className="ml-2 h-4 w-4" />
                              </span>
                            </Link>
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            ) : (
              <Card className="border-dashed">
                <CardContent className="py-6">
                  <p className="text-sm text-muted-foreground">
                    You don't have any learning plans in progress right now.
                  </p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      )}

      {/* Start New Section */}
      <div>
        <h3 className="text-2xl font-heading font-semibold mb-6">New Assignments</h3>

        <div className="space-y-6">
          {/* New Pathways */}
          <div>
            <div className="flex items-center gap-3 mb-3">
              <h4 className="text-lg font-semibold text-muted-foreground">Enrolled Pathways</h4>
              <Button
                variant="ghost"
                size="sm"
                asChild
                className="h-auto px-2 py-0 text-sm text-primary underline underline-offset-4 hover:bg-neutral-100 hover:decoration-2"
              >
                <Link href="/learning-pathways?tab=enrolled" className="inline-flex items-center gap-1">
                  <span>View all</span>
                  <ArrowRight className="h-3 w-3" />
                </Link>
              </Button>
            </div>

            {upcomingPathways.length > 0 ? (
              <div className="grid gap-4 md:grid-cols-2">
                {upcomingPathways.map(({ pathway, assignment }) => {
                  const daysUntilDue = getDaysUntilDue(assignment.dueDate);

                  return (
                    <Card
                      key={pathway.id}
                      className="hover:shadow-md transition-shadow border-2 border-border"
                    >
                      <CardContent className="pt-6">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2 flex-wrap">
                              <Route className="h-5 w-5 text-muted-foreground" />
                              <CardTitle className="text-lg font-heading">{pathway.title}</CardTitle>
                              <Badge
                                variant="outline"
                                className="border-blue-500 text-blue-700 bg-blue-50"
                              >
                                New
                              </Badge>
                              {assignment.dueDate && daysUntilDue !== null && (
                                <Badge
                                  variant="outline"
                                  className="border-blue-500 text-blue-700 bg-blue-50"
                                >
                                  Due in {daysUntilDue} days
                                </Badge>
                              )}
                            </div>
                            <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                              {pathway.description}
                            </p>
                            <div className="flex items-center gap-4 text-sm text-muted-foreground">
                              <span>{pathway.resources.length} resources</span>
                              <span>{Math.floor(pathway.estimatedDuration / 60)} hours</span>
                              {assignment.dueDate && (
                                <div className="flex items-center gap-1">
                                  <Calendar className="h-3 w-3" />
                                  <span>
                                    {assignment.dueDate.toLocaleDateString("en-GB", {
                                      day: "2-digit",
                                      month: "2-digit",
                                      year: "numeric",
                                    })}
                                  </span>
                                </div>
                              )}
                            </div>
                          </div>
                          <Button size="sm" variant="secondary" asChild>
                            <Link href={`/learning-pathways/${pathway.slug}`}>
                              <span className="flex items-center">
                                View Details
                                <ArrowRight className="ml-2 h-4 w-4" />
                              </span>
                            </Link>
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            ) : (
              <Card className="border-dashed">
                <CardContent className="py-6">
                  <p className="text-sm text-muted-foreground">
                    You don't have any new pathways assigned.
                  </p>
                </CardContent>
              </Card>
            )}
          </div>

          {/* New Learning Plans (Enrolled) */}
          {enrolledPlans.length > 0 && (
            <div>
              <div className="flex items-center gap-3 mb-3">
                <h4 className="text-lg font-semibold text-muted-foreground">Learning Plans</h4>
                <Button
                  variant="ghost"
                  size="sm"
                  asChild
                  className="h-auto px-2 py-0 text-sm text-primary underline underline-offset-4 hover:bg-neutral-100 hover:decoration-2"
                >
                  <Link href="/learning-plans" className="inline-flex items-center gap-1">
                    <span>View all</span>
                    <ArrowRight className="h-3 w-3" />
                  </Link>
                </Button>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                {enrolledPlans.map((plan) => {
                  const planResources = plan.resources?.length || 0;

                  return (
                    <Card
                      key={plan.id}
                      className="hover:shadow-md transition-shadow border-2 border-border"
                    >
                      <CardContent className="pt-6">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2 flex-wrap">
                              <ClipboardList className="h-5 w-5 text-muted-foreground" />
                              <CardTitle className="text-lg font-heading">{plan.title}</CardTitle>
                              <Badge
                                variant="outline"
                                className="border-blue-500 text-blue-700 bg-blue-50"
                              >
                                New
                              </Badge>
                            </div>
                            <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                              {plan.description}
                            </p>
                            <div className="flex items-center gap-4 text-sm text-muted-foreground">
                              <span>{planResources} resources</span>
                            </div>
                          </div>
                          <Button size="sm" variant="secondary" asChild>
                            <Link href={`/plan/${plan.id}`}>
                              <span className="flex items-center">
                                View Details
                                <ArrowRight className="ml-2 h-4 w-4" />
                              </span>
                            </Link>
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </div>
          )}
          
          {enrolledPlans.length === 0 && (
            <div>
              <div className="flex items-center gap-3 mb-3">
                <h4 className="text-lg font-semibold text-muted-foreground">Learning Plans</h4>
              </div>
              <Card className="border-dashed">
                <CardContent className="py-6">
                  <p className="text-sm text-muted-foreground">
                    Learning plans are created when you complete an assessment. Take an assessment to get your personalised learning plan.
                  </p>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </div>

      {/* Empty State */}
      {inProgressPathways.length === 0 &&
        inProgressPlans.length === 0 &&
        upcomingPathways.length === 0 &&
        enrolledPlans.length === 0 && (
          <Card className="text-center py-12">
            <CardContent>
              <CardTitle className="mb-2">No Assigned Learning</CardTitle>
              <CardDescription>You don't have any assigned learning at the moment.</CardDescription>
            </CardContent>
          </Card>
        )}
    </div>
  );
}

