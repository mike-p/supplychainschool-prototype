"use client";

import { useState } from "react";
import { Resource } from "@/types";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, Download, FileText, Link as LinkIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface ResourceTabsProps {
  resource: Resource;
}

type TabType = "overview" | "notes" | "downloads" | "qa";

export function ResourceTabs({ resource }: ResourceTabsProps) {
  const [activeTab, setActiveTab] = useState<TabType>("overview");

  const tabs: { id: TabType; label: string }[] = [
    { id: "overview", label: "Overview" },
    { id: "notes", label: "Notes" },
    { id: "downloads", label: "Downloads" },
    { id: "qa", label: "Q&A" },
  ];

  return (
    <div className="mt-8">
      {/* Tab Navigation */}
      <div className="flex gap-2 border-b border-border mb-6">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={cn(
              "px-4 py-2 text-sm font-medium transition-colors border-b-2 -mb-px",
              activeTab === tab.id
                ? "text-primary border-primary"
                : "text-muted-foreground border-transparent hover:text-primary"
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div>
        {activeTab === "overview" && (
          <Card>
            <CardHeader>
              <CardTitle>Overview</CardTitle>
              <CardDescription>Resource information and details</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {resource.description && (
                <div>
                  <h3 className="font-semibold mb-2">Description</h3>
                  <p className="text-muted-foreground">{resource.description}</p>
                </div>
              )}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
                    <Clock className="h-4 w-4" />
                    Duration
                  </div>
                  <p className="font-medium">
                    {Math.floor(resource.duration / 60)}h {resource.duration % 60}m
                  </p>
                </div>
                <div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
                    Type
                  </div>
                  <Badge variant="secondary">{resource.resourceType}</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {activeTab === "notes" && (
          <Card>
            <CardHeader>
              <CardTitle>Notes</CardTitle>
              <CardDescription>Your personal notes for this resource</CardDescription>
            </CardHeader>
            <CardContent>
              <textarea
                className="w-full min-h-[200px] p-4 border border-border rounded-lg resize-none"
                placeholder="Add your notes here... (Notes will be saved automatically)"
              />
              <p className="text-xs text-muted-foreground mt-2">
                Note: Notes functionality will be fully implemented in a future update.
              </p>
            </CardContent>
          </Card>
        )}

        {activeTab === "downloads" && (
          <Card>
            <CardHeader>
              <CardTitle>Downloads</CardTitle>
              <CardDescription>Downloadable materials and links</CardDescription>
            </CardHeader>
            <CardContent>
              {resource.resourceType === "pdf" && resource.fileUrl ? (
                <div className="flex items-center gap-3 p-4 border border-border rounded-lg">
                  <FileText className="h-8 w-8 text-red-500" />
                  <div className="flex-1">
                    <p className="font-medium">{resource.title}</p>
                    <p className="text-sm text-muted-foreground">PDF Document</p>
                  </div>
                  <a
                    href={resource.fileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm text-primary hover:underline"
                  >
                    <Download className="h-4 w-4" />
                    Download
                  </a>
                </div>
              ) : resource.resourceType === "weblink" && resource.url ? (
                <div className="flex items-center gap-3 p-4 border border-border rounded-lg">
                  <LinkIcon className="h-8 w-8 text-blue-600" />
                  <div className="flex-1">
                    <p className="font-medium">{resource.title}</p>
                    <p className="text-sm text-muted-foreground break-all">{resource.url}</p>
                  </div>
                  <a
                    href={resource.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm text-primary hover:underline"
                  >
                    <LinkIcon className="h-4 w-4" />
                    Open Link
                  </a>
                </div>
              ) : (
                <p className="text-muted-foreground">No downloads available for this resource.</p>
              )}
            </CardContent>
          </Card>
        )}

        {activeTab === "qa" && (
          <Card>
            <CardHeader>
              <CardTitle>Questions & Answers</CardTitle>
              <CardDescription>Ask questions or view discussions about this resource</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Q&A functionality will be available in a future update.
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}

