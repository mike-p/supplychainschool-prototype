"use client";

import { TopActionsDashboard } from "@/components/homepage/top-actions-dashboard";
import { QuickStatsSidebar } from "@/components/homepage/quick-stats-sidebar";
import { PageLayout } from "@/components/layout/page-layout";

export default function Home() {
  return (
    <PageLayout showBreadcrumbs={false}>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2">
          <TopActionsDashboard />
        </div>
        
        {/* Right Side Container */}
        <div className="lg:col-span-1">
          <QuickStatsSidebar />
        </div>
      </div>
    </PageLayout>
  );
}
