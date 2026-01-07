"use client";

import { ActionRequiredSection } from "@/components/homepage/action-required-section";
import { PageLayout, PageHeader } from "@/components/layout/page-layout";

export default function ActionRequiredPage() {
  return (
    <PageLayout>
      <PageHeader 
        title="Action Required"
        subtitle="Items that need your immediate attention"
      />
      <ActionRequiredSection />
    </PageLayout>
  );
}

