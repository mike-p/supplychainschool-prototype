import { notFound } from "next/navigation";
import { getPathwayBySlug, getPathwayAttemptInfo } from "@/lib/mock-data";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { LearningPathVisualization } from "@/components/learning-path/learning-path-visualization";
import { Clock, Star, Users } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { PageLayout } from "@/components/layout/page-layout";

interface PathDetailPageProps {
  params: Promise<{ slug: string }>;
}

export default async function PathDetailPage({ params }: PathDetailPageProps) {
  const { slug } = await params;
  const path = getPathwayBySlug(slug);

  if (!path) {
    notFound();
  }

  const totalResources = path.resources.length;
  
  // Mock ratings data
  const rating = 4.7;
  const reviewCount = 1243;

  const currentUserId = "user-1"; // TODO: Replace with getCurrentUserId() when converted to client component
  
  // Get attempt information for this pathway and user
  const attemptInfo = getPathwayAttemptInfo(path.id, currentUserId);

  return (
    <PageLayout>
      {/* Header Section */}
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-4">
          <Badge variant={path.level === "foundation" ? "level-foundation" : path.level === "intermediate" ? "level-intermediate" : "level-advanced"}>
            {path.level}
          </Badge>
          <Badge variant="secondary">{path.category}</Badge>
        </div>
        <h1 className="text-4xl font-heading font-bold mb-4">{path.title}</h1>
        <p className="text-xl text-muted-foreground max-w-3xl mb-6">
          {path.description}
        </p>
          
          {/* Meta Information */}
          <div className="flex flex-wrap items-center gap-6 text-sm">
            <div className="flex items-center gap-2">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={cn(
                      "h-4 w-4",
                      i < Math.floor(rating)
                        ? "fill-yellow-400 text-yellow-400"
                        : i < rating
                        ? "fill-yellow-400/50 text-yellow-400"
                        : "text-neutral-300"
                    )}
                  />
                ))}
              </div>
              <span className="font-semibold ml-1">{rating}</span>
              <span className="text-muted-foreground">({reviewCount.toLocaleString()} reviews)</span>
            </div>
            <div className="flex items-center text-muted-foreground">
              <Clock className="h-4 w-4 mr-2" />
              {Math.floor(path.estimatedDuration / 60)} hours
            </div>
            <div className="flex items-center text-muted-foreground">
              <Users className="h-4 w-4 mr-2" />
              {totalResources} resources
            </div>
          </div>
          
          {/* Start Button */}
          <div className="mt-6">
            <Button size="lg" className="text-base px-8" asChild>
              <Link href={`/learning-pathways/${slug}/learn`}>
                Start Pathway
              </Link>
            </Button>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl font-heading">Pathway Overview</CardTitle>
                <CardDescription className="text-base">
                  Follow the steps below to complete this learning path
                </CardDescription>
              </CardHeader>
              <CardContent>
                <LearningPathVisualization path={path} />
              </CardContent>
            </Card>
          </div>

          {/* Placeholder Sidebar */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle className="text-xl font-heading">Additional Information</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col space-y-1.5 p-6">
                  <div className="space-y-4">
                    <div>
                      <div className="text-sm font-medium mb-1">Number of attempts allowed:</div>
                      <div className="text-sm text-muted-foreground">
                        {attemptInfo.attemptsAllowed === null ? "Unlimited" : attemptInfo.attemptsAllowed}
                      </div>
                    </div>
                    <div>
                      <div className="text-sm font-medium mb-1">Number of attempts you have made:</div>
                      <div className="text-sm text-muted-foreground">{attemptInfo.attemptsMade}</div>
                    </div>
                    {attemptInfo.attempts.length > 0 && (
                      <>
                        {attemptInfo.attempts.map((attempt) => (
                          <div key={attempt.id}>
                            <div className="text-sm font-medium mb-1">Grade for attempt {attempt.attemptNumber}:</div>
                            <div className="text-sm text-muted-foreground">{attempt.grade}%</div>
                          </div>
                        ))}
                      </>
                    )}
                    <div>
                      <div className="text-sm font-medium mb-1">Grading method:</div>
                      <div className="text-sm text-muted-foreground">
                        {attemptInfo.gradingMethod === "highest" && "Highest attempt"}
                        {attemptInfo.gradingMethod === "average" && "Average of attempts"}
                        {attemptInfo.gradingMethod === "latest" && "Latest attempt"}
                      </div>
                    </div>
                    <div>
                      <div className="text-sm font-medium mb-1">Grade reported:</div>
                      <div className="text-sm text-muted-foreground">
                        {attemptInfo.gradeReported > 0 ? `${attemptInfo.gradeReported}%` : "No attempts yet"}
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
    </PageLayout>
  );
}

