"use client";

import { useEffect, useState } from "react";
import { Resource } from "@/types";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText, Download, Maximize2, CheckCircle2 } from "lucide-react";
import { getResourceProgress, updateResourceProgress, markResourceCompleted } from "@/lib/resource-progress";

interface PdfResourceProps {
  resource: Resource;
  onMarkComplete?: () => void;
}

export function PdfResource({ resource, onMarkComplete }: PdfResourceProps) {
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const progress = getResourceProgress(resource.id);

  // Load saved progress
  useEffect(() => {
    const savedProgress = getResourceProgress(resource.id);
    if (savedProgress?.pdfPage) {
      setCurrentPage(savedProgress.pdfPage);
    }
  }, [resource.id]);

  // Track page changes
  useEffect(() => {
    if (totalPages > 0) {
      const percent = Math.round((currentPage / totalPages) * 100);
      updateResourceProgress(resource.id, {
        percent,
        status: currentPage >= totalPages ? "completed" : "in_progress",
        pdfPage: currentPage,
      });

      // Mark complete when reaching last page
      if (currentPage >= totalPages && progress?.status !== "completed") {
        markResourceCompleted(resource.id);
        if (onMarkComplete) {
          onMarkComplete();
        }
      }
    }
  }, [currentPage, totalPages, resource.id, progress?.status]);

  const handlePageChange = (newPage: number) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
    }
  };

  const isCompleted = progress?.status === "completed";

  // For prototype: show placeholder if no fileUrl
  if (!resource.fileUrl) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>PDF Resource</CardTitle>
          <CardDescription>{resource.description || "Review the PDF document below"}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="border border-border rounded-lg p-12 text-center">
            <FileText className="h-16 w-16 text-red-500 mx-auto mb-4" />
            <p className="text-muted-foreground mb-4">{resource.title}</p>
            <p className="text-xs text-muted-foreground mb-4">
              PDF viewer would be embedded here
              {resource.fileUrl && ` (${resource.fileUrl})`}
            </p>
            <Button variant="outline" disabled>
              <Download className="h-4 w-4 mr-2" />
              Download PDF
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  // Mock PDF viewer (in real implementation, use react-pdf or similar)
  return (
    <Card>
      <CardHeader>
        <CardTitle>PDF Resource</CardTitle>
        <CardDescription>{resource.description || "Review the PDF document below"}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {/* PDF Viewer Placeholder */}
          <div className="border border-border rounded-lg bg-neutral-50 aspect-[8.5/11] flex items-center justify-center">
            <div className="text-center">
              <FileText className="h-16 w-16 text-red-500 mx-auto mb-4" />
              <p className="text-muted-foreground mb-2">PDF Viewer</p>
              <p className="text-xs text-muted-foreground">
                Page {currentPage} of {totalPages || "?"}
              </p>
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage <= 1}
              >
                Previous
              </Button>
              <span className="text-sm text-muted-foreground">
                Page {currentPage} of {totalPages || "?"}
              </span>
              <Button
                variant="outline"
                size="sm"
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage >= totalPages}
              >
                Next
              </Button>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" asChild>
                <a href={resource.fileUrl} target="_blank" rel="noopener noreferrer">
                  <Download className="h-4 w-4 mr-2" />
                  Download
                </a>
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsFullscreen(!isFullscreen)}
              >
                <Maximize2 className="h-4 w-4 mr-2" />
                {isFullscreen ? "Exit Fullscreen" : "Fullscreen"}
              </Button>
            </div>
          </div>

          {/* Completion Status */}
          {isCompleted && (
            <div className="flex items-center gap-2 text-sm text-green-600">
              <CheckCircle2 className="h-4 w-4" />
              Completed
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

