"use client";

import { useMemo, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { mockPathways, mockPathwayAssignments } from "@/lib/mock-data";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import Link from "next/link";
import { ArrowRight, BookOpen, Calendar, Clock, Route } from "lucide-react";
import { PageLayout, PageHeader } from "@/components/layout/page-layout";
import { getCurrentUserId } from "@/lib/user";
import { cn } from "@/lib/utils";
import { LearningItemCard } from "@/components/learning/learning-item-card";
import { getContinueResourceIndex } from "@/lib/resource-navigation";
import { getResourceProgress } from "@/lib/resource-progress";

function LearningPathsContent() {
  const searchParams = useSearchParams();
  const initialTab = (searchParams.get("tab") as "in_progress" | "enrolled") || "in_progress";
  const [activeTab, setActiveTab] = useState<"in_progress" | "enrolled">(initialTab);

  const currentUserId = getCurrentUserId();

  // Get pathway assignments for current user
  const userAssignments = useMemo(() => {
    return mockPathwayAssignments.filter((a) => a.userId === currentUserId);
  }, []);

  // In progress pathways
  const inProgressPathways = useMemo(() => {
    return userAssignments
      .filter((a) => a.status === "in_progress")
      .map((assignment) => {
        const pathway = mockPathways.find((p) => p.id === assignment.pathwayId);
        return pathway ? { pathway, assignment } : null;
      })
      .filter(Boolean) as Array<{
      pathway: (typeof mockPathways)[0];
      assignment: (typeof mockPathwayAssignments)[0];
    }>;
  }, [userAssignments]);

  // Enrolled (assigned but not yet started) pathways
  const enrolledPathways = useMemo(() => {
    return userAssignments
      .filter((a) => a.status === "upcoming")
      .map((assignment) => {
        const pathway = mockPathways.find((p) => p.id === assignment.pathwayId);
        return pathway ? { pathway, assignment } : null;
      })
      .filter(Boolean) as Array<{
      pathway: (typeof mockPathways)[0];
      assignment: (typeof mockPathwayAssignments)[0];
    }>;
  }, [userAssignments]);

  return (
    <PageLayout>
      <PageHeader 
        title="My Learning Pathways"
        subtitle="View pathways assigned to you by your organisation. Pathways are sequential learning journeys with assessment requirements."
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2">
          {/* Tabs */}
          <div className="flex gap-2 mb-8 border-b border-border">
          <button
            onClick={() => setActiveTab("in_progress")}
            className={cn(
              "px-6 py-3 text-base font-medium transition-colors border-b-2 -mb-px",
              activeTab === "in_progress"
                ? "text-primary border-primary"
                : "text-muted-foreground border-transparent hover:text-primary"
            )}
          >
            In Progress
            {inProgressPathways.length > 0 && (
              <Badge variant="secondary" className="ml-2">
                {inProgressPathways.length}
              </Badge>
            )}
          </button>
          <button
            onClick={() => setActiveTab("enrolled")}
            className={cn(
              "px-6 py-3 text-base font-medium transition-colors border-b-2 -mb-px",
              activeTab === "enrolled"
                ? "text-primary border-primary"
                : "text-muted-foreground border-transparent hover:text-primary"
            )}
          >
            Enrolled
            {enrolledPathways.length > 0 && (
              <Badge variant="secondary" className="ml-2">
                {enrolledPathways.length}
              </Badge>
            )}
          </button>
        </div>

        {/* In Progress Tab */}
        {activeTab === "in_progress" && (
          <div className="space-y-6">
            {inProgressPathways.length > 0 ? (
              <>
                {inProgressPathways.map(({ pathway, assignment }) => {
                  // Calculate progress based on completed resources
                  const completedResourceIds = pathway.resources
                    .filter((r) => {
                      const progress = getResourceProgress(r.id);
                      return progress?.status === "completed";
                    })
                    .map((r) => r.id);
                  const completedResources = completedResourceIds.length;
                  const progressPercentage = (completedResources / pathway.resources.length) * 100;
                  
                  // Find the resource to continue with
                  const continueResourceIndex = getContinueResourceIndex(pathway);
                  const continueLink = `/learning-pathways/${pathway.slug}/learn?resource=${continueResourceIndex + 1}`;

                  return (
                    <LearningItemCard
                      key={pathway.id}
                      type="pathway"
                      status="in_progress"
                      item={pathway}
                      assignment={assignment}
                      progress={{
                        completed: completedResources,
                        total: pathway.resources.length,
                        percentage: progressPercentage,
                      }}
                      totalDuration={pathway.estimatedDuration}
                      resourceCount={pathway.resources.length}
                      continueLink={continueLink}
                      viewDetailsLink={`/learning-pathways/${pathway.slug}`}
                      continueLabel="Continue Pathway"
                      startLabel="Start Pathway"
                      icon={Route}
                      colorScheme="primary"
                      additionalBadges={
                        <>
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
                          <Badge variant="secondary">{pathway.category}</Badge>
                        </>
                      }
                    />
                  );
                })}
              </>
            ) : (
              <Card className="text-center py-12">
                <CardContent>
                  <BookOpen className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <CardTitle className="text-xl mb-2">No Pathways In Progress</CardTitle>
                  <CardDescription className="mb-6">
                    You don't have any pathways in progress. Check your enrolled pathways to see
                    what's been assigned to you.
                  </CardDescription>
                  <Button onClick={() => setActiveTab("enrolled")}>
                    <span className="flex items-center">
                      View Enrolled Pathways
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </span>
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>
        )}

        {/* Enrolled Tab */}
        {activeTab === "enrolled" && (
          <div className="space-y-6">
            {enrolledPathways.length > 0 ? (
              <>
                {enrolledPathways.map(({ pathway, assignment }) => {
                  return (
                    <LearningItemCard
                      key={pathway.id}
                      type="pathway"
                      status="enrolled"
                      item={pathway}
                      assignment={assignment}
                      totalDuration={pathway.estimatedDuration}
                      resourceCount={pathway.resources.length}
                      continueLink={`/learning-pathways/${pathway.slug}/learn?resource=1`}
                      viewDetailsLink={`/learning-pathways/${pathway.slug}`}
                      continueLabel="Continue Pathway"
                      startLabel="Start Pathway"
                      icon={Route}
                      colorScheme="primary"
                      additionalBadges={
                        <>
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
                          <Badge variant="secondary">{pathway.category}</Badge>
                        </>
                      }
                      infoMessage="This pathway has been assigned to you by your organisation. Once you start, it will move into your In Progress pathways."
                    />
                  );
                })}
              </>
            ) : (
              <Card className="text-center py-12">
                <CardContent>
                  <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <CardTitle className="text-xl mb-2">No Enrolled Pathways</CardTitle>
                  <CardDescription className="mb-6">
                    You don't have any pathways enrolled yet. Your organisation will assign pathways
                    to you when needed.
                  </CardDescription>
                </CardContent>
              </Card>
            )}
          </div>
        )}
        </div>
        
        {/* Right Side Container */}
        <div className="lg:col-span-1">
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Quick Overview</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Content placeholder - ready for future features.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}

export default function LearningPathsPage() {
  return (
    <Suspense fallback={
      <PageLayout>
        <div className="text-center py-12">
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </PageLayout>
    }>
      <LearningPathsContent />
    </Suspense>
  );
}


