"use client";

import { useEffect, useRef, useState } from "react";
import { Resource } from "@/types";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle2 } from "lucide-react";
import { getResourceProgress, markResourceCompleted } from "@/lib/resource-progress";

interface TextResourceProps {
  resource: Resource;
  onMarkComplete?: () => void;
}

export function TextResource({ resource, onMarkComplete }: TextResourceProps) {
  const [hasScrolledToEnd, setHasScrolledToEnd] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);
  const progress = getResourceProgress(resource.id);

  // Check if user has scrolled to end
  useEffect(() => {
    const handleScroll = () => {
      if (!contentRef.current) return;
      const { scrollTop, scrollHeight, clientHeight } = contentRef.current;
      const scrolledToEnd = scrollTop + clientHeight >= scrollHeight - 50; // 50px threshold
      if (scrolledToEnd && !hasScrolledToEnd) {
        setHasScrolledToEnd(true);
      }
    };

    const element = contentRef.current;
    if (element) {
      element.addEventListener("scroll", handleScroll);
      return () => element.removeEventListener("scroll", handleScroll);
    }
  }, [hasScrolledToEnd]);

  const handleMarkComplete = () => {
    markResourceCompleted(resource.id);
    if (onMarkComplete) {
      onMarkComplete();
    }
  };

  const isCompleted = progress?.status === "completed";

  return (
    <Card>
      <CardHeader>
        <CardTitle>Reading Resource</CardTitle>
        <CardDescription>{resource.description || "Read the content below"}</CardDescription>
      </CardHeader>
      <CardContent>
        <div
          ref={contentRef}
          className="prose max-w-none max-h-[600px] overflow-y-auto p-6 border border-border rounded-lg"
        >
          {resource.content ? (
            <div className="whitespace-pre-wrap">{resource.content}</div>
          ) : (
            <p className="text-muted-foreground">No content available for this resource.</p>
          )}
        </div>
        <div className="mt-6 flex items-center justify-between">
          <div className="text-sm text-muted-foreground">
            {hasScrolledToEnd && !isCompleted && (
              <span className="text-green-600">You've reached the end</span>
            )}
            {isCompleted && (
              <span className="flex items-center gap-2 text-green-600">
                <CheckCircle2 className="h-4 w-4" />
                Completed
              </span>
            )}
          </div>
          {!isCompleted && (
            <Button onClick={handleMarkComplete} variant="default">
              Mark as Complete
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

