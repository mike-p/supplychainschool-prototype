"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Building2, Target, TrendingUp, Users, ArrowRight, ClipboardCheck } from "lucide-react";
import Link from "next/link";
import { getCompanyByUserId, getCompanyProgress, getCompanyAssessments, mockUsers } from "@/lib/mock-data";
import { getCurrentUserId } from "@/lib/user";
import { useMemo } from "react";
import { PageLayout, PageHeader } from "@/components/layout/page-layout";

export default function OrganisationPage() {
  const currentUserId = getCurrentUserId();
  const company = getCompanyByUserId(currentUserId);
  const companyProgress = company ? getCompanyProgress(company.id) : undefined;
  const companyAssessments = company ? getCompanyAssessments(company.id) : undefined;

  const availableAssessments = useMemo(() => {
    if (!companyAssessments) return [];
    return companyAssessments.filter((a) => a.available);
  }, [companyAssessments]);

  const completedAssessments = useMemo(() => {
    if (!companyAssessments) return [];
    return companyAssessments.filter((a) => a.completedBy.includes(currentUserId));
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
          title={company.name}
          subtitle="Company overview and progress"
        />

        {/* Stats Cards */}
        <div className="grid gap-4 md:grid-cols-3">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Current Level</CardTitle>
              <Target className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{company.level}</div>
              <p className="text-xs text-muted-foreground">
                Target: {company.targetLevel}
              </p>
              <Progress value={(company.level / company.targetLevel) * 100} className="mt-2" />
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Overall Progress</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {companyProgress?.overallProgress || 0}%
              </div>
              <p className="text-xs text-muted-foreground">
                Towards company goals
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Assessments</CardTitle>
              <ClipboardCheck className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {completedAssessments.length} / {availableAssessments.length}
              </div>
              <p className="text-xs text-muted-foreground">
                Completed assessments
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="grid gap-4 md:grid-cols-2">
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ClipboardCheck className="h-5 w-5" />
                Company Assessments
              </CardTitle>
              <CardDescription>
                Take assessments to measure your company's sustainability capabilities
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild className="w-full">
                <Link href="/organisation/assessments">
                  View Assessments
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                Company Level
              </CardTitle>
              <CardDescription>
                View detailed company-level insights and benchmarks
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild className="w-full" variant="outline">
                <Link href="/organisation/level">
                  View Company Level
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Recent Assessments */}
        {completedAssessments.length > 0 && (
          <div>
            <h2 className="text-2xl font-heading font-semibold mb-4">Recent Assessments</h2>
            <div className="grid gap-4 md:grid-cols-2">
              {completedAssessments.slice(0, 2).map((assessment) => (
                <Card key={assessment.id}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <CardTitle className="text-lg">{assessment.title}</CardTitle>
                        <CardDescription className="mt-1">{assessment.description}</CardDescription>
                      </div>
                      <Badge variant="success">Completed</Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    {assessment.aggregatedResults && (
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-muted-foreground">Company Average</span>
                          <span className="font-semibold">{assessment.aggregatedResults.averageScore}%</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-muted-foreground">Completed By</span>
                          <span className="font-semibold">
                            {assessment.aggregatedResults.totalCompleted} / {assessment.aggregatedResults.totalMembers}
                          </span>
                        </div>
                      </div>
                    )}
                    <Button asChild variant="outline" size="sm" className="w-full mt-4">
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
      </div>
    </PageLayout>
    );
  }

