"use client";

import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Clock, Route } from "lucide-react";
import { Pathway } from "@/types";

interface OrgPathwaysViewProps {
  pathways: Pathway[];
}

export function OrgPathwaysView({ pathways }: OrgPathwaysViewProps) {
  if (pathways.length === 0) {
    return (
      <Card>
        <CardContent className="py-12 text-center">
          <p className="text-muted-foreground">
            No pathways are currently available from your organisation.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-2xl font-heading font-semibold mb-2">Available Pathways</h3>
        <p className="text-muted-foreground">
          These pathways are available from your organisation. Your organisation will assign specific pathways to you when needed.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {pathways.map((pathway) => {
          return (
            <Card key={pathway.id} className="hover:shadow-md transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <Route className="h-5 w-5 text-primary" />
                    <CardTitle className="text-lg font-heading">{pathway.title}</CardTitle>
                  </div>
                  <Badge
                    variant={
                      pathway.level === "foundation"
                        ? "level-foundation"
                        : pathway.level === "intermediate"
                        ? "level-intermediate"
                        : "level-advanced"
                    }
                  >
                    {pathway.level}
                  </Badge>
                </div>
                <CardDescription className="line-clamp-2">
                  {pathway.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center">
                      <Clock className="h-4 w-4 mr-2" />
                      {Math.floor(pathway.estimatedDuration / 60)} hours
                    </div>
                    <span>{pathway.resources.length} resources</span>
                  </div>
                  <Button size="sm" variant="secondary" asChild>
                    <Link href={`/learning-pathways/${pathway.slug}`}>
                      View Details
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

