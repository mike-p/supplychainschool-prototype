"use client";

import { RequiredLearningView } from "@/components/homepage/required-learning-view";
import { ActionRequiredSection } from "@/components/homepage/action-required-section";
import { PageLayout } from "@/components/layout/page-layout";

export default function AssignedLearningPage() {
  return (
    <PageLayout>
      <div className="space-y-12">
        {/* Action Required Section */}
        <section>
          <div className="mb-6">
            <h2 className="text-3xl font-heading font-bold mb-2">Action Required</h2>
            <p className="text-muted-foreground">
              Items that need your immediate attention
            </p>
          </div>
          <ActionRequiredSection />
        </section>

        {/* Assigned Learning Content */}
        <section className="pt-8 border-t">
          <RequiredLearningView />
        </section>
      </div>
    </PageLayout>
  );
}

