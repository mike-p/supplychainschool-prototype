import { mockCourses } from "@/lib/mock-data";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Clock, Search } from "lucide-react";
import { PageLayout, PageHeader } from "@/components/layout/page-layout";

export default function CoursesPage() {
  return (
    <PageLayout>
      <PageHeader 
        title="Course Catalog"
        subtitle="Browse all available courses"
      />

      {/* Search and Filters - Placeholder */}
      <div className="mb-6 flex gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search courses..."
            className="w-full pl-10 pr-4 py-2 border border-border rounded-md bg-background"
          />
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {mockCourses.map((course) => (
          <Card key={course.id} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-start justify-between mb-2">
                <Badge variant={course.level === "foundation" ? "level-foundation" : course.level === "intermediate" ? "level-intermediate" : "level-advanced"}>
                  {course.level}
                </Badge>
                <Badge variant="secondary">{course.category}</Badge>
              </div>
              <CardTitle className="text-xl">{course.title}</CardTitle>
              <CardDescription className="mt-2">
                {course.shortDescription || course.description}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center text-sm text-muted-foreground">
                  <Clock className="h-4 w-4 mr-2" />
                  {Math.floor(course.duration / 60)}h {course.duration % 60}m
                </div>
                <div className="text-sm text-muted-foreground">
                  {course.modules.length} modules
                </div>
                <Button variant="outline" className="w-full" asChild>
                  <Link href={`/courses/${course.slug}`}>
                    View Course
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </PageLayout>
  );
}

