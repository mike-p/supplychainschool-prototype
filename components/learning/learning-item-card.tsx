"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import Link from "next/link";
import { ArrowRight, Calendar, Clock, LucideIcon } from "lucide-react";
import { Pathway, LearningPlan } from "@/types";

interface LearningItemCardProps {
  type: "pathway" | "plan";
  status: "in_progress" | "enrolled";
  item: Pathway | LearningPlan;
  // Pathway-specific props
  assignment?: {
    startedAt?: Date;
    assignedAt?: Date;
  };
  // Plan-specific props
  lastAccessedAt?: Date;
  createdAt?: Date;
  // Progress data
  progress?: {
    completed: number;
    total: number;
    percentage: number;
  };
  // Meta data
  totalDuration: number; // in minutes
  resourceCount: number;
  // Actions
  continueLink: string;
  viewDetailsLink: string;
  continueLabel: string;
  startLabel: string;
  // Visual customization
  icon: LucideIcon;
  colorScheme: "primary" | "accent";
  // Additional badges (for pathways: level, category)
  additionalBadges?: React.ReactNode;
  // Info message for enrolled items
  infoMessage?: string;
}

export function LearningItemCard({
  type,
  status,
  item,
  assignment,
  lastAccessedAt,
  createdAt,
  progress,
  totalDuration,
  resourceCount,
  continueLink,
  viewDetailsLink,
  continueLabel,
  startLabel,
  icon: Icon,
  colorScheme,
  additionalBadges,
  infoMessage,
}: LearningItemCardProps) {
  const isPrimary = colorScheme === "primary";
  const borderColor = status === "in_progress" 
    ? (isPrimary ? "border-primary/20" : "border-accent/20")
    : "border-border";
  const iconBg = status === "in_progress"
    ? (isPrimary ? "bg-primary/10" : "bg-accent/10")
    : "bg-neutral-100";
  const iconColor = status === "in_progress"
    ? (isPrimary ? "text-primary" : "text-accent")
    : "text-muted-foreground";
  const sequentialBadgeColor = isPrimary 
    ? "border-primary/50 text-primary bg-primary/5"
    : "border-accent/50 text-accent bg-accent/5";

  const sequentialLabel = type === "pathway" ? "Sequential" : "Non-Sequential";

  return (
    <Card className={`hover:shadow-lg transition-shadow border-2 ${borderColor}`}>
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-3">
              <div className={`w-12 h-12 rounded-lg ${iconBg} flex items-center justify-center`}>
                <Icon className={`h-6 w-6 ${iconColor}`} />
              </div>
              <div>
                <CardTitle className="text-2xl font-heading mb-1">
                  {item.title}
                </CardTitle>
                <div className="flex items-center gap-2">
                  {status === "in_progress" ? (
                    <Badge variant="success">In Progress</Badge>
                  ) : (
                    <Badge variant="outline" className="border-blue-500 text-blue-700 bg-blue-50">
                      Enrolled
                    </Badge>
                  )}
                  <Badge variant="outline" className={sequentialBadgeColor}>
                    {sequentialLabel}
                  </Badge>
                  {additionalBadges}
                </div>
              </div>
            </div>
            <CardDescription className="text-base mt-2">
              {item.description}
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {/* Progress (only for in-progress items) */}
          {status === "in_progress" && progress && (
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">Overall Progress</span>
                <span className="text-sm text-muted-foreground">
                  {progress.completed} of {progress.total} resources
                </span>
              </div>
              <Progress value={progress.percentage} showLabel />
            </div>
          )}

          {/* Meta Info */}
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center">
              <Clock className="h-4 w-4 mr-2" />
              {Math.floor(totalDuration / 60)} hours
            </div>
            <div>{resourceCount} resources</div>
            {status === "in_progress" && (
              <>
                {type === "pathway" && assignment?.startedAt && (
                  <div className="flex items-center">
                    <Calendar className="h-4 w-4 mr-2" />
                    Started{" "}
                    {assignment.startedAt.toLocaleDateString("en-GB", {
                      day: "2-digit",
                      month: "2-digit",
                      year: "numeric",
                    })}
                  </div>
                )}
                {type === "plan" && lastAccessedAt && (
                  <div className="flex items-center">
                    <Calendar className="h-4 w-4 mr-2" />
                    Started{" "}
                    {lastAccessedAt.toLocaleDateString("en-GB", {
                      day: "2-digit",
                      month: "2-digit",
                      year: "numeric",
                    })}
                  </div>
                )}
              </>
            )}
            {status === "enrolled" && (
              <>
                {type === "pathway" && assignment?.assignedAt && (
                  <div className="flex items-center">
                    <Calendar className="h-4 w-4 mr-2" />
                    Assigned{" "}
                    {assignment.assignedAt.toLocaleDateString("en-GB", {
                      day: "2-digit",
                      month: "2-digit",
                      year: "numeric",
                    })}
                  </div>
                )}
                {type === "plan" && createdAt && (
                  <div className="flex items-center">
                    <Calendar className="h-4 w-4 mr-2" />
                    Created{" "}
                    {createdAt.toLocaleDateString("en-GB", {
                      day: "2-digit",
                      month: "2-digit",
                      year: "numeric",
                    })}
                  </div>
                )}
              </>
            )}
          </div>

          {/* Info Message (for enrolled items) */}
          {status === "enrolled" && infoMessage && (
            <div className="p-4 rounded-lg bg-blue-50 border border-blue-200">
              <p className="text-sm text-blue-900">{infoMessage}</p>
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-3 pt-2">
            <Button asChild>
              <Link href={status === "in_progress" ? continueLink : continueLink}>
                <span className="flex items-center">
                  {status === "in_progress" ? continueLabel : startLabel}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </span>
              </Link>
            </Button>
            <Button size="sm" variant="secondary" asChild>
              <Link href={viewDetailsLink}>View Details</Link>
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

