"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, Home } from "lucide-react";
import { getPathwayBySlug, mockLearningPlans, getResourceById } from "@/lib/mock-data";

interface BreadcrumbItem {
  label: string;
  href: string;
}

// Route configuration for breadcrumbs
interface RouteConfig {
  pattern: RegExp;
  getBreadcrumbs: (pathname: string, segments: string[]) => BreadcrumbItem[];
  hideBreadcrumbs?: boolean;
}

// Helper to get pathway name from slug
const getPathwayName = (slug: string): string | null => {
  const pathway = getPathwayBySlug(slug);
  return pathway?.title || null;
};

// Helper to get plan info from id
const getPlanInfo = (id: string): { title: string; type: "assessment-driven" } | null => {
  const plan = mockLearningPlans.find((p) => p.id === id);
  if (!plan) return null;
  return { title: plan.title, type: plan.type };
};

// Route configurations
const routeConfigs: RouteConfig[] = [
  // Pages that don't show breadcrumbs (main navigation pages)
  {
    pattern: /^\/(|action-required|organisation)$/,
    getBreadcrumbs: () => [],
    hideBreadcrumbs: true,
  },
  // Top-level navigation pages - show breadcrumbs with just home
  {
    pattern: /^\/(learning-plans|learning-pathways|courses|assessment|learning-info|events|carbon)$/,
    getBreadcrumbs: (pathname) => {
      const labels: Record<string, string> = {
        "/learning-plans": "Learning Plans",
        "/learning-pathways": "Learning Pathways",
        "/courses": "Courses",
        "/assessment": "Assessment",
        "/learning-info": "My Learning Info",
        "/events": "Events",
        "/carbon": "Carbon",
      };
      return [{ label: labels[pathname] || pathname, href: pathname }];
    },
  },
  // Organisation routes
  {
    pattern: /^\/organisation/,
    getBreadcrumbs: (pathname) => {
      const breadcrumbs: BreadcrumbItem[] = [{ label: "Organisation", href: "/organisation" }];
      
      if (pathname === "/organisation/assessments") {
        breadcrumbs.push({ label: "Company Assessments", href: "/organisation/assessments" });
      } else if (pathname.startsWith("/organisation/assessments/")) {
        breadcrumbs.push({ label: "Company Assessments", href: "/organisation/assessments" });
        breadcrumbs.push({ label: "Assessment Results", href: pathname });
      } else if (pathname === "/organisation/level") {
        breadcrumbs.push({ label: "Company Level", href: "/organisation/level" });
      } else if (pathname === "/organisation/app") {
        breadcrumbs.push({ label: "App", href: "/organisation/app" });
      }
      
      return breadcrumbs;
    },
  },
  // Learning plan resource routes (must come before plan detail route)
  {
    pattern: /^\/plan\/([^/]+)\/resource\/([^/]+)$/,
    getBreadcrumbs: (pathname, segments) => {
      const planId = segments[1];
      const resourceId = segments[3];
      const planInfo = getPlanInfo(planId);
      if (!planInfo) return [];
      
      const resource = getResourceById(resourceId);
      const resourceName = resource?.title || "Resource";
      
      return [
        { label: "Learning Plans", href: "/learning-plans" },
        { label: planInfo.title, href: `/plan/${planId}` },
        { label: resourceName, href: pathname },
      ];
    },
  },
  // Learning plan routes
  {
    pattern: /^\/plan\/([^/]+)$/,
    getBreadcrumbs: (pathname, segments) => {
      const planId = segments[segments.length - 1];
      const planInfo = getPlanInfo(planId);
      if (!planInfo) return [];
      
      return [
        { label: "Learning Plans", href: "/learning-plans" },
        { label: planInfo.title, href: pathname },
      ];
    },
  },
  // Learning pathway routes
  {
    pattern: /^\/learning-pathways\/([^/]+)\/learn/,
    getBreadcrumbs: (pathname, segments) => {
      const pathwaySlug = segments[1];
      const pathwayName = getPathwayName(pathwaySlug);
      
      // Get resource name from URL if available
      const urlParams = new URLSearchParams(pathname.split("?")[1] || "");
      const resourceParam = urlParams.get("resource");
      let resourceLabel = "Learning";
      
      if (resourceParam && pathwayName) {
        const pathway = getPathwayBySlug(pathwaySlug);
        if (pathway) {
          const resourceIndex = parseInt(resourceParam) - 1;
          if (resourceIndex >= 0 && resourceIndex < pathway.resources.length) {
            resourceLabel = pathway.resources[resourceIndex].title;
          }
        }
      }
      
      return [
        { label: "Learning Pathways", href: "/learning-pathways" },
        ...(pathwayName ? [{ label: pathwayName, href: `/learning-pathways/${pathwaySlug}` }] : []),
        { label: resourceLabel, href: pathname },
      ];
    },
  },
  {
    pattern: /^\/learning-pathways\/([^/]+)$/,
    getBreadcrumbs: (pathname, segments) => {
      const pathwaySlug = segments[1];
      const pathwayName = getPathwayName(pathwaySlug);
      
      return [
        { label: "Learning Pathways", href: "/learning-pathways" },
        { label: pathwayName || "Pathway", href: pathname },
      ];
    },
  },
  // Course routes
  {
    pattern: /^\/courses\/([^/]+)$/,
    getBreadcrumbs: (pathname) => {
      return [
        { label: "Courses", href: "/courses" },
        { label: "Course Details", href: pathname },
      ];
    },
  },
  // Assessment routes
  {
    pattern: /^\/assessment\/(questions|results)$/,
    getBreadcrumbs: (pathname, segments) => {
      const page = segments[1];
      const label = page === "questions" ? "Questions" : "Results";
      return [
        { label: "Assessment", href: "/assessment" },
        { label, href: pathname },
      ];
    },
  },
  // Learning info routes
  {
    pattern: /^\/learning-info/,
    getBreadcrumbs: (pathname) => {
      return [
        { label: "My Learning Info", href: "/learning-info" },
      ];
    },
  },
];

export function Breadcrumbs() {
  const pathname = usePathname();
  const pathSegments = pathname.split("/").filter(Boolean);
  
  // Find matching route config
  let breadcrumbs: BreadcrumbItem[] = [];
  let shouldHide = false;
  
  for (const config of routeConfigs) {
    if (config.pattern.test(pathname)) {
      if (config.hideBreadcrumbs) {
        shouldHide = true;
        break;
      }
      breadcrumbs = config.getBreadcrumbs(pathname, pathSegments);
      break;
    }
  }
  
  // If no config matched and breadcrumbs aren't hidden, return null (safety check)
  if (shouldHide || breadcrumbs.length === 0) {
    return null;
  }

  return (
    <nav className="flex items-center space-x-2 text-sm text-muted-foreground py-[5px]">
      {/* Always show home icon linking to dashboard */}
      <Link
        href="/"
        className="flex items-center hover:text-primary transition-colors"
      >
        <Home className="h-4 w-4" />
      </Link>
      {breadcrumbs.map((crumb, index) => {
        const isLast = index === breadcrumbs.length - 1;
        return (
          <div key={`${crumb.href}-${index}`} className="flex items-center">
            <ChevronRight className="h-4 w-4 mx-2" />
            {isLast ? (
              <span className="text-foreground font-medium">{crumb.label}</span>
            ) : (
              <Link
                href={crumb.href}
                className="hover:text-primary transition-colors"
              >
                {crumb.label}
              </Link>
            )}
          </div>
        );
      })}
    </nav>
  );
}
