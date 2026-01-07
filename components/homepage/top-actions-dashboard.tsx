"use client";

import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, AlertCircle, PlayCircle, Sparkles, Route, ClipboardList, Calendar, Clock } from "lucide-react";
import { mockLearningPlans, mockPathways, mockPathwayAssignments, getResourceById } from "@/lib/mock-data";
import { getCurrentUserId } from "@/lib/user";
import { getDaysUntilDue, getDaysSinceAccess } from "@/lib/date-utils";
import { getContinueResourceIndex, getContinueResourceId } from "@/lib/resource-navigation";
import { getResourceProgress } from "@/lib/resource-progress";
import { useEffect, useState } from "react";

interface ActionItem {
  id: string;
  type: "pathway" | "plan";
  title: string;
  urgency: "overdue" | "due_soon" | "lapsing" | "normal";
  daysUntilDue: number | null;
  daysSinceAccess: number | null;
  dueDate?: Date;
  link: string;
  icon: typeof Route;
}

export function TopActionsDashboard() {
  const currentUserId = getCurrentUserId();
  const [actionItems, setActionItems] = useState<ActionItem[]>([]);
  const [continueLearning, setContinueLearning] = useState<{
    type: "pathway" | "plan";
    title: string;
    resourceTitle: string;
    link: string;
    icon: typeof Route;
  } | null>(null);
  const [recommendedNext, setRecommendedNext] = useState<{
    type: "pathway" | "plan" | "assessment";
    title: string;
    description: string;
    link: string;
    icon: typeof Route;
  } | null>(null);

  useEffect(() => {
    // Get all pathway assignments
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

    // Build Action Required items (prioritize overdue > due soon > lapsing)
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

    const actionItemsList: ActionItem[] = [];

    // Add pathways with urgency
    [...inProgressPathways, ...upcomingPathways].forEach(({ pathway, assignment }) => {
      const urgency = getUrgencyStatus(assignment.dueDate, assignment.lastAccessedAt);
      if (urgency !== "normal") {
        const continueResourceIndex = getContinueResourceIndex(pathway);
        actionItemsList.push({
          id: pathway.id,
          type: "pathway",
          title: pathway.title,
          urgency,
          daysUntilDue: getDaysUntilDue(assignment.dueDate),
          daysSinceAccess: getDaysSinceAccess(assignment.lastAccessedAt),
          dueDate: assignment.dueDate,
          link: `/learning-pathways/${pathway.slug}/learn?resource=${continueResourceIndex + 1}`,
          icon: Route,
        });
      }
    });

    // Add plans with urgency
    [...inProgressPlans, ...enrolledPlans].forEach((plan) => {
      const urgency = getUrgencyStatus(plan.dueDate, plan.lastAccessedAt);
      if (urgency !== "normal") {
        const continueResourceId = getContinueResourceId(plan);
        actionItemsList.push({
          id: plan.id,
          type: "plan",
          title: plan.title,
          urgency,
          daysUntilDue: getDaysUntilDue(plan.dueDate),
          daysSinceAccess: getDaysSinceAccess(plan.lastAccessedAt),
          dueDate: plan.dueDate,
          link: continueResourceId ? `/plan/${plan.id}/resource/${continueResourceId}` : `/plan/${plan.id}`,
          icon: ClipboardList,
        });
      }
    });

    // Sort by urgency priority: overdue > due_soon > lapsing
    actionItemsList.sort((a, b) => {
      const priority: Record<"overdue" | "due_soon" | "lapsing", number> = { overdue: 0, due_soon: 1, lapsing: 2 };
      // TypeScript guard - urgency should never be "normal" at this point since we filtered it out
      if (a.urgency === "normal" || b.urgency === "normal") return 0;
      return priority[a.urgency] - priority[b.urgency];
    });

    setActionItems(actionItemsList.slice(0, 3)); // Top 3 most urgent

    // Find Continue Learning (most recently accessed in-progress item)
    const allInProgress = [
      ...inProgressPathways.map(({ pathway, assignment }) => ({
        type: "pathway" as const,
        pathway,
        assignment,
        lastAccessed: assignment.lastAccessedAt,
      })),
      ...inProgressPlans.map((plan) => ({
        type: "plan" as const,
        plan,
        lastAccessed: plan.lastAccessedAt,
      })),
    ];

    // Sort by last accessed (most recent first)
    allInProgress.sort((a, b) => {
      const aDate = a.lastAccessed?.getTime() || 0;
      const bDate = b.lastAccessed?.getTime() || 0;
      return bDate - aDate;
    });

    if (allInProgress.length > 0) {
      const mostRecent = allInProgress[0];
      if (mostRecent.type === "pathway") {
        const continueResourceIndex = getContinueResourceIndex(mostRecent.pathway);
        const nextResource = mostRecent.pathway.resources[continueResourceIndex];
        setContinueLearning({
          type: "pathway",
          title: mostRecent.pathway.title,
          resourceTitle: nextResource?.title || "Continue Pathway",
          link: `/learning-pathways/${mostRecent.pathway.slug}/learn?resource=${continueResourceIndex + 1}`,
          icon: Route,
        });
      } else {
        const continueResourceId = getContinueResourceId(mostRecent.plan);
        const resource = continueResourceId ? getResourceById(continueResourceId) : null;
        setContinueLearning({
          type: "plan",
          title: mostRecent.plan.title,
          resourceTitle: resource?.title || "Continue Plan",
          link: continueResourceId ? `/plan/${mostRecent.plan.id}/resource/${continueResourceId}` : `/plan/${mostRecent.plan.id}`,
          icon: ClipboardList,
        });
      }
    }

    // Find Recommended Next (new assignment or assessment prompt)
    if (upcomingPathways.length > 0) {
      const nextPathway = upcomingPathways[0];
      setRecommendedNext({
        type: "pathway",
        title: nextPathway.pathway.title,
        description: `Start your new pathway: ${nextPathway.pathway.description}`,
        link: `/learning-pathways/${nextPathway.pathway.slug}`,
        icon: Route,
      });
    } else if (enrolledPlans.length > 0) {
      const nextPlan = enrolledPlans[0];
      setRecommendedNext({
        type: "plan",
        title: nextPlan.title,
        description: nextPlan.description || "Your personalised learning plan is ready to start.",
        link: `/plan/${nextPlan.id}`,
        icon: ClipboardList,
      });
    } else {
      // Suggest assessment if no new assignments
      setRecommendedNext({
        type: "assessment",
        title: "Take the Skills Assessment",
        description: "Get a personalised learning plan with 10 recommended courses tailored to your experience.",
        link: "/assessment",
        icon: Sparkles,
      });
    }
  }, [currentUserId]);

  const getUrgencyBadge = (urgency: string, daysUntilDue: number | null, daysSinceAccess: number | null) => {
    if (urgency === "overdue") {
      return (
        <Badge variant="outline" className="border-red-500 text-red-700 bg-red-50">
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
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-5xl font-heading font-bold mb-4">What should I do next?</h1>
        <p className="text-xl text-muted-foreground">
          Your personalised learning dashboard
        </p>
      </div>

      {/* Action Required Section */}
      {actionItems.length > 0 && (
        <div>
          <div className="flex items-center gap-2 mb-4">
            <AlertCircle className="h-5 w-5 text-red-500" />
            <h2 className="text-2xl font-heading font-semibold">Action Required</h2>
          </div>
          <div className="space-y-3">
            {actionItems.map((item) => {
              const Icon = item.icon;
              return (
                <Card key={item.id} className="border-2 border-red-200 bg-red-50/50 hover:shadow-md transition-shadow">
                  <CardContent className="pt-6">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2 flex-wrap">
                          <Icon className="h-5 w-5 text-red-600" />
                          <CardTitle className="text-lg font-heading">{item.title}</CardTitle>
                          {getUrgencyBadge(item.urgency, item.daysUntilDue, item.daysSinceAccess)}
                        </div>
                        {item.dueDate && (
                          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
                            <Calendar className="h-4 w-4" />
                            <span>
                              Due: {item.dueDate.toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric' })}
                            </span>
                          </div>
                        )}
                      </div>
                      <Button size="sm" className="bg-red-600 hover:bg-red-700 text-white" asChild>
                        <Link href={item.link}>
                          <span className="flex items-center">
                            Take Action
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

      {/* Continue Learning Section */}
      {continueLearning && (
        <div>
          <div className="flex items-center gap-2 mb-4">
            <PlayCircle className="h-5 w-5 text-primary" />
            <h2 className="text-2xl font-heading font-semibold">Continue Learning</h2>
          </div>
          <Card className="border-2 border-primary/20 bg-gradient-to-br from-primary/5 to-transparent hover:shadow-md transition-shadow">
            <CardContent className="pt-6">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    {(() => {
                      const IconComponent = continueLearning.icon;
                      return <IconComponent className="h-5 w-5 text-primary" />;
                    })()}
                    <CardTitle className="text-xl font-heading">{continueLearning.title}</CardTitle>
                  </div>
                  <CardDescription className="text-base mb-4">
                    Next: {continueLearning.resourceTitle}
                  </CardDescription>
                </div>
                <Button size="lg" asChild>
                  <Link href={continueLearning.link}>
                    <span className="flex items-center">
                      Continue
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </span>
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Recommended Next Section */}
      {recommendedNext && (
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="h-5 w-5 text-accent" />
            <h2 className="text-2xl font-heading font-semibold">Recommended Next</h2>
          </div>
          <Card className="border-2 border-accent/20 bg-gradient-to-br from-accent/5 to-transparent hover:shadow-md transition-shadow">
            <CardContent className="pt-6">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    {(() => {
                      const IconComponent = recommendedNext.icon;
                      return <IconComponent className="h-5 w-5 text-accent" />;
                    })()}
                    <CardTitle className="text-xl font-heading">{recommendedNext.title}</CardTitle>
                  </div>
                  <CardDescription className="text-base mb-4">
                    {recommendedNext.description}
                  </CardDescription>
                </div>
                <Button size="lg" variant="secondary" className="bg-accent hover:bg-accent/90 text-primary-foreground" asChild>
                  <Link href={recommendedNext.link}>
                    <span className="flex items-center">
                      Get Started
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </span>
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Empty State */}
      {actionItems.length === 0 && !continueLearning && !recommendedNext && (
        <Card className="text-center py-12">
          <CardContent>
            <CardTitle className="mb-2">All caught up!</CardTitle>
            <CardDescription>You don't have any learning items assigned at the moment.</CardDescription>
          </CardContent>
        </Card>
      )}

      {/* Quick Links */}
      <div className="pt-4 border-t border-border">
        <div className="flex flex-wrap gap-4">
          <Button variant="outline" asChild>
            <Link href="/learning-pathways">
              View All Pathways
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/learning-plans">
              View All Plans
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}

