"use client";

import { useState, useEffect } from "react";
import { notFound, useParams, useSearchParams, useRouter } from "next/navigation";
import { getPathwayBySlug } from "@/lib/mock-data";
import { ResourceShell } from "@/components/learning/resource-shell";
import { getResourceProgress } from "@/lib/resource-progress";

export default function LearnPathwayPage() {
  const params = useParams();
  const searchParams = useSearchParams();
  const router = useRouter();
  const slug = params.slug as string;
  const path = getPathwayBySlug(slug);

  if (!path) {
    notFound();
  }
  
  // Get resource from URL parameter, default to 0 (first resource)
  const resourceParam = searchParams.get("resource");
  const initialResource = resourceParam ? Math.max(0, Math.min(parseInt(resourceParam) - 1, path.resources.length - 1)) : 0;
  const [activeResourceIndex, setActiveResourceIndex] = useState(initialResource);

  // Update active resource when URL parameter changes
  useEffect(() => {
    if (resourceParam) {
      const resourceIndex = parseInt(resourceParam) - 1;
      if (resourceIndex >= 0 && resourceIndex < path.resources.length) {
        setActiveResourceIndex(resourceIndex);
      }
    }
  }, [resourceParam, path.resources.length]);

  // Update URL when resource changes
  const handleResourceChange = (newIndex: number) => {
    setActiveResourceIndex(newIndex);
    router.push(`/learning-pathways/${slug}/learn?resource=${newIndex + 1}`, { scroll: false });
  };

  const activeResource = path.resources[activeResourceIndex];
  
  // Get completed resources from progress tracking
  const completedResourceIds = path.resources
    .filter((r) => {
      const progress = getResourceProgress(r.id);
      return progress?.status === "completed";
    })
    .map((r) => r.id);

  return (
    <ResourceShell
      resource={activeResource}
      pathway={path}
      context="pathway"
      currentResourceIndex={activeResourceIndex}
      onResourceChange={handleResourceChange}
      completedResourceIds={completedResourceIds}
    />
  );
}
