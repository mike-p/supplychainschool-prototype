import { notFound } from "next/navigation";
import { mockLearningPlans, mockResources, getResourceById, mockEnrollments } from "@/lib/mock-data";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight, BookOpen, PlayCircle, Link as LinkIcon, FileText, Activity, Clock, Users, ClipboardList } from "lucide-react";
import { PageLayout } from "@/components/layout/page-layout";
import { getContinueResourceId } from "@/lib/resource-navigation";

interface LearningPlanPageProps {
  params: Promise<{ id: string }>;
}

export default async function LearningPlanPage({ params }: LearningPlanPageProps) {
  const { id } = await params;
  const plan = mockLearningPlans.find((p) => p.id === id);

  if (!plan) {
    notFound();
  }

  const currentUserId = "user-1"; // TODO: Replace with getCurrentUserId() when converted to client component
  
  // Calculate total duration and resource count
  const planResources = plan.resources.map(resourceId => getResourceById(resourceId)).filter(Boolean);
  const totalDuration = planResources.reduce((sum, r) => sum + (r?.duration || 0), 0);
  const resourceCount = planResources.length;
  
  // Calculate progress
  const userEnrollments = mockEnrollments.filter(e => e.userId === currentUserId);
  const enrolledResourceIds = userEnrollments.map(e => e.resourceId);
  const completedResources = plan.resources.filter(resourceId => enrolledResourceIds.includes(resourceId));
  const progressPercentage = resourceCount > 0 ? Math.round((completedResources.length / resourceCount) * 100) : 0;
  
  // Determine status
  const isInProgress = plan.lastAccessedAt !== undefined;
  const statusLabel = isInProgress ? "In Progress" : "Enrolled";

  return (
    <PageLayout>
      {/* Header Section */}
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-4">
          <Badge variant="outline" className="border-accent/50 text-accent bg-accent/5">
            Non-Sequential
          </Badge>
          <Badge variant="default">
            Assessment-Driven
          </Badge>
        </div>
        <h1 className="text-4xl font-heading font-bold mb-4">{plan.title}</h1>
        <p className="text-xl text-muted-foreground max-w-3xl mb-6">
          {plan.description}
        </p>
        
        {/* Meta Information */}
        <div className="flex flex-wrap items-center gap-6 text-sm">
          <div className="flex items-center text-muted-foreground">
            <Clock className="h-4 w-4 mr-2" />
            {Math.floor(totalDuration / 60)} hours
          </div>
          <div className="flex items-center text-muted-foreground">
            <Users className="h-4 w-4 mr-2" />
            {resourceCount} resources
          </div>
          <div className="flex items-center">
            <ClipboardList className="h-4 w-4 mr-2 text-muted-foreground" />
            <span className="text-muted-foreground">{statusLabel}</span>
            {isInProgress && (
              <span className="ml-2 text-muted-foreground">({progressPercentage}% complete)</span>
            )}
          </div>
        </div>
        
        {/* Primary Action Button */}
        <div className="mt-6">
          <Button size="lg" className="text-base px-8" asChild>
            <Link href={(() => {
              const continueResourceId = getContinueResourceId(plan);
              return continueResourceId 
                ? `/plan/${plan.id}/resource/${continueResourceId}`
                : `/plan/${plan.id}`;
            })()}>
              {isInProgress ? "Continue Plan" : "Start Plan"}
            </Link>
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl font-heading">Learning Resources</CardTitle>
              <CardDescription className="text-base">
                Your assessment-driven learning plan includes {resourceCount} recommended resources. Complete them in any order at your own pace.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2">
              {plan.resources.map((resourceId) => {
                const resource = getResourceById(resourceId);
                if (!resource) return null;
                
                const getResourceIcon = () => {
                  switch (resource.resourceType) {
                    case "video":
                      return <PlayCircle className="h-5 w-5 text-blue-500" />;
                    case "text":
                      return <BookOpen className="h-5 w-5 text-muted-foreground" />;
                    case "e-learning module":
                      return <Activity className="h-5 w-5 text-green-500" />;
                    case "pdf":
                      return <FileText className="h-5 w-5 text-red-500" />;
                    case "weblink":
                      return <LinkIcon className="h-5 w-5 text-blue-600" />;
                    default:
                      return <BookOpen className="h-5 w-5 text-muted-foreground" />;
                  }
                };
                
                return (
                  <Card key={resource.id} className="hover:shadow-md transition-shadow">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            {getResourceIcon()}
                            <CardTitle className="text-lg">{resource.title}</CardTitle>
                          </div>
                          {resource.description && (
                            <CardDescription className="mt-1">
                              {resource.description}
                            </CardDescription>
                          )}
                        </div>
                        <Badge variant="secondary" className="text-xs">
                          {resource.resourceType}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">
                          {resource.duration} minutes
                        </span>
                        <Button variant="outline" size="sm" asChild>
                          <Link href={`/plan/${plan.id}/resource/${resource.id}`}>
                            <span className="flex items-center">
                              View Resource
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
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-1">
          <Card className="sticky top-24">
            <CardHeader>
              <CardTitle className="text-xl font-heading">Plan Information</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <div className="text-sm font-medium mb-1">Status:</div>
                  <div className="text-sm text-muted-foreground">{statusLabel}</div>
                </div>
                {isInProgress && (
                  <div>
                    <div className="text-sm font-medium mb-1">Progress:</div>
                    <div className="text-sm text-muted-foreground">
                      {completedResources.length} of {resourceCount} resources started ({progressPercentage}%)
                    </div>
                  </div>
                )}
                <div>
                  <div className="text-sm font-medium mb-1">Total Duration:</div>
                  <div className="text-sm text-muted-foreground">
                    {Math.floor(totalDuration / 60)} hours
                  </div>
                </div>
                <div>
                  <div className="text-sm font-medium mb-1">Created:</div>
                  <div className="text-sm text-muted-foreground">
                    {plan.createdAt.toLocaleDateString("en-GB", {
                      day: "2-digit",
                      month: "2-digit",
                      year: "numeric",
                    })}
                  </div>
                </div>
                {plan.lastAccessedAt && (
                  <div>
                    <div className="text-sm font-medium mb-1">Last Accessed:</div>
                    <div className="text-sm text-muted-foreground">
                      {plan.lastAccessedAt.toLocaleDateString("en-GB", {
                        day: "2-digit",
                        month: "2-digit",
                        year: "numeric",
                      })}
                    </div>
                  </div>
                )}
                {plan.dueDate && (
                  <div>
                    <div className="text-sm font-medium mb-1">Due Date:</div>
                    <div className="text-sm text-muted-foreground">
                      {plan.dueDate.toLocaleDateString("en-GB", {
                        day: "2-digit",
                        month: "2-digit",
                        year: "numeric",
                      })}
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </PageLayout>
  );
}

