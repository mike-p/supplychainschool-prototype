"use client";

import { usePathname, useRouter } from "next/navigation";
import { User, Building2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { getCompanyByUserId } from "@/lib/mock-data";
import { getViewContext } from "@/lib/view-context";
import { getCurrentUserId } from "@/lib/user";

interface ContextSwitcherProps {
  viewContext?: "personal" | "organisation";
  tabStyle?: boolean;
}

export function ContextSwitcher({ viewContext: propViewContext, tabStyle = false }: ContextSwitcherProps = {}) {
  const pathname = usePathname();
  const router = useRouter();
  const viewContext = propViewContext || getViewContext(pathname);
  
  const currentUserId = getCurrentUserId();
  const company = getCompanyByUserId(currentUserId);

  // Determine the base paths for each context
  const personalBasePath = "/";
  const organisationBasePath = "/organisation";

  // Get the current path with context switching
  const getContextPath = (context: "personal" | "organisation"): string => {
    if (context === "personal") {
      // If we're on an organisation page, redirect to personal homepage
      if (pathname.startsWith("/organisation")) {
        return personalBasePath;
      }
      // Already on personal, stay on same page
      return pathname;
    } else {
      // Switching to organisation
      if (pathname.startsWith("/organisation")) {
        // Already on organisation, stay on same page
        return pathname;
      }
      // On personal page, switch to organisation homepage
      return organisationBasePath;
    }
  };

  const handleContextSwitch = (context: "personal" | "organisation") => {
    const targetPath = getContextPath(context);
    router.push(targetPath);
  };

  if (!company) {
    // User doesn't belong to a company, only show Personal
    if (tabStyle) {
      return (
        <button
          className="flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-t-lg bg-white text-foreground border-x border-t border-border shadow-[0_-2px_4px_rgba(0,0,0,0.05)]"
        >
          <User className="h-4 w-4" />
          <span>Personal</span>
        </button>
      );
    }
    return (
      <div className="flex items-center gap-2 px-4 py-2 rounded-md bg-white border border-border/50 shadow-sm">
        <User className="h-4 w-4 text-muted-foreground" />
        <span className="text-sm font-medium text-muted-foreground">Personal</span>
      </div>
    );
  }

  if (tabStyle) {
    return (
      <>
        <button
          onClick={() => handleContextSwitch("personal")}
          className={cn(
            "flex items-center gap-2 px-4 py-2.5 text-sm font-medium relative transition-all z-20 rounded-t-lg border-b border-transparent",
            viewContext === "personal"
              ? "bg-white text-foreground border-x border-t border-border border-b-white mb-[-1px] shadow-[0_-2px_4px_rgba(0,0,0,0.05)]"
              : "bg-transparent text-muted-foreground hover:text-foreground hover:bg-neutral-100/70"
          )}
        >
          <User className="h-4 w-4" />
          <span>Personal</span>
        </button>
        
        <button
          onClick={() => handleContextSwitch("organisation")}
          className={cn(
            "flex items-center gap-2 px-4 py-2.5 text-sm font-medium relative transition-all z-20 rounded-t-lg border-b border-transparent",
            viewContext === "organisation"
              ? "bg-white text-foreground border-x border-t border-border border-b-white mb-[-1px] shadow-[0_-2px_4px_rgba(0,0,0,0.05)]"
              : "bg-transparent text-muted-foreground hover:text-foreground hover:bg-neutral-100/70"
          )}
        >
          <Building2 className="h-4 w-4" />
          <span>{company.name}</span>
        </button>
      </>
    );
  }

  return (
    <div className="flex items-center gap-6">
      <button
        onClick={() => handleContextSwitch("personal")}
        className={cn(
          "flex items-center gap-2 px-3 py-1.5 text-sm font-medium transition-colors relative",
          viewContext === "personal"
            ? "text-foreground after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-foreground"
            : "text-muted-foreground hover:text-foreground"
        )}
      >
        <User className="h-4 w-4" />
        <span>Personal</span>
      </button>
      
      <button
        onClick={() => handleContextSwitch("organisation")}
        className={cn(
          "flex items-center gap-2 px-3 py-1.5 text-sm font-medium transition-colors relative",
          viewContext === "organisation"
            ? "text-foreground after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-foreground"
            : "text-muted-foreground hover:text-foreground"
        )}
      >
        <Building2 className="h-4 w-4" />
        <span>{company.name}</span>
      </button>
    </div>
  );
}

