import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import { mockAssessmentResults, mockLearningPlans, mockResources, getResourceById } from "@/lib/mock-data";
import { PageLayout, PageHeader } from "@/components/layout/page-layout";

export default function AssessmentResultsPage() {
  const result = mockAssessmentResults[0];
  const plan = mockLearningPlans[0];

  return (
    <PageLayout maxWidth="4xl">
      <PageHeader 
        title="Assessment Complete!"
        subtitle="Your personal learning plan has been automatically created based on your responses"
      />
      
      <div className="space-y-8">
        {/* Results Card */}
        <Card className="border-2 border-accent">
          <CardHeader className="text-center">
            <CardDescription className="text-base">
              Your assessment results
            </CardDescription>
          </CardHeader>
        </Card>

        {/* Learning Plan - Automatically Created */}
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Your Personal Learning Plan</CardTitle>
            <CardDescription>
              {plan.description}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Recommended Resources */}
            {plan.resources.length > 0 && (
              <div>
                <h3 className="font-semibold text-lg mb-2">Your Learning Resources</h3>
                <p className="text-muted-foreground mb-4">
                  Based on your assessment, we've created a personalised learning plan with {plan.resources.length} recommended resources.
                </p>
                <div className="grid gap-4 md:grid-cols-2">
                  {plan.resources.map((resourceId) => {
                    const resource = getResourceById(resourceId);
                    if (!resource) return null;
                    return (
                      <Card key={resource.id} className="hover:shadow-md transition-shadow">
                        <CardHeader>
                          <div className="flex items-start justify-between">
                            <div>
                              <CardTitle className="text-lg">{resource.title}</CardTitle>
                              {resource.description && (
                                <CardDescription className="mt-1">
                                  {resource.description}
                                </CardDescription>
                              )}
                            </div>
                            <Badge variant="secondary">
                              {resource.resourceType}
                            </Badge>
                          </div>
                        </CardHeader>
                        <CardContent>
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-muted-foreground">
                              {resource.duration} minutes
                            </span>
                            <Button variant="outline" size="sm">
                              <span className="flex items-center">
                                View Resource
                                <ArrowRight className="ml-2 h-4 w-4" />
                              </span>
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="pt-4 border-t">
              <Button size="lg" className="w-full" asChild>
                <Link href={`/learning-plans`}>
                  <span className="flex items-center">
                    View My Learning Plans
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </span>
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </PageLayout>
  );
}

