import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageLayout, PageHeader } from "@/components/layout/page-layout";

export default function AssessmentPage() {
  return (
    <PageLayout maxWidth="2xl">
      <PageHeader 
        title="Skills Assessment"
        subtitle="Take our assessment to get a personalised learning plan tailored to your needs"
      />
      
      <Card>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <h2 className="text-lg font-semibold">What to expect:</h2>
              <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                <li>5 questions about your experience and goals</li>
                <li>Takes approximately 5 minutes</li>
                <li>Get personalised course and path recommendations</li>
              </ul>
            </div>
            <Button size="lg" className="w-full" asChild>
              <Link href="/assessment/questions">
                <span className="flex items-center">
                  Start Assessment
                  <ArrowRight className="ml-2 h-4 w-4" />
                </span>
              </Link>
            </Button>
          </CardContent>
        </Card>
    </PageLayout>
  );
}

