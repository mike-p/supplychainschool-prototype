"use client";

/**
 * Standard Page Layout Component
 * 
 * Provides consistent page structure across all pages:
 * - Background gradient
 * - Optional breadcrumb strip
 * - Container with consistent padding
 * - Max-width constraint
 * 
 * Usage:
 * <PageLayout showBreadcrumbs>
 *   <PageHeader title="Page Title" subtitle="Subtitle" />
 *   Content here
 * </PageLayout>
 */

import { ReactNode } from "react";
import { Breadcrumbs } from "./breadcrumbs";

interface PageLayoutProps {
  children: ReactNode;
  showBreadcrumbs?: boolean;
  maxWidth?: "7xl" | "4xl" | "2xl";
}

export function PageLayout({ 
  children, 
  showBreadcrumbs = true,
  maxWidth = "7xl"
}: PageLayoutProps) {
  const maxWidthClass = {
    "7xl": "max-w-7xl",
    "4xl": "max-w-4xl",
    "2xl": "max-w-2xl",
  }[maxWidth];

  return (
    <div className="min-h-screen bg-gradient-to-b from-neutral-50 to-white">
      {showBreadcrumbs && (
        <div className="border-b border-border bg-white">
          <div className="container px-6 py-2 max-w-7xl leading-[5px]">
            <Breadcrumbs />
          </div>
        </div>
      )}
      
      <div className="container py-12 px-4">
        <div className={`${maxWidthClass} mx-auto`}>
          {children}
        </div>
      </div>
    </div>
  );
}

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  size?: "5xl" | "4xl";
}

export function PageHeader({ 
  title, 
  subtitle,
  size = "5xl"
}: PageHeaderProps) {
  const sizeClass = size === "5xl" ? "text-5xl" : "text-4xl";
  
  return (
    <div className="mb-8">
      <h1 className={`${sizeClass} font-heading font-bold mb-4`}>{title}</h1>
      {subtitle && (
        <p className="text-xl text-muted-foreground">{subtitle}</p>
      )}
    </div>
  );
}

