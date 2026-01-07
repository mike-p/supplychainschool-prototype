"use client";

import { useEffect, useRef, useState } from "react";
import { Resource } from "@/types";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PlayCircle, Pause } from "lucide-react";
import { getResourceProgress, updateResourceProgress, markResourceCompleted } from "@/lib/resource-progress";

interface VideoResourceProps {
  resource: Resource;
  onMarkComplete?: () => void;
}

export function VideoResource({ resource, onMarkComplete }: VideoResourceProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Load saved progress
  useEffect(() => {
    const progress = getResourceProgress(resource.id);
    if (progress?.videoTimestamp && videoRef.current) {
      videoRef.current.currentTime = progress.videoTimestamp;
      setCurrentTime(progress.videoTimestamp);
    }
  }, [resource.id]);

  // Track progress (throttled)
  useEffect(() => {
    if (!videoRef.current) return;

    const video = videoRef.current;
    const handleTimeUpdate = () => {
      const time = video.currentTime;
      const dur = video.duration || 0;
      setCurrentTime(time);
      setDuration(dur);

      // Update progress (throttled to every 5 seconds)
      const percent = dur > 0 ? Math.round((time / dur) * 100) : 0;
      updateResourceProgress(resource.id, {
        percent,
        status: percent >= 90 ? "completed" : "in_progress",
      });

      // Mark complete at 90%
      if (percent >= 90 && getResourceProgress(resource.id)?.status !== "completed") {
        markResourceCompleted(resource.id);
        if (onMarkComplete) {
          onMarkComplete();
        }
      }
    };

    video.addEventListener("timeupdate", handleTimeUpdate);
    video.addEventListener("loadedmetadata", () => {
      setDuration(video.duration);
    });

    return () => {
      video.removeEventListener("timeupdate", handleTimeUpdate);
    };
  }, [resource.id]);

  const handlePlayPause = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
    } else {
      videoRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  // For prototype: use placeholder if no embedUrl
  if (!resource.embedUrl) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Video Resource</CardTitle>
          <CardDescription>{resource.description || "Watch the video below"}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="aspect-video bg-neutral-100 rounded-lg flex items-center justify-center border border-border">
            <div className="text-center">
              <PlayCircle className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground mb-2">{resource.title}</p>
              <p className="text-xs text-muted-foreground">
                Video player would be embedded here
                {resource.embedUrl && ` (${resource.embedUrl})`}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  // For real implementation, use actual video embed
  return (
    <Card>
      <CardHeader>
        <CardTitle>Video Resource</CardTitle>
        <CardDescription>{resource.description || "Watch the video below"}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="relative aspect-video bg-black rounded-lg overflow-hidden">
          <video
            ref={videoRef}
            src={resource.embedUrl}
            className="w-full h-full"
            controls
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
          />
        </div>
        <div className="mt-4 flex items-center justify-between text-sm text-muted-foreground">
          <span>
            {Math.floor(currentTime / 60)}:{String(Math.floor(currentTime % 60)).padStart(2, "0")} /{" "}
            {Math.floor(duration / 60)}:{String(Math.floor(duration % 60)).padStart(2, "0")}
          </span>
          <span>{Math.round((currentTime / duration) * 100) || 0}% watched</span>
        </div>
      </CardContent>
    </Card>
  );
}

