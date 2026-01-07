"use client";

import { Card, CardContent } from "@/components/ui/card";
import { AssessmentResult } from "@/types";

interface AssessmentHistoryViewProps {
  assessments: AssessmentResult[];
}

export function AssessmentHistoryView({ assessments }: AssessmentHistoryViewProps) {
  // Sort assessments by date (most recent first)
  const sortedAssessments = [...assessments].sort(
    (a, b) => b.completedAt.getTime() - a.completedAt.getTime()
  );

  const formatDate = (date: Date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    const hours = String(date.getHours()).padStart(2, "0");
    const minutes = String(date.getMinutes()).padStart(2, "0");
    return `${year}-${month}-${day} ${hours}:${minutes}`;
  };

  if (sortedAssessments.length === 0) {
    return (
      <Card>
        <CardContent className="py-12 text-center">
          <p className="text-muted-foreground">
            You haven't taken any assessments yet. Take an assessment to get a personalised learning plan.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-4 px-6 text-sm font-semibold text-muted-foreground">
                  Date
                </th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-muted-foreground">
                  Your Score
                </th>
              </tr>
            </thead>
            <tbody>
              {sortedAssessments.map((assessment) => (
                <tr
                  key={assessment.id}
                  className="border-b border-border hover:bg-neutral-50 transition-colors"
                >
                  <td className="py-4 px-6 text-sm text-muted-foreground">
                    {formatDate(assessment.completedAt)}
                  </td>
                  <td className="py-4 px-6 text-sm font-semibold">
                    {assessment.score !== undefined ? `${assessment.score}%` : "N/A"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}

