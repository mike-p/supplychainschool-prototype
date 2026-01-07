"use client";

import { useEffect, useState, useRef } from "react";
import { Resource } from "@/types";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, X, CheckCircle2, Activity } from "lucide-react";
import { getResourceProgress, updateResourceProgress, markResourceCompleted } from "@/lib/resource-progress";
import { cn } from "@/lib/utils";

interface ScormResourceProps {
  resource: Resource;
  onExit?: () => void; // Callback for exit control
  backLink?: string; // Link for "Back to pathway" button
  onMarkComplete?: () => void;
}

export function ScormResource({ resource, onExit, backLink, onMarkComplete }: ScormResourceProps) {
  const [scormProgress, setScormProgress] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const progress = getResourceProgress(resource.id);

  // Simulate SCORM events (for prototype)
  useEffect(() => {
    // In real implementation, this would listen to SCORM API events
    // For prototype, simulate progress updates
    const interval = setInterval(() => {
      if (!isCompleted && scormProgress < 100) {
        const newProgress = Math.min(scormProgress + 10, 100);
        setScormProgress(newProgress);
        updateResourceProgress(resource.id, {
          percent: newProgress,
          status: newProgress >= 100 ? "completed" : "in_progress",
        });

        if (newProgress >= 100 && !isCompleted) {
          setIsCompleted(true);
          markResourceCompleted(resource.id);
          if (onMarkComplete) {
            onMarkComplete();
          }
        }
      }
    }, 2000); // Update every 2 seconds for demo

    return () => clearInterval(interval);
  }, [scormProgress, isCompleted, resource.id]);

  // Load existing progress
  useEffect(() => {
    const savedProgress = getResourceProgress(resource.id);
    if (savedProgress) {
      setScormProgress(savedProgress.percent);
      setIsCompleted(savedProgress.status === "completed");
    }
  }, [resource.id]);

  const handleExit = () => {
    if (onExit) {
      onExit();
    } else if (backLink) {
      window.location.href = backLink;
    }
  };

  if (!resource.embedUrl) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>E-Learning Module</CardTitle>
          <CardDescription>{resource.description || "Complete the interactive module below"}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="aspect-video bg-neutral-100 rounded-lg flex items-center justify-center border border-border">
            <div className="text-center">
              <Activity className="h-16 w-16 text-green-500 mx-auto mb-4" />
              <p className="text-muted-foreground mb-2">{resource.title}</p>
              <p className="text-xs text-muted-foreground">
                SCORM module would be embedded here
                {resource.embedUrl && ` (${resource.embedUrl})`}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="relative">
      {/* Exit Control - Always visible, outside iframe */}
      <div className="absolute top-4 right-4 z-50">
        <Button
          variant="destructive"
          size="sm"
          onClick={handleExit}
          className="shadow-lg"
        >
          <X className="h-4 w-4 mr-2" />
          Exit Module
        </Button>
      </div>

      {/* Back to Pathway Button (if in pathway context) */}
      {backLink && (
        <div className="absolute top-4 left-4 z-50">
          <Button variant="outline" size="sm" asChild>
            <a href={backLink}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Pathway
            </a>
          </Button>
        </div>
      )}

      <Card>
        <CardHeader>
          <CardTitle>E-Learning Module</CardTitle>
          <CardDescription>
            {resource.description || "Complete the interactive module below"}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {/* SCORM iframe - Visually contained */}
          <div className="relative">
            <iframe
              ref={iframeRef}
              src={resource.embedUrl}
              className={cn(
                "w-full border border-border rounded-lg",
                "aspect-video min-h-[600px]",
                "bg-white"
              )}
              sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
              title={resource.title}
            />
          </div>

          {/* Progress Indicator */}
          <div className="mt-4 flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Activity className="h-4 w-4" />
              <span>Module Progress: {scormProgress}%</span>
            </div>
            {isCompleted && (
              <div className="flex items-center gap-2 text-sm text-green-600">
                <CheckCircle2 className="h-4 w-4" />
                <span>Module Completed</span>
              </div>
            )}
          </div>

          {/* Completion Message */}
          {isCompleted && (
            <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-lg">
              <p className="text-sm text-green-900">
                <strong>Congratulations!</strong> You've completed this module. You can now proceed to the next resource.
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

