"use client";

import { Resource, Pathway, LearningPlan } from "@/types";
import { PathwayNavigation } from "./pathway-navigation";
import { PlanNavigation } from "./plan-navigation";
import { ResourceTopBar } from "./resource-top-bar";
import { ResourceContent } from "./resource-content";
import { getResourceProgress } from "@/lib/resource-progress";
import { markResourceInProgress, markResourceCompleted } from "@/lib/resource-progress";
import { getNextPlanResourceIndex, getNextPathwayResourceIndex } from "@/lib/resource-navigation";
import { useRouter } from "next/navigation";

interface ResourceShellProps {
  resource: Resource;
  pathway?: Pathway;
  learningPlan?: LearningPlan;
  context: "pathway" | "plan" | "standalone";
  currentResourceIndex?: number; // For pathway/plan navigation
  onResourceChange?: (index: number) => void; // For pathway/plan navigation
  completedResourceIds?: string[]; // For pathway progress calculation
}

export function ResourceShell({
  resource,
  pathway,
  learningPlan,
  context,
  currentResourceIndex,
  onResourceChange,
  completedResourceIds = [],
}: ResourceShellProps) {
  const router = useRouter();
  const progress = getResourceProgress(resource.id);

  // Determine next resource info
  const getNextResourceInfo = () => {
    if (context === "pathway" && pathway && currentResourceIndex !== undefined) {
      return getNextPathwayResourceIndex(pathway, currentResourceIndex, completedResourceIds);
    }
    if (context === "plan" && learningPlan && currentResourceIndex !== undefined) {
      return getNextPlanResourceIndex(learningPlan, currentResourceIndex);
    }
    return null;
  };

  const nextResourceIndex = getNextResourceInfo();

  const handleStart = () => {
    markResourceInProgress(resource.id, 0);
  };

  const handleMarkComplete = () => {
    // Mark current resource as completed
    markResourceCompleted(resource.id);
    
    // Navigate to next resource if available
    if (nextResourceIndex !== null && onResourceChange) {
      onResourceChange(nextResourceIndex);
    } else if (context === "pathway" && pathway && nextResourceIndex !== null) {
      // For pathways, navigate to next resource
      const nextResource = pathway.resources[nextResourceIndex];
      router.push(`/learning-pathways/${pathway.slug}/learn?resource=${nextResourceIndex + 1}`);
    } else if (context === "plan" && learningPlan && nextResourceIndex !== null) {
      // For plans, navigate to next resource
      const nextResourceId = learningPlan.resources[nextResourceIndex];
      router.push(`/plan/${learningPlan.id}/resource/${nextResourceId}`);
    }
  };

  const handleNext = () => {
    if (nextResourceIndex !== null && onResourceChange) {
      onResourceChange(nextResourceIndex);
    }
  };

  // Determine back link for SCORM exit
  const getBackLink = () => {
    if (context === "pathway" && pathway) {
      return `/learning-pathways/${pathway.slug}`;
    }
    if (context === "plan" && learningPlan) {
      return `/plan/${learningPlan.id}`;
    }
    return "/";
  };

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-b from-neutral-50 to-white">
      {/* Top Bar - Always visible (includes breadcrumb) */}
      <ResourceTopBar
        resource={resource}
        pathway={pathway}
        learningPlan={learningPlan}
        context={context}
        onStart={handleStart}
        showNextButton={nextResourceIndex !== null}
        onNext={handleNext}
      />

      <div className="flex flex-1 min-h-0 overflow-hidden">
        {/* Left Navigation - For pathway and plan contexts */}
        {context === "pathway" && pathway && currentResourceIndex !== undefined && onResourceChange && (
          <PathwayNavigation
            pathway={pathway}
            currentResourceId={resource.id}
            onResourceSelect={onResourceChange}
            completedResourceIds={completedResourceIds}
          />
        )}
        {context === "plan" && learningPlan && currentResourceIndex !== undefined && onResourceChange && (
          <PlanNavigation
            plan={learningPlan}
            currentResourceId={resource.id}
            onResourceSelect={onResourceChange}
            completedResourceIds={completedResourceIds}
          />
        )}

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto">
          <div className="max-w-4xl mx-auto p-8">
            <ResourceContent 
              resource={resource} 
              backLink={getBackLink()}
              onMarkComplete={handleMarkComplete}
            />
          </div>
        </main>
      </div>
    </div>
  );
}

