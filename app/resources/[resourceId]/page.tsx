"use client";

import { notFound, useParams } from "next/navigation";
import { getResourceById } from "@/lib/mock-data";
import { ResourceShell } from "@/components/learning/resource-shell";

export default function StandaloneResourcePage() {
  const params = useParams();
  const resourceId = params.resourceId as string;

  const resource = getResourceById(resourceId);

  if (!resource) {
    notFound();
  }

  return <ResourceShell resource={resource} context="standalone" />;
}

