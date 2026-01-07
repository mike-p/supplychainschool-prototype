"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Award, GraduationCap, Trophy, Star } from "lucide-react";
import Link from "next/link";

interface AchievementsViewProps {
  badgesCount: number;
  certificatesCount: number;
}

export function AchievementsView({ badgesCount, certificatesCount }: AchievementsViewProps) {
  // Mock badge data - in a real app this would come from API
  const mockBadges = [
    { id: "1", name: "Sustainability Starter", description: "Completed your first sustainability course", icon: "🌱" },
    { id: "2", name: "Course Completer", description: "Completed 5 courses", icon: "✅" },
    { id: "3", name: "Pathway Explorer", description: "Completed a learning pathway", icon: "🛤️" },
    { id: "4", name: "Quick Learner", description: "Completed a course in under a week", icon: "⚡" },
    { id: "5", name: "Consistent Learner", description: "Learned for 7 days in a row", icon: "🔥" },
    { id: "6", name: "Assessment Master", description: "Scored above 90% on an assessment", icon: "🎯" },
    { id: "7", name: "Knowledge Seeker", description: "Completed 10 courses", icon: "📚" },
    { id: "8", name: "Supply Chain Expert", description: "Completed advanced pathway", icon: "🏆" },
  ];

  // Mock certificate data - in a real app this would come from API
  const mockCertificates = [
    {
      id: "1",
      name: "Sustainability Fundamentals Certificate",
      description: "Successfully completed the Sustainability Fundamentals course",
      courseName: "Sustainability Fundamentals",
      issuedDate: new Date("2024-01-18"),
    },
    {
      id: "2",
      name: "Procurement Best Practices Certificate",
      description: "Successfully completed the Procurement Best Practices course",
      courseName: "Procurement Best Practices",
      issuedDate: new Date("2024-01-10"),
    },
    {
      id: "3",
      name: "HS2 Foundation Pathway Certificate",
      description: "Successfully completed the HS2 Foundation Pathway",
      courseName: "HS2 Foundation Pathway",
      issuedDate: new Date("2024-01-05"),
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-heading font-semibold mb-2">Achievements</h2>
        <p className="text-muted-foreground">Your badges and certificates earned through learning</p>
      </div>

      {/* Summary Stats */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-yellow-100 flex items-center justify-center">
                  <Award className="h-6 w-6 text-yellow-600" />
                </div>
                <div>
                  <div className="text-2xl font-bold">{badgesCount}</div>
                  <div className="text-sm text-muted-foreground">Badges Earned</div>
                </div>
              </div>
              <Link href="/badges">
                <Badge variant="outline" className="cursor-pointer hover:bg-neutral-50">
                  View All
                </Badge>
              </Link>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <GraduationCap className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <div className="text-2xl font-bold">{certificatesCount}</div>
                  <div className="text-sm text-muted-foreground">Certificates Earned</div>
                </div>
              </div>
              <Link href="/certificates">
                <Badge variant="outline" className="cursor-pointer hover:bg-neutral-50">
                  View All
                </Badge>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Badges Section */}
      <div>
        <h3 className="text-xl font-heading font-semibold mb-4">Badges</h3>
        {mockBadges.length > 0 ? (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {mockBadges.slice(0, 6).map((badge) => (
              <Card key={badge.id} className="hover:shadow-md transition-shadow">
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-yellow-50 flex items-center justify-center text-2xl flex-shrink-0">
                      {badge.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <CardTitle className="text-base font-heading mb-1">{badge.name}</CardTitle>
                      <CardDescription className="text-sm">{badge.description}</CardDescription>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <Card>
            <CardContent className="py-12 text-center">
              <Award className="h-10 w-10 text-muted-foreground mx-auto mb-3" />
              <p className="text-muted-foreground">No badges earned yet. Start learning to earn your first badge!</p>
            </CardContent>
          </Card>
        )}
        {mockBadges.length > 6 && (
          <div className="mt-4 text-center">
            <Link href="/badges">
              <Badge variant="outline" className="cursor-pointer hover:bg-neutral-50">
                View All {mockBadges.length} Badges
              </Badge>
            </Link>
          </div>
        )}
      </div>

      {/* Certificates Section */}
      <div>
        <h3 className="text-xl font-heading font-semibold mb-4">Certificates</h3>
        {mockCertificates.length > 0 ? (
          <div className="space-y-4">
            {mockCertificates.map((certificate) => (
              <Card key={certificate.id} className="hover:shadow-md transition-shadow border-2 border-primary/20">
                <CardContent className="pt-6">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-4 flex-1">
                      <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <GraduationCap className="h-6 w-6 text-primary" />
                      </div>
                      <div className="flex-1">
                        <CardTitle className="text-lg font-heading mb-2">{certificate.name}</CardTitle>
                        <CardDescription className="mb-2">{certificate.description}</CardDescription>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span>Course: {certificate.courseName}</span>
                          <span>•</span>
                          <span>Issued: {certificate.issuedDate.toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric' })}</span>
                        </div>
                      </div>
                    </div>
                    <Badge variant="success" className="ml-4">
                      Verified
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <Card>
            <CardContent className="py-12 text-center">
              <GraduationCap className="h-10 w-10 text-muted-foreground mx-auto mb-3" />
              <p className="text-muted-foreground">
                No certificates earned yet. Complete courses to earn certificates!
              </p>
            </CardContent>
          </Card>
        )}
        {mockCertificates.length > 3 && (
          <div className="mt-4 text-center">
            <Link href="/certificates">
              <Badge variant="outline" className="cursor-pointer hover:bg-neutral-50">
                View All {mockCertificates.length} Certificates
              </Badge>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

