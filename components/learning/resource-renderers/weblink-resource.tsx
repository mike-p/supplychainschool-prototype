"use client";

import { useState } from "react";
import { Resource } from "@/types";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link as LinkIcon, ExternalLink, CheckCircle2, AlertTriangle } from "lucide-react";
import { getResourceProgress, markResourceCompleted } from "@/lib/resource-progress";

interface WeblinkResourceProps {
  resource: Resource;
  onMarkComplete?: () => void;
}

export function WeblinkResource({ resource, onMarkComplete }: WeblinkResourceProps) {
  const [hasOpenedLink, setHasOpenedLink] = useState(false);
  const progress = getResourceProgress(resource.id);
  const isCompleted = progress?.status === "completed";

  const handleOpenLink = () => {
    if (resource.url) {
      window.open(resource.url, "_blank", "noopener,noreferrer");
      setHasOpenedLink(true);
      // Mark as in progress when link is opened
      if (progress?.status === "not_started") {
        // Will be handled by mark complete button
      }
    }
  };

  const handleMarkComplete = () => {
    markResourceCompleted(resource.id);
    if (onMarkComplete) {
      onMarkComplete();
    }
  };

  if (!resource.url) {
    return (
      <Card>
        <CardContent className="p-8 text-center text-muted-foreground">
          No URL provided for this resource.
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>External Link Resource</CardTitle>
        <CardDescription>{resource.description || "Access the external resource below"}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {/* Warning Banner */}
          <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg">
            <div className="flex items-start gap-3">
              <AlertTriangle className="h-5 w-5 text-amber-600 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-semibold text-amber-900 mb-1">You're leaving the platform</h3>
                <p className="text-sm text-amber-800">
                  This link will open in a new tab. When you return, you can mark this resource as complete.
                </p>
              </div>
            </div>
          </div>

          {/* Preview Card */}
          <div className="border border-border rounded-lg p-6">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <LinkIcon className="h-6 w-6 text-blue-600" />
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-lg mb-2">{resource.title}</h3>
                {resource.description && (
                  <p className="text-muted-foreground mb-3">{resource.description}</p>
                )}
                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
                  <ExternalLink className="h-4 w-4" />
                  <span className="break-all">{resource.url}</span>
                </div>
                <Button onClick={handleOpenLink} className="w-full sm:w-auto">
                  <ExternalLink className="h-4 w-4 mr-2" />
                  Open Link in New Tab
                </Button>
              </div>
            </div>
          </div>

          {/* Completion Section */}
          <div className="flex items-center justify-between pt-4 border-t border-border">
            <div className="text-sm text-muted-foreground">
              {hasOpenedLink && !isCompleted && (
                <span>Link opened. Review the content, then mark as complete when finished.</span>
              )}
              {isCompleted && (
                <span className="flex items-center gap-2 text-green-600">
                  <CheckCircle2 className="h-4 w-4" />
                  Completed
                </span>
              )}
            </div>
            {hasOpenedLink && !isCompleted && (
              <Button onClick={handleMarkComplete} variant="default">
                Mark as Complete
              </Button>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

