"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Building } from "lucide-react";

interface UserInfoPanelProps {
  organization?: string;
  badgesCount?: number;
  certificatesCount?: number;
}

export function UserInfoPanel({ organization, badgesCount, certificatesCount }: UserInfoPanelProps) {
  return (
    <Card className="sticky top-24">
      <CardHeader>
        <CardTitle className="text-lg font-heading">Your Profile</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {organization && (
          <div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
              <Building className="h-4 w-4" />
              <span>Organisation</span>
            </div>
            <p className="font-medium">{organization}</p>
          </div>
        )}

        {/* Quick Stats Summary */}
        {(badgesCount !== undefined || certificatesCount !== undefined) && (
          <div className="pt-4 border-t border-border space-y-2">
            {badgesCount !== undefined && (
              <div className="text-sm">
                <span className="text-muted-foreground">Badges: </span>
                <span className="font-medium">{badgesCount}</span>
              </div>
            )}
            {certificatesCount !== undefined && (
              <div className="text-sm">
                <span className="text-muted-foreground">Certificates: </span>
                <span className="font-medium">{certificatesCount}</span>
              </div>
            )}
            <p className="text-xs text-muted-foreground mt-2">
              View details in the Achievements tab below
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

