"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ClipboardCheck, ArrowRight, CheckCircle2, Clock } from "lucide-react";
import Link from "next/link";
import { getCompanyByUserId, getCompanyAssessments, mockUsers } from "@/lib/mock-data";
import { getCurrentUserId } from "@/lib/user";
import { useMemo } from "react";
import { PageLayout, PageHeader } from "@/components/layout/page-layout";

export default function OrganisationAssessmentsPage() {
  const currentUserId = getCurrentUserId();
  const company = getCompanyByUserId(currentUserId);
  const companyAssessments = company ? getCompanyAssessments(company.id) : undefined;

  const { available, completed } = useMemo(() => {
    if (!companyAssessments) return { available: [], completed: [] };
    
    const availableAssessments = companyAssessments.filter((a) => a.available);
    const completedAssessments = availableAssessments.filter((a) => 
      a.completedBy.includes(currentUserId)
    );
    const notCompletedAssessments = availableAssessments.filter((a) => 
      !a.completedBy.includes(currentUserId)
    );

    return {
      available: notCompletedAssessments,
      completed: completedAssessments,
    };
  }, [companyAssessments, currentUserId]);

  if (!company) {
    return (
      <PageLayout showBreadcrumbs={false}>
        <Card>
          <CardHeader>
            <CardTitle>No Organisation</CardTitle>
            <CardDescription>You are not associated with any organisation.</CardDescription>
          </CardHeader>
        </Card>
      </PageLayout>
    );
  }

  return (
    <PageLayout showBreadcrumbs={false}>
      <div className="space-y-8">
        <PageHeader 
          title="Company Assessments"
          subtitle={`Take assessments to measure ${company.name}'s sustainability capabilities. Your results contribute to company-level insights.`}
        />

        {/* Available Assessments */}
        {available.length > 0 && (
          <div>
            <h2 className="text-2xl font-heading font-semibold mb-4">Available Assessments</h2>
            <div className="grid gap-4 md:grid-cols-2">
              {available.map((assessment) => (
                <Card key={assessment.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <CardTitle className="text-lg flex items-center gap-2">
                          <ClipboardCheck className="h-5 w-5 text-primary" />
                          {assessment.title}
                        </CardTitle>
                        <CardDescription className="mt-2">
                          {assessment.description}
                        </CardDescription>
                      </div>
                      <Badge variant="outline" className="border-blue-500 text-blue-700 bg-blue-50">
                        Available
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    {assessment.aggregatedResults && assessment.aggregatedResults.totalCompleted > 0 && (
                      <div className="mb-4 p-3 rounded-lg bg-neutral-50">
                        <div className="text-sm text-muted-foreground mb-1">Company Progress</div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium">
                            {assessment.aggregatedResults.totalCompleted} / {assessment.aggregatedResults.totalMembers} completed
                          </span>
                          {assessment.aggregatedResults.averageScore > 0 && (
                            <span className="text-sm font-semibold">
                              Avg: {assessment.aggregatedResults.averageScore}%
                            </span>
                          )}
                        </div>
                      </div>
                    )}
                    <Button asChild className="w-full">
                      <Link href={`/assessment?context=company&assessmentId=${assessment.id}`}>
                        <span className="flex items-center">
                          Take Assessment
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </span>
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Completed Assessments */}
        {completed.length > 0 && (
          <div>
            <h2 className="text-2xl font-heading font-semibold mb-4">Completed Assessments</h2>
            <div className="grid gap-4 md:grid-cols-2">
              {completed.map((assessment) => (
                <Card key={assessment.id} className="border-green-200">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <CardTitle className="text-lg flex items-center gap-2">
                          <CheckCircle2 className="h-5 w-5 text-green-600" />
                          {assessment.title}
                        </CardTitle>
                        <CardDescription className="mt-2">
                          {assessment.description}
                        </CardDescription>
                      </div>
                      <Badge variant="success">Completed</Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    {assessment.aggregatedResults && (
                      <div className="space-y-3 mb-4">
                        <div className="p-3 rounded-lg bg-green-50 border border-green-200">
                          <div className="text-sm text-muted-foreground mb-1">Your Score</div>
                          <div className="text-2xl font-bold text-green-700">
                            {assessment.aggregatedResults.averageScore}%
                          </div>
                        </div>
                        <div className="p-3 rounded-lg bg-neutral-50">
                          <div className="text-sm text-muted-foreground mb-1">Company Baseline</div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-medium">
                              {assessment.aggregatedResults.totalCompleted} / {assessment.aggregatedResults.totalMembers} completed
                            </span>
                            <span className="text-sm font-semibold">
                              Avg: {assessment.aggregatedResults.averageScore}%
                            </span>
                          </div>
                        </div>
                      </div>
                    )}
                    <Button asChild variant="outline" className="w-full">
                      <Link href={`/organisation/assessments/${assessment.id}`}>
                        View Results
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Empty State */}
        {available.length === 0 && completed.length === 0 && (
          <Card>
            <CardHeader>
              <CardTitle>No Assessments Available</CardTitle>
              <CardDescription>
                There are no company assessments available at this time.
              </CardDescription>
            </CardHeader>
          </Card>
        )}
      </div>
    </PageLayout>
    );
  }

