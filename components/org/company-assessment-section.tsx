"use client";

import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, ClipboardCheck } from "lucide-react";

interface CompanyAssessmentSectionProps {
  organisationName: string;
}

export function CompanyAssessmentSection({ organisationName }: CompanyAssessmentSectionProps) {
  return (
    <Card className="border-2 border-primary/20 hover:border-primary/40 transition-all">
      <CardHeader>
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
            <ClipboardCheck className="h-6 w-6 text-primary" />
          </div>
          <div className="flex-1">
            <CardTitle className="text-xl font-heading mb-2">Company Assessment</CardTitle>
            <CardDescription className="text-base">
              Complete a company assessment to measure {organisationName}'s sustainability capabilities and track company-level progress.
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="p-4 rounded-lg bg-primary/5 border border-primary/20">
            <h3 className="font-semibold mb-2">What you'll get:</h3>
            <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
              <li>Company-level score and progress tracking</li>
              <li>Skill area breakdown and recommendations</li>
              <li>Benchmarking against industry averages</li>
            </ul>
          </div>
          <Button size="lg" className="w-full" asChild>
            <Link href="/organisation/assessments">
              <span className="flex items-center">
                Create Company Assessment
                <ArrowRight className="ml-2 h-4 w-4" />
              </span>
            </Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

