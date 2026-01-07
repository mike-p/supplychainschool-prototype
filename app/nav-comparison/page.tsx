"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { User, Building2 } from "lucide-react";

/**
 * Navigation Pattern Comparison Page
 * 
 * Shows 5 different navigation patterns inspired by real-world examples:
 * 1. GitHub-style: Context switcher with tabs below, left-aligned
 * 2. Stripe-style: Top nav with connected subnav background
 * 3. Linear-style: Sidebar navigation approach
 * 4. Vercel-style: Top nav with secondary nav extending from active item
 * 5. Shopify-style: Breadcrumb-like secondary nav
 */

const personalNavItems = [
  { href: "#", label: "Dashboard", key: "required" },
  { href: "#", label: "Learning Plans", key: "personal" },
  { href: "#", label: "Learning Pathways", key: "pathways" },
  { href: "#", label: "My Learning Info", key: "info" },
];

const organisationNavItems = [
  { href: "#", label: "Dashboard", key: "org-overview" },
  { href: "#", label: "Assessments", key: "org-assessments" },
  { href: "#", label: "Company Level", key: "org-level" },
  { href: "#", label: "App", key: "org-app" },
];

export default function NavComparisonPage() {
  const [activePattern, setActivePattern] = useState<number | null>(null);
  const [activePrimary, setActivePrimary] = useState("personal");
  const [activeSecondary, setActiveSecondary] = useState("required");

  return (
    <div className="min-h-screen bg-gradient-to-b from-neutral-50 to-white p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-heading font-bold mb-4">Navigation Pattern Comparison</h1>
          <p className="text-lg text-muted-foreground">
            Five different navigation patterns inspired by real-world examples. Click any pattern to see it in detail.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8">
          {/* Pattern 1: GitHub-style */}
          <Card 
            className={cn("cursor-pointer transition-all", activePattern === 1 && "ring-2 ring-primary")}
            onClick={() => setActivePattern(activePattern === 1 ? null : 1)}
          >
            <CardHeader>
              <CardTitle>Pattern 1: GitHub-style</CardTitle>
              <CardDescription>
                Context switcher at top, tabs below left-aligned. Secondary nav background extends from active primary item.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="border rounded-lg overflow-hidden bg-white">
                {/* Mock Header */}
                <div className="border-b bg-white">
                  <div className="flex h-12 items-center px-6">
                    <div className="w-[200px] flex items-center">
                      <div className="h-6 w-32 bg-neutral-200 rounded"></div>
                    </div>
                    <div className="flex-1 flex items-center justify-center gap-6">
                      <button
                        onClick={(e) => { e.stopPropagation(); setActivePrimary("personal"); }}
                        className={cn(
                          "flex items-center gap-2 px-3 py-1.5 text-sm font-medium relative",
                          activePrimary === "personal"
                            ? "text-foreground after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-primary"
                            : "text-muted-foreground"
                        )}
                      >
                        <User className="h-4 w-4" />
                        <span>Personal</span>
                      </button>
                      <button
                        onClick={(e) => { e.stopPropagation(); setActivePrimary("organisation"); }}
                        className={cn(
                          "flex items-center gap-2 px-3 py-1.5 text-sm font-medium relative",
                          activePrimary === "organisation"
                            ? "text-foreground after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-primary"
                            : "text-muted-foreground"
                        )}
                      >
                        <Building2 className="h-4 w-4" />
                        <span>Organisation</span>
                      </button>
                    </div>
                    <div className="w-[200px]"></div>
                  </div>
                  
                  {/* Secondary Nav - GitHub style: left-aligned tabs below */}
                  <div className={cn(
                    "h-12 border-t flex items-center px-6",
                    activePrimary === "personal" ? "bg-primary/5" : "bg-primary/5"
                  )}>
                    <div className="w-[200px]"></div>
                    <nav className="flex items-center gap-1">
                      {(activePrimary === "personal" ? personalNavItems : organisationNavItems).map((item) => (
                        <button
                          key={item.key}
                          onClick={(e) => { e.stopPropagation(); setActiveSecondary(item.key); }}
                          className={cn(
                            "px-3 py-1.5 text-sm font-medium rounded-md transition-colors",
                            activeSecondary === item.key
                              ? "bg-primary text-primary-foreground"
                              : "text-muted-foreground hover:text-foreground hover:bg-neutral-100"
                          )}
                        >
                          {item.label}
                        </button>
                      ))}
                    </nav>
                  </div>
                </div>
              </div>
              <p className="mt-4 text-sm text-muted-foreground">
                <strong>Key features:</strong> Left-aligned secondary nav, subtle background tint connects to active primary, tabs feel nested under context switcher.
              </p>
            </CardContent>
          </Card>

          {/* Pattern 2: Stripe-style */}
          <Card 
            className={cn("cursor-pointer transition-all", activePattern === 2 && "ring-2 ring-primary")}
            onClick={() => setActivePattern(activePattern === 2 ? null : 2)}
          >
            <CardHeader>
              <CardTitle>Pattern 2: Stripe-style</CardTitle>
              <CardDescription>
                Top nav centered, secondary nav centered below. Active primary item background extends down to secondary nav.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="border rounded-lg overflow-hidden bg-white">
                <div className="border-b bg-white">
                  <div className="flex h-12 items-center px-6">
                    <div className="w-[200px] flex items-center">
                      <div className="h-6 w-32 bg-neutral-200 rounded"></div>
                    </div>
                    <div className="flex-1 flex items-center justify-center gap-6">
                      <button
                        onClick={(e) => { e.stopPropagation(); setActivePrimary("personal"); }}
                        className={cn(
                          "flex items-center gap-2 px-3 py-1.5 text-sm font-medium relative",
                          activePrimary === "personal"
                            ? "text-foreground after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-primary"
                            : "text-muted-foreground"
                        )}
                      >
                        <User className="h-4 w-4" />
                        <span>Personal</span>
                      </button>
                      <button
                        onClick={(e) => { e.stopPropagation(); setActivePrimary("organisation"); }}
                        className={cn(
                          "flex items-center gap-2 px-3 py-1.5 text-sm font-medium relative",
                          activePrimary === "organisation"
                            ? "text-foreground after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-primary"
                            : "text-muted-foreground"
                        )}
                      >
                        <Building2 className="h-4 w-4" />
                        <span>Organisation</span>
                      </button>
                    </div>
                    <div className="w-[200px]"></div>
                  </div>
                  
                  {/* Secondary Nav - Stripe style: centered, background extends from active */}
                  <div className={cn(
                    "h-12 border-t flex items-center justify-center",
                    activePrimary === "personal" ? "bg-primary/10" : "bg-primary/10"
                  )}>
                    <nav className="flex items-center gap-1">
                      {(activePrimary === "personal" ? personalNavItems : organisationNavItems).map((item) => (
                        <button
                          key={item.key}
                          onClick={(e) => { e.stopPropagation(); setActiveSecondary(item.key); }}
                          className={cn(
                            "px-3 py-1.5 text-sm font-medium rounded-md transition-colors",
                            activeSecondary === item.key
                              ? "bg-primary text-primary-foreground"
                              : "text-muted-foreground hover:text-foreground hover:bg-white/50"
                          )}
                        >
                          {item.label}
                        </button>
                      ))}
                    </nav>
                  </div>
                </div>
              </div>
              <p className="mt-4 text-sm text-muted-foreground">
                <strong>Key features:</strong> Both navs centered, background color extends from active primary item, creates visual column.
              </p>
            </CardContent>
          </Card>

          {/* Pattern 3: Vercel-style */}
          <Card 
            className={cn("cursor-pointer transition-all", activePattern === 3 && "ring-2 ring-primary")}
            onClick={() => setActivePattern(activePattern === 3 ? null : 3)}
          >
            <CardHeader>
              <CardTitle>Pattern 3: Vercel-style</CardTitle>
              <CardDescription>
                Top nav centered, secondary nav left-aligned. Visual "pill" extends from active primary item down to secondary nav.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="border rounded-lg overflow-hidden bg-white relative">
                {/* Visual connector spans both nav bars */}
                <div className={cn(
                  "absolute top-12 bottom-0 w-40 transition-all pointer-events-none",
                  activePrimary === "personal" 
                    ? "left-[calc(50%-80px)] bg-primary/10"
                    : "left-[calc(50%+80px)] bg-primary/10"
                )}></div>
                
                <div className="border-b bg-white relative z-10">
                  <div className="flex h-12 items-center px-6">
                    <div className="w-[200px] flex items-center">
                      <div className="h-6 w-32 bg-neutral-200 rounded"></div>
                    </div>
                    <div className="flex-1 flex items-center justify-center gap-6">
                      <button
                        onClick={(e) => { e.stopPropagation(); setActivePrimary("personal"); }}
                        className={cn(
                          "flex items-center gap-2 px-3 py-1.5 text-sm font-medium relative z-20",
                          activePrimary === "personal"
                            ? "text-foreground after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-primary"
                            : "text-muted-foreground"
                        )}
                      >
                        <User className="h-4 w-4" />
                        <span>Personal</span>
                      </button>
                      <button
                        onClick={(e) => { e.stopPropagation(); setActivePrimary("organisation"); }}
                        className={cn(
                          "flex items-center gap-2 px-3 py-1.5 text-sm font-medium relative z-20",
                          activePrimary === "organisation"
                            ? "text-foreground after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-primary"
                            : "text-muted-foreground"
                        )}
                      >
                        <Building2 className="h-4 w-4" />
                        <span>Organisation</span>
                      </button>
                    </div>
                    <div className="w-[200px]"></div>
                  </div>
                  
                  {/* Secondary Nav - Vercel style: left-aligned with visual connection */}
                  <div className="h-12 border-t flex items-center px-6 relative z-10">
                    <div className="w-[200px]"></div>
                    <nav className="flex items-center gap-1">
                      {(activePrimary === "personal" ? personalNavItems : organisationNavItems).map((item) => (
                        <button
                          key={item.key}
                          onClick={(e) => { e.stopPropagation(); setActiveSecondary(item.key); }}
                          className={cn(
                            "px-3 py-1.5 text-sm font-medium rounded-md transition-colors relative z-20",
                            activeSecondary === item.key
                              ? "bg-primary text-primary-foreground"
                              : "text-muted-foreground hover:text-foreground hover:bg-neutral-100"
                          )}
                        >
                          {item.label}
                        </button>
                      ))}
                    </nav>
                  </div>
                </div>
              </div>
              <p className="mt-4 text-sm text-muted-foreground">
                <strong>Key features:</strong> Visual "pill" extends from centered active primary down to left-aligned secondary nav, creates clear connection.
              </p>
            </CardContent>
          </Card>

          {/* Pattern 4: Connected Underline */}
          <Card 
            className={cn("cursor-pointer transition-all", activePattern === 4 && "ring-2 ring-primary")}
            onClick={() => setActivePattern(activePattern === 4 ? null : 4)}
          >
            <CardHeader>
              <CardTitle>Pattern 4: Connected Underline</CardTitle>
              <CardDescription>
                Top nav centered, secondary nav centered. Underline from active primary extends down as border/background to secondary nav.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="border rounded-lg overflow-hidden bg-white relative">
                {/* Visual connection: vertical column extends from active primary down */}
                <div className={cn(
                  "absolute top-12 bottom-0 w-40 transition-all pointer-events-none",
                  activePrimary === "personal" 
                    ? "left-[calc(50%-80px)] border-l-2 border-r-2 border-primary bg-primary/5"
                    : "left-[calc(50%+80px)] border-l-2 border-r-2 border-primary bg-primary/5"
                )}></div>
                
                <div className="border-b bg-white relative z-10">
                  <div className="flex h-12 items-center px-6">
                    <div className="w-[200px] flex items-center">
                      <div className="h-6 w-32 bg-neutral-200 rounded"></div>
                    </div>
                    <div className="flex-1 flex items-center justify-center gap-6">
                      <button
                        onClick={(e) => { e.stopPropagation(); setActivePrimary("personal"); }}
                        className={cn(
                          "flex items-center gap-2 px-3 py-1.5 text-sm font-medium relative z-20",
                          activePrimary === "personal"
                            ? "text-foreground after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-primary"
                            : "text-muted-foreground"
                        )}
                      >
                        <User className="h-4 w-4" />
                        <span>Personal</span>
                      </button>
                      <button
                        onClick={(e) => { e.stopPropagation(); setActivePrimary("organisation"); }}
                        className={cn(
                          "flex items-center gap-2 px-3 py-1.5 text-sm font-medium relative z-20",
                          activePrimary === "organisation"
                            ? "text-foreground after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-primary"
                            : "text-muted-foreground"
                        )}
                      >
                        <Building2 className="h-4 w-4" />
                        <span>Organisation</span>
                      </button>
                    </div>
                    <div className="w-[200px]"></div>
                  </div>
                  
                  {/* Secondary Nav - Connected underline style */}
                  <div className="h-12 border-t flex items-center justify-center relative z-10">
                    <nav className="flex items-center gap-1 relative z-20">
                      {(activePrimary === "personal" ? personalNavItems : organisationNavItems).map((item) => (
                        <button
                          key={item.key}
                          onClick={(e) => { e.stopPropagation(); setActiveSecondary(item.key); }}
                          className={cn(
                            "px-3 py-1.5 text-sm font-medium rounded-md transition-colors",
                            activeSecondary === item.key
                              ? "bg-primary text-primary-foreground"
                              : "text-muted-foreground hover:text-foreground hover:bg-neutral-100"
                          )}
                        >
                          {item.label}
                        </button>
                      ))}
                    </nav>
                  </div>
                </div>
              </div>
              <p className="mt-4 text-sm text-muted-foreground">
                <strong>Key features:</strong> Underline from active primary extends down as vertical borders/background, creates clear visual column connecting both navs.
              </p>
            </CardContent>
          </Card>

          {/* Pattern 5: Full Background Extension */}
          <Card 
            className={cn("cursor-pointer transition-all", activePattern === 5 && "ring-2 ring-primary")}
            onClick={() => setActivePattern(activePattern === 5 ? null : 5)}
          >
            <CardHeader>
              <CardTitle>Pattern 5: Full Background Extension</CardTitle>
              <CardDescription>
                Top nav centered, secondary nav centered. Active primary item's background color extends full-width to secondary nav bar.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="border rounded-lg overflow-hidden bg-white">
                <div className="border-b bg-white">
                  <div className="flex h-12 items-center px-6">
                    <div className="w-[200px] flex items-center">
                      <div className="h-6 w-32 bg-neutral-200 rounded"></div>
                    </div>
                    <div className="flex-1 flex items-center justify-center gap-6">
                      <button
                        onClick={(e) => { e.stopPropagation(); setActivePrimary("personal"); }}
                        className={cn(
                          "flex items-center gap-2 px-3 py-1.5 text-sm font-medium relative",
                          activePrimary === "personal"
                            ? "text-foreground after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-primary"
                            : "text-muted-foreground"
                        )}
                      >
                        <User className="h-4 w-4" />
                        <span>Personal</span>
                      </button>
                      <button
                        onClick={(e) => { e.stopPropagation(); setActivePrimary("organisation"); }}
                        className={cn(
                          "flex items-center gap-2 px-3 py-1.5 text-sm font-medium relative",
                          activePrimary === "organisation"
                            ? "text-foreground after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-primary"
                            : "text-muted-foreground"
                        )}
                      >
                        <Building2 className="h-4 w-4" />
                        <span>Organisation</span>
                      </button>
                    </div>
                    <div className="w-[200px]"></div>
                  </div>
                  
                  {/* Secondary Nav - Full background extension */}
                  <div className={cn(
                    "h-12 border-t flex items-center justify-center",
                    activePrimary === "personal" ? "bg-primary" : "bg-primary"
                  )}>
                    <nav className="flex items-center gap-1">
                      {(activePrimary === "personal" ? personalNavItems : organisationNavItems).map((item) => (
                        <button
                          key={item.key}
                          onClick={(e) => { e.stopPropagation(); setActiveSecondary(item.key); }}
                          className={cn(
                            "px-3 py-1.5 text-sm font-medium rounded-md transition-colors",
                            activeSecondary === item.key
                              ? "bg-primary-foreground text-primary shadow-sm"
                              : "text-primary-foreground/80 hover:text-primary-foreground hover:bg-primary/90"
                          )}
                        >
                          {item.label}
                        </button>
                      ))}
                    </nav>
                  </div>
                </div>
              </div>
              <p className="mt-4 text-sm text-muted-foreground">
                <strong>Key features:</strong> Full-width background color extends from active primary (underline) to entire secondary nav bar. Strong visual connection, both navs centered.
              </p>
            </CardContent>
          </Card>

          {/* Pattern 6: Inverted - Pill on Top, Underline on Bottom */}
          <Card 
            className={cn("cursor-pointer transition-all", activePattern === 6 && "ring-2 ring-primary")}
            onClick={() => setActivePattern(activePattern === 6 ? null : 6)}
          >
            <CardHeader>
              <CardTitle>Pattern 6: Inverted Style</CardTitle>
              <CardDescription>
                Top nav centered with pill-style active item, secondary nav centered with underline. Visual connection through background extension.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="border rounded-lg overflow-hidden bg-white relative">
                {/* Visual connection: background extends from active primary pill down */}
                <div className={cn(
                  "absolute top-12 bottom-0 w-40 transition-all pointer-events-none",
                  activePrimary === "personal" 
                    ? "left-[calc(50%-80px)] bg-primary/10"
                    : "left-[calc(50%+80px)] bg-primary/10"
                )}></div>
                
                <div className="border-b bg-white relative z-10">
                  <div className="flex h-12 items-center px-6">
                    <div className="w-[200px] flex items-center">
                      <div className="h-6 w-32 bg-neutral-200 rounded"></div>
                    </div>
                    <div className="flex-1 flex items-center justify-center gap-6">
                      <button
                        onClick={(e) => { e.stopPropagation(); setActivePrimary("personal"); }}
                        className={cn(
                          "flex items-center gap-2 px-3 py-1.5 text-sm font-medium rounded-md transition-colors relative z-20",
                          activePrimary === "personal"
                            ? "bg-primary text-primary-foreground"
                            : "text-muted-foreground hover:text-foreground hover:bg-neutral-100"
                        )}
                      >
                        <User className="h-4 w-4" />
                        <span>Personal</span>
                      </button>
                      <button
                        onClick={(e) => { e.stopPropagation(); setActivePrimary("organisation"); }}
                        className={cn(
                          "flex items-center gap-2 px-3 py-1.5 text-sm font-medium rounded-md transition-colors relative z-20",
                          activePrimary === "organisation"
                            ? "bg-primary text-primary-foreground"
                            : "text-muted-foreground hover:text-foreground hover:bg-neutral-100"
                        )}
                      >
                        <Building2 className="h-4 w-4" />
                        <span>Organisation</span>
                      </button>
                    </div>
                    <div className="w-[200px]"></div>
                  </div>
                  
                  {/* Secondary Nav - Underline style */}
                  <div className="h-12 border-t flex items-center justify-center relative z-10">
                    <nav className="flex items-center gap-1 relative z-20">
                      {(activePrimary === "personal" ? personalNavItems : organisationNavItems).map((item) => (
                        <button
                          key={item.key}
                          onClick={(e) => { e.stopPropagation(); setActiveSecondary(item.key); }}
                          className={cn(
                            "px-3 py-1.5 text-sm font-medium relative transition-colors",
                            activeSecondary === item.key
                              ? "text-foreground after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-primary"
                              : "text-muted-foreground hover:text-foreground"
                          )}
                        >
                          {item.label}
                        </button>
                      ))}
                    </nav>
                  </div>
                </div>
              </div>
              <p className="mt-4 text-sm text-muted-foreground">
                <strong>Key features:</strong> Pill-style active primary item (more prominent), underline on secondary nav (subtle). Background extends from pill down to connect both navs. Both navs centered.
              </p>
            </CardContent>
          </Card>

          {/* Pattern 7: Chrome Tab Style */}
          <Card 
            className={cn("cursor-pointer transition-all", activePattern === 7 && "ring-2 ring-primary")}
            onClick={() => setActivePattern(activePattern === 7 ? null : 7)}
          >
            <CardHeader>
              <CardTitle>Pattern 7: Chrome Tab Style</CardTitle>
              <CardDescription>
                Primary nav items styled like browser tabs with rounded top corners, seamlessly connecting to secondary nav below.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="border rounded-lg overflow-hidden bg-white relative">
                <div className="border-b bg-white relative z-10">
                  <div className="flex h-12 items-end px-6 pb-0 relative">
                    <div className="w-[200px] flex items-center">
                      <div className="h-6 w-32 bg-neutral-200 rounded"></div>
                    </div>
                    <div className="flex-1 flex items-end justify-center gap-0 pb-0 relative">
                      <button
                        onClick={(e) => { e.stopPropagation(); setActivePrimary("personal"); }}
                        className={cn(
                          "flex items-center gap-2 px-4 py-2.5 text-sm font-medium relative transition-all z-20",
                          "rounded-t-lg",
                          activePrimary === "personal"
                            ? "bg-white text-foreground border-x border-t border-border shadow-[0_-2px_4px_rgba(0,0,0,0.05)]"
                            : "bg-transparent text-muted-foreground hover:text-foreground hover:bg-neutral-100/70"
                        )}
                      >
                        <User className="h-4 w-4" />
                        <span>Personal</span>
                      </button>
                      <button
                        onClick={(e) => { e.stopPropagation(); setActivePrimary("organisation"); }}
                        className={cn(
                          "flex items-center gap-2 px-4 py-2.5 text-sm font-medium relative transition-all z-20",
                          "rounded-t-lg",
                          activePrimary === "organisation"
                            ? "bg-white text-foreground border-x border-t border-border shadow-[0_-2px_4px_rgba(0,0,0,0.05)]"
                            : "bg-transparent text-muted-foreground hover:text-foreground hover:bg-neutral-100/70"
                        )}
                      >
                        <Building2 className="h-4 w-4" />
                        <span>Organisation</span>
                      </button>
                    </div>
                    <div className="w-[200px]"></div>
                  </div>
                  
                  {/* Secondary Nav - Connected to active tab, moved up 1px to remove divider */}
                  <div className="h-12 -mt-px flex items-center justify-center relative bg-white">
                    {/* Visual connection: extends from active tab */}
                    <div className={cn(
                      "absolute top-0 left-0 right-0 h-full transition-all pointer-events-none",
                      activePrimary === "personal" 
                        ? "bg-white"
                        : "bg-white"
                    )}></div>
                    <nav className="flex items-center gap-1 relative z-20">
                      {(activePrimary === "personal" ? personalNavItems : organisationNavItems).map((item) => (
                        <button
                          key={item.key}
                          onClick={(e) => { e.stopPropagation(); setActiveSecondary(item.key); }}
                          className={cn(
                            "px-3 py-1.5 text-sm font-medium relative transition-colors",
                            activeSecondary === item.key
                              ? "text-foreground after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-primary"
                              : "text-muted-foreground hover:text-foreground"
                          )}
                        >
                          {item.label}
                        </button>
                      ))}
                    </nav>
                  </div>
                </div>
              </div>
              <p className="mt-4 text-sm text-muted-foreground">
                <strong>Key features:</strong> Primary nav items styled like browser tabs with rounded top corners. Active tab connects seamlessly to secondary nav below. Creates clear visual hierarchy - tab "contains" the secondary nav.
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="mt-12 p-6 bg-neutral-50 rounded-lg">
          <h2 className="text-xl font-heading font-bold mb-4">Design Considerations</h2>
          <ul className="space-y-2 text-muted-foreground">
            <li>• <strong>Alignment:</strong> Should both navs share the same alignment (left/center)?</li>
            <li>• <strong>Visual Connection:</strong> How should the active primary item connect to the secondary nav?</li>
            <li>• <strong>Logo:</strong> Logo should span both nav bars vertically (already implemented)</li>
            <li>• <strong>Inactive State:</strong> Inactive primary items should feel "set back" visually</li>
            <li>• <strong>Consistency:</strong> Pattern should work for both Personal and Organisation contexts</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

