import { notFound } from "next/navigation";
import { getCourseBySlug } from "@/lib/mock-data";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Clock, BookOpen, PlayCircle, ExternalLink } from "lucide-react";
import { PageLayout, PageHeader } from "@/components/layout/page-layout";

interface CourseDetailPageProps {
  params: Promise<{ slug: string }>;
}

export default async function CourseDetailPage({ params }: CourseDetailPageProps) {
  const { slug } = await params;
  const course = getCourseBySlug(slug);

  if (!course) {
    notFound();
  }

  return (
    <PageLayout maxWidth="4xl">
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-4">
          <Badge variant={`level.${course.level}` as any}>{course.level}</Badge>
          <Badge variant="secondary">{course.category}</Badge>
        </div>
        <h1 className="text-4xl font-heading font-bold mb-4">{course.title}</h1>
        <p className="text-lg text-muted-foreground max-w-3xl">
          {course.description}
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Course Modules</CardTitle>
              <CardDescription>
                Complete all modules to finish this course
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {course.modules.map((module: any, moduleIndex: number) => (
                  <div key={module.id} className="border border-border rounded-lg p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-semibold text-lg">
                            Module {moduleIndex + 1}: {module.title}
                          </h3>
                          <Badge variant="secondary" className="text-xs">
                            {module.resourceType}
                          </Badge>
                        </div>
                        {module.description && (
                          <p className="text-sm text-muted-foreground mb-2">{module.description}</p>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center justify-between p-2 rounded hover:bg-neutral-50 border border-border">
                      <div className="flex items-center gap-3">
                        {module.resourceType === "video" && <PlayCircle className="h-4 w-4 text-muted-foreground" />}
                        {module.resourceType === "text" && <BookOpen className="h-4 w-4 text-muted-foreground" />}
                        {module.resourceType === "e-learning module" && <BookOpen className="h-4 w-4 text-green-500" />}
                        {module.resourceType === "pdf" && <BookOpen className="h-4 w-4 text-red-500" />}
                        {module.resourceType === "weblink" && <BookOpen className="h-4 w-4 text-blue-600" />}
                        <span className="text-sm">
                          {module.content.title}
                        </span>
                      </div>
                      <span className="text-xs text-muted-foreground">
                        {module.duration}m
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-1">
          <Card className="sticky top-24">
            <CardHeader>
              <CardTitle>Course Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <div className="text-sm font-medium mb-1">Duration</div>
                <div className="flex items-center text-muted-foreground">
                  <Clock className="h-4 w-4 mr-2" />
                  {Math.floor(course.duration / 60)}h {course.duration % 60}m
                </div>
              </div>
              <div>
                <div className="text-sm font-medium mb-1">Level</div>
                <Badge variant={course.level === "foundation" ? "level-foundation" : course.level === "intermediate" ? "level-intermediate" : "level-advanced"}>{course.level}</Badge>
              </div>
              <div>
                <div className="text-sm font-medium mb-1">Modules</div>
                <div className="text-muted-foreground">{course.modules.length} modules</div>
              </div>
              <Button className="w-full" size="lg">
                Enroll in Course
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </PageLayout>
  );
}

