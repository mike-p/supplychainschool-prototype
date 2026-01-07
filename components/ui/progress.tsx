import * as React from "react";
import { cn } from "@/lib/utils";

interface ProgressProps extends React.HTMLAttributes<HTMLDivElement> {
  value: number;
  max?: number;
  showLabel?: boolean;
  variant?: "default" | "ring";
}

const Progress = React.forwardRef<HTMLDivElement, ProgressProps>(
  ({ className, value, max = 100, showLabel = false, variant = "default", ...props }, ref) => {
    const percentage = Math.min(Math.max((value / max) * 100, 0), 100);

    if (variant === "ring") {
      const circumference = 2 * Math.PI * 40; // radius = 40
      const offset = circumference - (percentage / 100) * circumference;

      return (
        <div className={cn("relative inline-flex items-center justify-center", className)} ref={ref} {...props}>
          <svg className="transform -rotate-90 w-24 h-24">
            <circle
              cx="50"
              cy="50"
              r="40"
              stroke="currentColor"
              strokeWidth="8"
              fill="none"
              className="text-neutral-200"
            />
            <circle
              cx="50"
              cy="50"
              r="40"
              stroke="currentColor"
              strokeWidth="8"
              fill="none"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              className="text-blue-500 transition-all duration-300"
              strokeLinecap="round"
            />
          </svg>
          {showLabel && (
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-sm font-medium text-foreground">{Math.round(percentage)}%</span>
            </div>
          )}
        </div>
      );
    }

    return (
      <div className={cn("w-full", className)} ref={ref} {...props}>
        <div className="relative h-2 w-full overflow-hidden rounded-full bg-neutral-200">
          <div
            className="h-full bg-blue-500 transition-all duration-300"
            style={{ width: `${percentage}%` }}
          />
        </div>
        {showLabel && (
          <div className="mt-1 text-xs text-muted-foreground">
            {Math.round(percentage)}% complete
          </div>
        )}
      </div>
    );
  }
);
Progress.displayName = "Progress";

export { Progress };

