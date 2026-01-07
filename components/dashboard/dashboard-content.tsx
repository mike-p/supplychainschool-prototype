"use client";

import { URLState, getPrimaryAction } from "@/lib/url-state";
import { getUserByState, mockEnrollments, mockProgress, mockPathways } from "@/lib/mock-data";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import Link from "next/link";
import { ArrowRight, BookOpen, Target } from "lucide-react";

interface DashboardContentProps {
  urlState: URLState;
}

export function DashboardContent({ urlState }: DashboardContentProps) {
  const user = getUserByState(urlState.state);
  const primaryAction = getPrimaryAction(urlState.state);
  const enrollments = mockEnrollments.filter((e) => e.userId === user.id);
  const progress = mockProgress.filter((p) => p.userId === user.id);
  const activePath = urlState.state === "allocated" ? mockPathways[0] : null;

  return (
    <div className="space-y-8">
      {/* Hero Section - Next Best Action */}
      <Card className="border-2 border-primary/20 bg-gradient-to-br from-primary/5 to-transparent mb-12">
        <CardHeader className="pb-4">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-4xl font-heading mb-3">Welcome back, {user.name}</CardTitle>
              <CardDescription className="text-lg">
                {urlState.state === "allocated" && "You have an allocated learning pathway to complete."}
                {urlState.state === "member" && "Take the assessment to get your personalised learning plan."}
                {urlState.state === "individual" && "Continue your learning journey or explore new paths."}
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Button size="lg" className="text-base px-8" asChild>
            <Link href={primaryAction.href}>
              <span className="flex items-center">
                {primaryAction.label}
                <ArrowRight className="ml-2 h-5 w-5" />
              </span>
            </Link>
          </Button>
        </CardContent>
      </Card>

      {/* Progress Summary */}
      <div className="mb-12">
        <h2 className="text-3xl font-heading font-bold mb-6">Your Progress</h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {enrollments.map((enrollment) => {
            const courseProgress = progress.find((p: any) => p.courseId === (enrollment as any).courseId);
            const progressValue = courseProgress?.progressPercentage || 0;

            return (
              <Card key={enrollment.id}>
                <CardHeader>
                  <CardTitle className="text-lg">Course in Progress</CardTitle>
                  <CardDescription>
                    {progressValue}% complete
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Progress value={progressValue} showLabel />
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Continue Learning */}
      {enrollments.length > 0 && (
        <div className="mb-12">
          <h2 className="text-3xl font-heading font-bold mb-6">Continue Learning</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {enrollments.slice(0, 2).map((enrollment) => {
              const courseProgress = progress.find((p: any) => p.courseId === (enrollment as any).courseId);
              return (
                <Card key={enrollment.id} className="hover:shadow-md transition-shadow">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle>Course Title</CardTitle>
                        <CardDescription className="mt-1">
                          Continue where you left off
                        </CardDescription>
                      </div>
                      <BookOpen className="h-5 w-5 text-muted-foreground" />
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <Progress value={courseProgress?.progressPercentage || 0} />
                      <Button variant="outline" size="sm" asChild>
                        <Link href={`/courses/${(enrollment as any).courseId || enrollment.resourceId}`}>
                          Continue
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

      {/* Allocated Pathway - Quick Link */}
      {activePath && (
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-3xl font-heading font-bold">My Learning Pathways</h2>
            <Button variant="outline" asChild>
              <Link href="/learning-pathways">
                Manage All Pathways
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
          <Card className="hover:shadow-md transition-shadow">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-xl">{activePath.title}</CardTitle>
                  <CardDescription className="mt-1">
                    {activePath.description}
                  </CardDescription>
                </div>
                <Target className="h-5 w-5 text-primary" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div className="text-sm text-muted-foreground">
                  {activePath.resources.length} resources
                </div>
                <Button asChild>
                  <Link href={`/learning-pathways/${activePath.slug}/learn?step=1`}>
                    <span className="flex items-center">
                      Continue Pathway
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
  );
}

