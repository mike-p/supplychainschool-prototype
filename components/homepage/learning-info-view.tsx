"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ActivityView } from "./activity-view";
import { BenchmarkView } from "./benchmark-view";
import { AchievementsView } from "./achievements-view";
import { AssessmentHistoryView } from "./assessment-history-view";
import { ActivityItem, BenchmarkTopic } from "@/lib/mock-data";
import { AssessmentResult } from "@/types";

interface LearningInfoViewProps {
  activities: ActivityItem[];
  benchmarkTopics: BenchmarkTopic[];
  badgesCount: number;
  certificatesCount: number;
  assessments: AssessmentResult[];
}

export function LearningInfoView({
  activities,
  benchmarkTopics,
  badgesCount,
  certificatesCount,
  assessments,
}: LearningInfoViewProps) {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-5xl font-heading font-bold mb-4">Learning Info</h1>
        <p className="text-xl text-muted-foreground">Your activity, performance, and achievements</p>
      </div>

      <Tabs defaultValue="activity" className="w-full">
        <TabsList className="mb-6">
          <TabsTrigger value="activity">Activity</TabsTrigger>
          <TabsTrigger value="benchmarks">Benchmarks</TabsTrigger>
          <TabsTrigger value="achievements">Achievements</TabsTrigger>
          <TabsTrigger value="assessment-history">Assessment history</TabsTrigger>
        </TabsList>

        <TabsContent value="activity" className="mt-0">
          <ActivityView activities={activities} />
        </TabsContent>

        <TabsContent value="benchmarks" className="mt-0">
          <BenchmarkView topics={benchmarkTopics} />
        </TabsContent>

        <TabsContent value="achievements" className="mt-0">
          <AchievementsView badgesCount={badgesCount} certificatesCount={certificatesCount} />
        </TabsContent>

        <TabsContent value="assessment-history" className="mt-0">
          <AssessmentHistoryView assessments={assessments} />
        </TabsContent>
      </Tabs>
    </div>
  );
}

