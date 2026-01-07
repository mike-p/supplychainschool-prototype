"use client";

import { notFound, useParams, useRouter } from "next/navigation";
import { mockLearningPlans, getResourceById } from "@/lib/mock-data";
import { ResourceShell } from "@/components/learning/resource-shell";
import { getResourceProgress } from "@/lib/resource-progress";

export default function PlanResourcePage() {
  const params = useParams();
  const router = useRouter();
  const planId = params.id as string;
  const resourceId = params.resourceId as string;

  const plan = mockLearningPlans.find((p) => p.id === planId);
  const resource = getResourceById(resourceId);

  if (!plan || !resource) {
    notFound();
  }

  // Find resource index in plan
  const resourceIndex = plan.resources.findIndex((id) => id === resourceId);
  if (resourceIndex === -1) {
    notFound();
  }

  // Get completed resources
  const completedResourceIds = plan.resources.filter((id) => {
    const progress = getResourceProgress(id);
    return progress?.status === "completed";
  });

  const handleResourceChange = (newIndex: number) => {
    if (newIndex >= 0 && newIndex < plan.resources.length) {
      const newResourceId = plan.resources[newIndex];
      router.push(`/plan/${planId}/resource/${newResourceId}`);
    }
  };

  return (
    <ResourceShell
      resource={resource}
      learningPlan={plan}
      context="plan"
      currentResourceIndex={resourceIndex}
      onResourceChange={handleResourceChange}
      completedResourceIds={completedResourceIds}
    />
  );
}

