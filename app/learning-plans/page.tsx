"use client";

import { useState, useMemo, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { ArrowRight, BookOpen, ClipboardCheck, ClipboardList } from "lucide-react";
import { mockLearningPlans, mockResources, mockEnrollments, getResourceById } from "@/lib/mock-data";
import { getCurrentUserId } from "@/lib/user";
import { PageLayout, PageHeader } from "@/components/layout/page-layout";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import { LearningItemCard } from "@/components/learning/learning-item-card";
import { getContinueResourceId } from "@/lib/resource-navigation";
import { LearningPlan } from "@/types";

// Client component wrapper to handle continue link calculation
function LearningPlanCardWithContinue({
  plan,
  planResources,
  progress,
  totalDuration,
  defaultContinueLink,
  status = "in_progress",
  lastAccessedAt,
  createdAt,
  infoMessage,
}: {
  plan: LearningPlan;
  planResources: ReturnType<typeof getResourceById>[];
  progress?: { completed: number; total: number; percentage: number };
  totalDuration: number;
  defaultContinueLink: string;
  status?: "in_progress" | "enrolled";
  lastAccessedAt?: Date;
  createdAt?: Date;
  infoMessage?: string;
}) {
  const [continueLink, setContinueLink] = useState(defaultContinueLink);

  useEffect(() => {
    // Calculate continue link on client side only
    const continueResourceId = getContinueResourceId(plan);
    const link = continueResourceId 
      ? `/plan/${plan.id}/resource/${continueResourceId}`
      : `/plan/${plan.id}`;
    setContinueLink(link);
  }, [plan]);

  return (
    <LearningItemCard
      type="plan"
      status={status}
      item={plan}
      lastAccessedAt={lastAccessedAt}
      createdAt={createdAt}
      progress={progress}
      totalDuration={totalDuration}
      resourceCount={planResources.length}
      continueLink={continueLink}
      viewDetailsLink={`/plan/${plan.id}`}
      continueLabel="Continue Plan"
      startLabel="Start Plan"
      icon={ClipboardList}
      colorScheme="accent"
      infoMessage={infoMessage}
    />
  );
}

export default function LearningPlansPage() {
  const [activeTab, setActiveTab] = useState<"in_progress" | "enrolled" | "browse">("in_progress");
  const currentUserId = getCurrentUserId();
  
  // Filter for assessment-driven plans for current user
  const personalPlans = useMemo(() => {
    return mockLearningPlans.filter(
      plan => plan.type === "assessment-driven" && plan.userId === currentUserId
    );
  }, [currentUserId]);

  // Distinguish between in-progress (started) and enrolled (not yet started)
  const inProgressPlans = personalPlans.filter(
    p => p.status === "active" && p.lastAccessedAt !== undefined
  );
  const enrolledPlans = personalPlans.filter(
    p => p.status === "active" && p.lastAccessedAt === undefined
  );
  
  // Helper to calculate plan progress
  const getPlanProgress = (planId: string) => {
    const plan = personalPlans.find(p => p.id === planId);
    if (!plan) return { completed: 0, total: 0, percentage: 0 };
    
    const userEnrollments = mockEnrollments.filter(e => e.userId === currentUserId);
    const enrolledResourceIds = userEnrollments.map(e => e.resourceId);
    const planEnrolledResources = plan.resources.filter(resourceId => enrolledResourceIds.includes(resourceId));
    
    return {
      completed: planEnrolledResources.length,
      total: plan.resources.length,
      percentage: Math.round((planEnrolledResources.length / plan.resources.length) * 100)
    };
  };

  return (
    <PageLayout>
      <PageHeader 
        title="Learning Plans"
        subtitle="Your personal learning plans created from assessments. These are tailored to your experience and goals."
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
            {inProgressPlans.length > 0 && (
              <Badge variant="secondary" className="ml-2">
                {inProgressPlans.length}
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
            {enrolledPlans.length > 0 && (
              <Badge variant="secondary" className="ml-2">
                {enrolledPlans.length}
              </Badge>
            )}
          </button>
          <button
            onClick={() => setActiveTab("browse")}
            className={cn(
              "px-6 py-3 text-base font-medium transition-colors border-b-2 -mb-px",
              activeTab === "browse"
                ? "text-primary border-primary"
                : "text-muted-foreground border-transparent hover:text-primary"
            )}
          >
            Create New Plan
          </button>
        </div>

        {/* In Progress Plans Tab */}
        {activeTab === "in_progress" && (
          <div className="space-y-6">
            {inProgressPlans.length > 0 ? (
              <>
                {inProgressPlans.map((plan) => {
                  const planResources = plan.resources.map(resourceId => 
                    getResourceById(resourceId)
                  ).filter(Boolean);
                  const progress = getPlanProgress(plan.id);
                  const totalDuration = planResources.reduce((sum, r) => sum + (r?.duration || 0), 0);
                  
                  // Default to first resource for SSR, will be updated on client
                  const defaultContinueLink = plan.resources.length > 0
                    ? `/plan/${plan.id}/resource/${plan.resources[0]}`
                    : `/plan/${plan.id}`;
                  
                  return (
                    <LearningPlanCardWithContinue
                      key={plan.id}
                      plan={plan}
                      planResources={planResources}
                      progress={progress}
                      totalDuration={totalDuration}
                      defaultContinueLink={defaultContinueLink}
                    />
                  );
                })}
              </>
            ) : (
              <Card className="text-center py-12">
                <CardContent>
                  <ClipboardCheck className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <CardTitle className="text-xl mb-2">No Plans In Progress</CardTitle>
                  <CardDescription className="mb-6">
                    You don't have any learning plans in progress. Start a plan to begin learning.
                  </CardDescription>
                </CardContent>
              </Card>
            )}
          </div>
        )}

        {/* Enrolled Plans Tab */}
        {activeTab === "enrolled" && (
          <div className="space-y-6">
            {enrolledPlans.length > 0 ? (
              <>
                {enrolledPlans.map((plan) => {
                  const planResources = plan.resources.map(resourceId => 
                    getResourceById(resourceId)
                  ).filter(Boolean);
                  const totalDuration = planResources.reduce((sum, r) => sum + (r?.duration || 0), 0);
                  
                  // Default to first resource for SSR, will be updated on client
                  const defaultContinueLink = plan.resources.length > 0
                    ? `/plan/${plan.id}/resource/${plan.resources[0]}`
                    : `/plan/${plan.id}`;
                  
                  return (
                    <LearningPlanCardWithContinue
                      key={plan.id}
                      plan={plan}
                      planResources={planResources}
                      totalDuration={totalDuration}
                      defaultContinueLink={defaultContinueLink}
                      status="enrolled"
                      createdAt={plan.createdAt}
                      infoMessage="This learning plan was created from your assessment. You can complete resources in any order at your own pace."
                    />
                  );
                })}
              </>
            ) : (
              <Card className="text-center py-12">
                <CardContent>
                  <ClipboardCheck className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <CardTitle className="text-xl mb-2">No Enrolled Plans</CardTitle>
                  <CardDescription className="mb-6">
                    You don't have any learning plans that are enrolled but not yet started.
                  </CardDescription>
                </CardContent>
              </Card>
            )}
          </div>
        )}

        {/* Create New Plan Tab */}
        {activeTab === "browse" && (
          <div>
            <Card className="border-2 border-accent/20">
              <CardHeader>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center">
                    <ClipboardCheck className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <CardTitle className="text-2xl font-heading">Create a Learning Plan</CardTitle>
                    <CardDescription className="text-base mt-2">
                      Take our skills assessment to get a personalised learning plan with 10 recommended courses tailored to your experience and goals.
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-4 rounded-lg bg-accent/5 border border-accent/20">
                    <h3 className="font-semibold mb-2">What you'll get:</h3>
                    <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                      <li>10 resources tailored to your skills and goals</li>
                      <li>Personalised recommendations based on your assessment</li>
                      <li>Flexible learning at your own pace</li>
                    </ul>
                  </div>
                  <Button className="w-full bg-accent hover:bg-accent/90 text-primary-foreground" size="lg" asChild>
                    <Link href="/assessment">
                      <span className="flex items-center">
                        Start Assessment
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </span>
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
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

