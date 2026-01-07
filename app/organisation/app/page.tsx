"use client";

import { PageLayout, PageHeader } from "@/components/layout/page-layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download, Smartphone, Video, BookOpen, Globe, Award, Users } from "lucide-react";

export default function OrganisationAppPage() {
  return (
    <PageLayout showBreadcrumbs={false}>
      <PageHeader 
        title="Supply Chain School App"
        subtitle="On-site learning made easy"
      />

      <div className="space-y-8">
        {/* Hero Section with Download Button */}
        <Card className="overflow-hidden">
          <div className="bg-gradient-to-r from-primary/10 to-accent/10 p-8">
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="flex-1 space-y-4">
                <h2 className="text-3xl font-heading font-bold">
                  Learning that's accessible, relevant and ready to use on site
                </h2>
                <p className="text-lg text-muted-foreground">
                  Built with site teams in mind, this brand-new learning platform for the construction and built environment sector offers quick, practical training that fits the realities of site life.
                </p>
                <Button 
                  size="lg" 
                  className="mt-4"
                  asChild
                >
                  <a 
                    href="https://apps.apple.com/gb/app/supply-chain-school/id6751881139"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Download className="h-5 w-5 mr-2" />
                    Download on the App Store
                  </a>
                </Button>
              </div>
              <div className="flex items-center justify-center">
                <div className="w-32 h-32 bg-primary/20 rounded-2xl flex items-center justify-center">
                  <Smartphone className="h-16 w-16 text-primary" />
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* Key Features */}
        <div>
          <h3 className="text-2xl font-heading font-semibold mb-6">Key Features</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <BookOpen className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Short, Engaging Modules</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Quick, accessible training modules designed for real site challenges. Get straight to the point with no jargon, just clear, useful guidance.
                </CardDescription>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Video className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Real Site Scenarios</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Video scenarios based on real site situations. Each story shows the behaviours that build trust, respect and teamwork.
                </CardDescription>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Users className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Tools for Every Role</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Whether you're a site operative or part of the site management team, develop the skills you need with practical advice.
                </CardDescription>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Globe className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Multi-Language Support</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Available in English, Bulgarian, Lithuanian, Polish, Punjabi and Romanian to support diverse site teams.
                </CardDescription>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Award className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Track Your Progress</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Achievements to track and measure your progress. Site-level reporting to monitor your team's learning.
                </CardDescription>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Smartphone className="h-8 w-8 text-primary mb-2" />
                <CardTitle>On-the-Go Learning</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Easy-to-use design built for busy site teams. Quick, on-demand access to learning when it's needed most.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* App Details */}
        <Card>
          <CardHeader>
            <CardTitle>App Information</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold mb-2">Platform</h4>
                  <p className="text-sm text-muted-foreground">iPhone (iOS 15.1 or later)</p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Price</h4>
                  <p className="text-sm text-muted-foreground">Free</p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Category</h4>
                  <p className="text-sm text-muted-foreground">Education</p>
                </div>
              </div>
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold mb-2">Languages</h4>
                  <p className="text-sm text-muted-foreground">
                    English, Bulgarian, Lithuanian, Polish, Punjabi, Romanian
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Size</h4>
                  <p className="text-sm text-muted-foreground">23.1 MB</p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Age Rating</h4>
                  <p className="text-sm text-muted-foreground">Ages 4+</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Download CTA */}
        <Card className="bg-primary/5 border-primary/20">
          <CardContent className="pt-6">
            <div className="text-center space-y-4">
              <h3 className="text-2xl font-heading font-semibold">
                Ready to get started?
              </h3>
              <p className="text-muted-foreground">
                Download the Supply Chain School app today and start learning on the go.
              </p>
              <Button 
                size="lg" 
                className="mt-4"
                asChild
              >
                <a 
                  href="https://apps.apple.com/gb/app/supply-chain-school/id6751881139"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Download className="h-5 w-5 mr-2" />
                  Download on the App Store
                </a>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </PageLayout>
  );
}

