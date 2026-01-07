"use client";

import { LearningInfoView } from "@/components/homepage/learning-info-view";
import { UserInfoPanel } from "@/components/homepage/user-info-panel";
import { PageLayout } from "@/components/layout/page-layout";
import { mockUserSummary, mockActivity, mockBenchmarkTopics, getAssessmentHistoryForUser } from "@/lib/mock-data";
import { getCurrentUserId } from "@/lib/user";

export default function LearningInfoPage() {
  const currentUserId = getCurrentUserId();
  const assessments = getAssessmentHistoryForUser(currentUserId);

  return (
    <PageLayout>
      <div className="grid gap-8 lg:grid-cols-3">
            {/* Main Content Area */}
            <div className="lg:col-span-2">
              <LearningInfoView
                activities={mockActivity}
                benchmarkTopics={mockBenchmarkTopics}
                badgesCount={mockUserSummary.badgesCount}
                certificatesCount={mockUserSummary.certificatesCount}
                assessments={assessments}
              />
            </div>

            {/* Right Panel - User Info */}
            <div className="lg:col-span-1">
              <UserInfoPanel
                organization={mockUserSummary.organization}
                badgesCount={mockUserSummary.badgesCount}
                certificatesCount={mockUserSummary.certificatesCount}
              />
            </div>
          </div>
    </PageLayout>
  );
}

