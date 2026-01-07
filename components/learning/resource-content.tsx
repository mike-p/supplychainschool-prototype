"use client";

import { Resource } from "@/types";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ResourceTabs } from "./resource-tabs";
import { VideoResource } from "./resource-renderers/video-resource";
import { TextResource } from "./resource-renderers/text-resource";
import { PdfResource } from "./resource-renderers/pdf-resource";
import { WeblinkResource } from "./resource-renderers/weblink-resource";
import { ScormResource } from "./resource-renderers/scorm-resource";

interface ResourceContentProps {
  resource: Resource;
  backLink?: string; // For SCORM exit control
  onMarkComplete?: () => void; // Callback when resource is marked complete
}

export function ResourceContent({ resource, backLink, onMarkComplete }: ResourceContentProps) {
  const renderResourceByType = () => {
    switch (resource.resourceType) {
      case "video":
        return <VideoResource resource={resource} onMarkComplete={onMarkComplete} />;
      case "text":
        return <TextResource resource={resource} onMarkComplete={onMarkComplete} />;
      case "pdf":
        return <PdfResource resource={resource} onMarkComplete={onMarkComplete} />;
      case "weblink":
        return <WeblinkResource resource={resource} onMarkComplete={onMarkComplete} />;
      case "e-learning module":
        return <ScormResource resource={resource} backLink={backLink} onMarkComplete={onMarkComplete} />;
      default:
        return (
          <Card>
            <CardContent className="p-8 text-center text-muted-foreground">
              Unknown resource type: {resource.resourceType}
            </CardContent>
          </Card>
        );
    }
  };

  return (
    <div className="space-y-8">
      {/* Resource Content */}
      <div>{renderResourceByType()}</div>

      {/* Tabs */}
      <ResourceTabs resource={resource} />
    </div>
  );
}

