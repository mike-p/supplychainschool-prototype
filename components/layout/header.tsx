"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { mockPathways, mockPathwayAssignments, mockLearningPlans, getUserOrganisation, mockUsers } from "@/lib/mock-data";
import { getViewContext } from "@/lib/view-context";
import { getCurrentUserId } from "@/lib/user";
import { getActiveNavItem } from "@/lib/navigation";
import { checkPathwayAction, checkPlanAction, countActionItems } from "@/lib/action-required";
import { ContextSwitcher } from "./context-switcher";
import { UserMenu } from "./user-menu";

export function getActionRequiredCount(): number {
  const currentUserId = getCurrentUserId();
  const pathwayAssignments = mockPathwayAssignments.filter((a) => a.userId === currentUserId);
  // Company assessments produce scores, not learning plans
  // Organisation-Led learning only includes pathways
  const organisationPlans: typeof mockLearningPlans = [];

  const pathwayItems = pathwayAssignments
    .map((assignment) => {
      const pathway = mockPathways.find((p) => p.id === assignment.pathwayId);
      return pathway ? checkPathwayAction(assignment, pathway) : null;
    })
    .filter((item): item is NonNullable<typeof item> => item !== null);

  const planItems = organisationPlans
    .map((plan) => checkPlanAction(plan))
    .filter((item): item is NonNullable<typeof item> => item !== null);

  return countActionItems(pathwayItems, planItems);
}

export function Header() {
  const pathname = usePathname();
  const viewContext = getViewContext(pathname);
  const activeNav = getActiveNavItem(pathname, viewContext);

  const currentUserId = getCurrentUserId();
  const organisationName = getUserOrganisation(currentUserId);
  const currentUser = Object.values(mockUsers).find((u) => u.id === currentUserId);
  const userName = currentUser?.name || "User";

  // Simplified navigation - 4 key items
  const personalNavItems = [
    { href: "/", label: "Dashboard", key: "required" as const },
    { href: "/learning-plans", label: "Learning Plans", key: "personal" as const },
    { href: "/learning-pathways", label: "Learning Pathways", key: "pathways" as const },
    { href: "/learning-info", label: "My Learning Info", key: "info" as const },
  ];

  const organisationNavItems = [
    { href: "/organisation", label: "Dashboard", key: "org-overview" as const },
    { href: "/organisation/assessments", label: "Assessments", key: "org-assessments" as const },
    { href: "/organisation/level", label: "Company Level", key: "org-level" as const },
    { href: "/organisation/app", label: "App", key: "org-app" as const },
  ];

  const mainNavItems = viewContext === "organisation" ? organisationNavItems : personalNavItems;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/50 bg-white shadow-sm">
      {/* Primary Nav Row: logo + context switcher + user menu */}
      <div
        className={cn(
          "flex h-12 items-end px-6 pb-0 transition-colors",
          "bg-white"
        )}
      >
        {/* Left: Logo sits on the primary nav line */}
        <Link href="/" className="flex items-center flex-shrink-0 w-[200px]">
          <Image
            src="/logo.svg"
            alt="Supply Chain Sustainability School"
            width={200}
            height={40}
            className="h-9 w-auto"
            priority
          />
        </Link>

        {/* Center: Context Switcher as tab-style primary nav */}
        <div className="flex-1 flex items-end justify-center gap-0 pb-0 relative">
          <ContextSwitcher viewContext={viewContext} tabStyle />
        </div>

        {/* Right: User Menu */}
        <div className="flex-shrink-0 w-[200px] flex items-center justify-end">
          <UserMenu userName={userName} />
        </div>
      </div>

      {/* Secondary Nav Row */}
      <div
        className={cn(
          "flex h-16 items-center px-6 border-t border-border bg-white",
        )}
      >
        {/* Left spacer to align with logo width */}
        <div className="flex-shrink-0 w-[200px]" />

        {/* Main Navigation */}
        <nav className="flex-1 flex items-center justify-center gap-2">
          {mainNavItems.map((item) => {
            const isActive = activeNav === item.key;
            return (
              <Link
                key={item.key}
                href={item.href}
                className={cn(
                  "px-4 py-2 text-sm font-medium relative transition-colors",
                  isActive
                    ? "text-foreground after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-primary"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right spacer to balance user menu width */}
        <div className="flex-shrink-0 w-[200px]" />
      </div>
    </header>
  );
}
