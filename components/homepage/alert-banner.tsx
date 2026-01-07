"use client";

import { Card, CardContent } from "@/components/ui/card";
import { AlertTriangle, Clock, Calendar } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

interface AlertItem {
  id: string;
  title: string;
  type: "overdue" | "lapsing" | "due_soon";
  daysRemaining?: number;
  daysSinceAccess?: number;
  href: string;
}

interface AlertBannerProps {
  alerts: AlertItem[];
}

export function AlertBanner({ alerts }: AlertBannerProps) {
  if (alerts.length === 0) return null;

  // Group alerts by type for priority display
  const overdueAlerts = alerts.filter((a) => a.type === "overdue");
  const lapsingAlerts = alerts.filter((a) => a.type === "lapsing");
  const dueSoonAlerts = alerts.filter((a) => a.type === "due_soon");

  const displayAlerts = [...overdueAlerts, ...lapsingAlerts, ...dueSoonAlerts].slice(0, 3);

  return (
    <Card className="border-2 border-red-500/30 bg-red-50/50 mb-6">
      <CardContent className="pt-6">
        <div className="flex items-start gap-4">
          <div className="flex-shrink-0">
            <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center">
              <AlertTriangle className="h-5 w-5 text-red-600" />
            </div>
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-lg mb-2 text-red-900">
              {overdueAlerts.length > 0
                ? "Action Required"
                : lapsingAlerts.length > 0
                ? "Keep Your Learning on Track"
                : "Upcoming Deadlines"}
            </h3>
            <p className="text-sm text-red-800 mb-4">
              {overdueAlerts.length > 0
                ? `You have ${overdueAlerts.length} overdue ${overdueAlerts.length === 1 ? "item" : "items"}. Please complete these as soon as possible.`
                : lapsingAlerts.length > 0
                ? `You have ${lapsingAlerts.length} ${lapsingAlerts.length === 1 ? "learning item" : "learning items"} that haven't been accessed recently.`
                : `You have ${dueSoonAlerts.length} ${dueSoonAlerts.length === 1 ? "deadline" : "deadlines"} approaching.`}
            </p>
            <div className="space-y-2">
              {displayAlerts.map((alert) => (
                <div
                  key={alert.id}
                  className="flex items-center justify-between p-3 bg-white rounded-lg border border-red-200"
                >
                  <div className="flex items-center gap-3 flex-1">
                    {alert.type === "overdue" ? (
                      <Calendar className="h-4 w-4 text-red-600" />
                    ) : alert.type === "lapsing" ? (
                      <Clock className="h-4 w-4 text-orange-600" />
                    ) : (
                      <Clock className="h-4 w-4 text-yellow-600" />
                    )}
                    <div className="flex-1">
                      <div className="font-medium text-sm">{alert.title}</div>
                      <div className="text-xs text-muted-foreground">
                        {alert.type === "overdue" && "Overdue"}
                        {alert.type === "lapsing" &&
                          alert.daysSinceAccess &&
                          `Not accessed in ${alert.daysSinceAccess} days`}
                        {alert.type === "due_soon" &&
                          alert.daysRemaining &&
                          `Due in ${alert.daysRemaining} days`}
                      </div>
                    </div>
                  </div>
                  <Button size="sm" variant="outline" asChild>
                    <Link href={alert.href}>View</Link>
                  </Button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

