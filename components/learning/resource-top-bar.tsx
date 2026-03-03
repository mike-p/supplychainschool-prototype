"use client";

import { useState, useEffect } from "react";
import { Resource, Pathway, LearningPlan } from "@/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { ArrowRight, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { getResourceProgress } from "@/lib/resource-progress";
import { cn } from "@/lib/utils";

interface ResourceTopBarProps {
  resource: Resource;
  pathway?: Pathway;
  learningPlan?: LearningPlan;
  context: "pathway" | "plan" | "standalone";
  onStart?: () => void;
  onResume?: () => void;
  onContinue?: () => void;
  showNextButton?: boolean;
  onNext?: () => void;
  nextResourceLocked?: boolean;
}

export function ResourceTopBar({
  resource,
  pathway,
  learningPlan,
  context,
  onStart,
  onResume,
  onContinue,
  showNextButton = false,
  onNext,
  nextResourceLocked = false,
}: ResourceTopBarProps) {
  // Client-side only: load progress to avoid hydration mismatch
  const [mounted, setMounted] = useState(false);
  const [progress, setProgress] = useState<ReturnType<typeof getResourceProgress> | null>(null);
  const [isCompleted, setIsCompleted] = useState(false);
  const [isInProgress, setIsInProgress] = useState(false);
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    setMounted(true);
    const prog = getResourceProgress(resource.id);
    setProgress(prog);
    setIsCompleted(prog?.status === "completed" || false);
    setIsInProgress(prog?.status === "in_progress" || false);
    setPercent(prog?.percent || 0);
  }, [resource.id]);

  // Determine primary CTA - only show Start if not started, no Resume button needed
  // Show Start button by default (server and initial client render), then update after mount
  const getPrimaryCTA = () => {
    // Before mount, show Start button (matches server render)
    // After mount, only show if not completed and not in progress
    if (!mounted) {
      return onStart ? { label: "Start", action: onStart } : null;
    }
    if (!isCompleted && !isInProgress && onStart) {
      return { label: "Start", action: onStart };
    }
    // Don't show Resume - user can just continue from where they left off
    return null;
  };

  const primaryCTA = getPrimaryCTA();

  // Determine back link
  const getBackLink = () => {
    if (context === "pathway" && pathway) {
      return `/learning-pathways/${pathway.slug}`;
    }
    if (context === "plan" && learningPlan) {
      return `/plan/${learningPlan.id}`;
    }
    return "/";
  };

  const backLink = getBackLink();
  const backLabel = context === "pathway" ? "Back to pathway" : context === "plan" ? "Back to plan" : null;
  const hasLeftNav = context !== "standalone";

  return (
    <div className="sticky top-0 z-50 bg-white border-b border-border">
      <div className="w-full py-4 relative">
        {/* Back button - left aligned over nav */}
        {hasLeftNav && backLabel && (
          <div className="absolute left-6 top-1/2 -translate-y-1/2">
            <Button variant="ghost" size="sm" asChild>
              <Link href={backLink}>
                <ArrowLeft className="h-4 w-4 mr-2" />
                {backLabel}
              </Link>
            </Button>
          </div>
        )}

        {/* Title and content - starts after left nav (w-60 = 240px) if nav exists, otherwise from left */}
        <div className={cn(hasLeftNav ? "pl-[240px]" : "pl-6", "pr-6")}>
          <div className="flex items-center justify-between gap-4">
            {/* Title section */}
            <div className="flex items-center gap-3 flex-1 min-w-0">
              <h1 className="text-lg font-semibold truncate">{resource.title}</h1>
              <div className="flex items-center gap-2 flex-shrink-0">
                <Badge variant="secondary">{resource.resourceType}</Badge>
                {mounted && isCompleted && <Badge variant="success">Completed</Badge>}
                {mounted && isInProgress && <Badge variant="default">In Progress</Badge>}
              </div>
            </div>

            {/* Center: Progress indicator */}
            {mounted && (isInProgress || isCompleted) && (
              <div className="hidden md:flex items-center gap-3 min-w-[200px]">
                <Progress value={percent} className="h-2 w-32" />
                <span className="text-sm text-muted-foreground whitespace-nowrap">{percent}%</span>
              </div>
            )}

            {/* Right: Action buttons */}
            <div className="flex items-center gap-2">
              {primaryCTA && (
                <Button size="sm" onClick={primaryCTA.action}>
                  {primaryCTA.label}
                </Button>
              )}
              {showNextButton && onNext && (
                <Button
                  size="sm"
                  onClick={onNext}
                  disabled={nextResourceLocked}
                  className={cn(nextResourceLocked && "opacity-50 cursor-not-allowed")}
                >
                  Next Resource
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

