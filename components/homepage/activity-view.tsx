"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ActivityItem } from "@/lib/mock-data";
import { CheckCircle2, PlayCircle, Award, GraduationCap, Clock } from "lucide-react";
import Link from "next/link";

// Simple date formatting helper
function formatTimeAgo(date: Date): string {
  const now = new Date();
  const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);
  
  if (diffInSeconds < 60) return "just now";
  if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)} minutes ago`;
  if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)} hours ago`;
  if (diffInSeconds < 604800) return `${Math.floor(diffInSeconds / 86400)} days ago`;
  return `${Math.floor(diffInSeconds / 604800)} weeks ago`;
}

interface ActivityViewProps {
  activities: ActivityItem[];
}

const activityIcons = {
  course_completed: CheckCircle2,
  pathway_started: PlayCircle,
  badge_earned: Award,
  certificate_earned: GraduationCap,
};

const activityColors = {
  course_completed: "text-blue-500",
  pathway_started: "text-primary",
  badge_earned: "text-yellow-500",
  certificate_earned: "text-green-500",
};

export function ActivityView({ activities }: ActivityViewProps) {
  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-2xl font-heading font-semibold mb-2">My Activity</h2>
        <p className="text-muted-foreground">
          Your learning progress and achievements
        </p>
      </div>

      <div className="space-y-3">
        {activities.map((activity) => {
          const Icon = activityIcons[activity.type];
          const iconColor = activityColors[activity.type];
          const timeAgo = formatTimeAgo(activity.date);

          return (
            <Card key={activity.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-4">
                <div className="flex items-start gap-4">
                  <div className={`w-10 h-10 rounded-lg bg-neutral-100 flex items-center justify-center flex-shrink-0 ${iconColor}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <h3 className="font-semibold text-sm">{activity.title}</h3>
                      <Badge variant="secondary" className="text-xs whitespace-nowrap">
                        {activity.type.replace("_", " ")}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">
                      {activity.description}
                    </p>
                    <div className="flex items-center text-xs text-muted-foreground">
                      <Clock className="h-3 w-3 mr-1" />
                      {timeAgo}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {activities.length === 0 && (
        <Card>
          <CardContent className="py-12 text-center">
            <p className="text-muted-foreground">No recent activity</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
