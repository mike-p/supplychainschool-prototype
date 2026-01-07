"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { TrendingUp, Target, Award } from "lucide-react";
import { getCompanyByUserId, getCompanyLevelInfo } from "@/lib/mock-data";
import { getCurrentUserId } from "@/lib/user";
import { PageLayout, PageHeader } from "@/components/layout/page-layout";
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  Legend,
} from "recharts";

export default function OrganisationLevelPage() {
  const currentUserId = getCurrentUserId();
  const company = getCompanyByUserId(currentUserId);
  const companyLevelInfo = company ? getCompanyLevelInfo(company.id) : undefined;

  if (!company) {
    return (
      <PageLayout showBreadcrumbs={false}>
        <Card>
          <CardHeader>
            <CardTitle>No Organisation</CardTitle>
            <CardDescription>You are not associated with any organisation.</CardDescription>
          </CardHeader>
        </Card>
      </PageLayout>
    );
  }

  if (!companyLevelInfo) {
    return (
      <PageLayout showBreadcrumbs={false}>
        <Card>
          <CardHeader>
            <CardTitle>No Level Data</CardTitle>
            <CardDescription>Company level information is not available.</CardDescription>
          </CardHeader>
        </Card>
      </PageLayout>
    );
  }

  // Transform data for radar chart
  const chartData = companyLevelInfo.skillAreas.map((area) => ({
    category: area.name,
    "Current Level": area.currentLevel,
    "Target Level": area.targetLevel,
    "Industry Average": companyLevelInfo.benchmark?.industryAverage || 0,
    fullMark: 100,
  }));

  return (
    <PageLayout showBreadcrumbs={false}>
      <div className="space-y-8">
        <PageHeader 
          title="Company Level"
          subtitle={`View ${company.name}'s current skill levels and progress towards targets`}
        />

        {/* Overall Stats */}
        <div className="grid gap-4 md:grid-cols-3">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Current Level</CardTitle>
              <Target className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{companyLevelInfo.currentLevel}</div>
              <p className="text-xs text-muted-foreground">
                Target: {companyLevelInfo.targetLevel}
              </p>
              <Progress 
                value={(companyLevelInfo.currentLevel / companyLevelInfo.targetLevel) * 100} 
                className="mt-2" 
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Industry Average</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {companyLevelInfo.benchmark?.industryAverage || "N/A"}
              </div>
              <p className="text-xs text-muted-foreground">
                {companyLevelInfo.currentLevel > (companyLevelInfo.benchmark?.industryAverage || 0) ? (
                  <span className="text-green-600">Above average</span>
                ) : (
                  <span className="text-orange-600">Below average</span>
                )}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Top Performers</CardTitle>
              <Award className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {companyLevelInfo.benchmark?.topPerformers || "N/A"}
              </div>
              <p className="text-xs text-muted-foreground">
                Gap: {companyLevelInfo.benchmark ? 
                  companyLevelInfo.benchmark.topPerformers - companyLevelInfo.currentLevel : 
                  "N/A"
                } points
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Radar Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Skill Areas Overview</CardTitle>
            <CardDescription>
              Current levels compared to targets and industry benchmarks
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[500px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={chartData}>
                  <PolarGrid stroke="#e5e7eb" />
                  <PolarAngleAxis
                    dataKey="category"
                    tick={{ fill: "#374151", fontSize: 12 }}
                  />
                  <PolarRadiusAxis
                    angle={90}
                    domain={[0, 100]}
                    tick={{ fill: "#9ca3af", fontSize: 10 }}
                  />
                  <Radar
                    name="Current Level"
                    dataKey="Current Level"
                    stroke="#158FDD"
                    fill="#158FDD"
                    fillOpacity={0.6}
                  />
                  <Radar
                    name="Target Level"
                    dataKey="Target Level"
                    stroke="#10b981"
                    fill="#10b981"
                    fillOpacity={0.3}
                  />
                  {companyLevelInfo.benchmark && (
                    <Radar
                      name="Industry Average"
                      dataKey="Industry Average"
                      stroke="#9ca3af"
                      fill="#9ca3af"
                      fillOpacity={0.2}
                    />
                  )}
                  <Legend />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Skill Areas Breakdown */}
        <div>
          <h2 className="text-2xl font-heading font-semibold mb-4">Skill Areas</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {companyLevelInfo.skillAreas.map((area) => {
              const isOnTrack = area.progress >= 80;
              const gapToTarget = area.targetLevel - area.currentLevel;
              
              return (
                <Card key={area.name}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <CardTitle className="text-lg">{area.name}</CardTitle>
                      <Badge 
                        variant={isOnTrack ? "success" : "outline"}
                        className={isOnTrack ? "" : "border-orange-500 text-orange-700 bg-orange-50"}
                      >
                        {isOnTrack ? "On Track" : "Needs Improvement"}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Current</span>
                        <span className="font-semibold">{area.currentLevel}</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Target</span>
                        <span className="font-semibold">{area.targetLevel}</span>
                      </div>
                      <Progress value={area.progress} className="h-2" />
                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <span>Progress: {area.progress}%</span>
                        <span>Gap: {gapToTarget} points</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </PageLayout>
    );
  }

