/**
 * Mock Data for Supply Chain School Prototype
 */

import {
  User,
  Resource,
  Pathway,
  Enrollment,
  Progress,
  AssessmentResult,
  LearningPlan,
  UserState,
  PathwayAttempt,
  PathwayAttemptInfo,
  CompanyAssessmentResult,
  Company,
  CompanyAssessment,
  CompanyProgress,
  CompanyLevelInfo,
} from "@/types";

// Mock Users
export const mockUsers: Record<string, User> = {
  allocated: {
    id: "user-1",
    name: "Mike Smith",
    email: "mike.smith@example.com",
    state: "allocated",
    organization: "HS2",
  },
  member: {
    id: "user-2",
    name: "Michael Chen",
    email: "michael.chen@example.com",
    state: "member",
    organization: "Construction Co",
  },
  individual: {
    id: "user-3",
    name: "Emma Williams",
    email: "emma.williams@example.com",
    state: "individual",
  },
};

// Mock Resources (standalone resources that can be used in pathways and learning plans)
export const mockResources: Resource[] = [
  {
    id: "resource-1",
    title: "Introduction to Sustainability",
    description: "Understanding the basics of sustainability",
    resourceType: "text",
    duration: 35,
    order: 1,
    content: "Learn about the fundamental concepts of sustainability in supply chain management.",
  },
  {
    id: "resource-2",
    title: "Environmental Impact",
    resourceType: "text",
    duration: 25,
    order: 2,
    content: "Understanding carbon footprint and its impact on supply chains.",
  },
  {
    id: "resource-3",
    title: "Route Planning",
    resourceType: "video",
    duration: 180,
    order: 1,
    embedUrl: "https://example.com/video/route-planning",
  },
  {
    id: "resource-4",
    title: "Evaluating Suppliers",
    resourceType: "video",
    duration: 150,
    order: 1,
    embedUrl: "https://example.com/video/supplier-selection",
  },
  {
    id: "resource-5",
    title: "Types of Supply Chain Risks",
    resourceType: "e-learning module",
    duration: 240,
    order: 1,
    embedUrl: "https://example.com/scorm/risk-assessment",
  },
  {
    id: "resource-6",
    title: "Design for Circularity",
    resourceType: "video",
    duration: 200,
    order: 1,
    embedUrl: "https://example.com/video/circular-design",
  },
  {
    id: "resource-7",
    title: "Effective Communication",
    resourceType: "text",
    duration: 90,
    order: 1,
    content: "Learn effective communication strategies for building supplier relationships.",
  },
  {
    id: "resource-8",
    title: "Reducing Energy Consumption",
    resourceType: "pdf",
    duration: 160,
    order: 1,
    fileUrl: "https://example.com/pdf/energy-efficiency.pdf",
  },
  {
    id: "resource-9",
    title: "Electric Vehicles",
    resourceType: "video",
    duration: 140,
    order: 1,
    embedUrl: "https://example.com/video/electric-vehicles",
  },
  {
    id: "resource-10",
    title: "Setting Ethical Standards",
    resourceType: "text",
    duration: 170,
    order: 1,
    content: "Learn how to set and maintain ethical standards in your supply chain.",
  },
  {
    id: "resource-11",
    title: "Key Metrics",
    resourceType: "e-learning module",
    duration: 220,
    order: 1,
    embedUrl: "https://example.com/scorm/data-analytics",
  },
  {
    id: "resource-12",
    title: "Sustainability Best Practices",
    resourceType: "weblink",
    duration: 30,
    order: 1,
    url: "https://example.com/external/sustainability-guide",
  },
];

// Legacy: Mock Courses (kept for backward compatibility with learning plans that reference course IDs)
// TODO: Migrate learning plans to use resources directly
export const mockCourses: any[] = [
  {
    id: "course-1",
    slug: "sustainability-fundamentals",
    title: "Sustainability Fundamentals",
    description: "Learn the core principles of sustainability in supply chain management.",
    shortDescription: "Core principles of sustainability",
    category: "Sustainability",
    level: "foundation",
    duration: 120,
    modules: [
      {
        id: "module-1-1",
        title: "Introduction to Sustainability",
        description: "Understanding the basics",
        resourceType: "text",
        duration: 35,
        order: 1,
        content: {
          id: "content-1-1",
          title: "What is Sustainability?",
          duration: 35,
          content: "Learn about the fundamental concepts of sustainability in supply chain management.",
        },
      },
      {
        id: "module-1-2",
        title: "Environmental Impact",
        resourceType: "text",
        duration: 25,
        order: 2,
        content: {
          id: "content-1-2",
          title: "Carbon Footprint",
          duration: 25,
          content: "Understanding carbon footprint and its impact on supply chains.",
        },
      },
    ],
  },
  {
    id: "course-2",
    slug: "logistics-optimization",
    title: "Logistics Optimisation",
    description: "Optimise your logistics operations for efficiency and sustainability.",
    shortDescription: "Optimise logistics operations",
    category: "Logistics",
    level: "intermediate",
    duration: 180,
    modules: [
      {
        id: "module-2-1",
        title: "Route Planning",
        resourceType: "video",
        duration: 180,
        order: 1,
        content: {
          id: "content-2-1",
          title: "Introduction to Route Planning",
          duration: 180,
          embedUrl: "https://example.com/video/route-planning",
        },
      },
    ],
  },
  {
    id: "course-3",
    slug: "procurement-best-practices",
    title: "Procurement Best Practices",
    description: "Master sustainable procurement strategies.",
    shortDescription: "Sustainable procurement strategies",
    category: "Procurement",
    level: "foundation",
    duration: 150,
    modules: [
      {
        id: "module-3-1",
        title: "Supplier Selection",
        resourceType: "video",
        duration: 150,
        order: 1,
        content: {
          id: "content-3-1",
          title: "Evaluating Suppliers",
          duration: 150,
          embedUrl: "https://example.com/video/supplier-selection",
        },
      },
    ],
  },
  {
    id: "course-4",
    slug: "risk-management",
    title: "Supply Chain Risk Management",
    description: "Identify and mitigate risks in your supply chain.",
    shortDescription: "Identify and mitigate risks",
    category: "Risk Management",
    level: "advanced",
    duration: 240,
    modules: [
      {
        id: "module-4-1",
        title: "Risk Assessment",
        resourceType: "e-learning module",
        duration: 240,
        order: 1,
        content: {
          id: "content-4-1",
          title: "Types of Supply Chain Risks",
          duration: 240,
          embedUrl: "https://example.com/scorm/risk-assessment",
        },
      },
    ],
  },
  {
    id: "course-5",
    slug: "circular-economy",
    title: "Circular Economy Principles",
    description: "Implement circular economy principles in your operations.",
    shortDescription: "Circular economy implementation",
    category: "Sustainability",
    level: "intermediate",
    duration: 200,
    modules: [
      {
        id: "module-5-1",
        title: "Circular Design",
        resourceType: "video",
        duration: 200,
        order: 1,
        content: {
          id: "content-5-1",
          title: "Design for Circularity",
          duration: 200,
          embedUrl: "https://example.com/video/circular-design",
        },
      },
    ],
  },
  {
    id: "course-6",
    slug: "supplier-relationships",
    title: "Building Supplier Relationships",
    description: "Develop strong, sustainable supplier partnerships.",
    shortDescription: "Sustainable supplier partnerships",
    category: "Procurement",
    level: "foundation",
    duration: 90,
    modules: [
      {
        id: "module-6-1",
        title: "Communication Strategies",
        resourceType: "text",
        duration: 90,
        order: 1,
        content: {
          id: "content-6-1",
          title: "Effective Communication",
          duration: 90,
          content: "Learn effective communication strategies for building supplier relationships.",
        },
      },
    ],
  },
  {
    id: "course-7",
    slug: "warehouse-management",
    title: "Sustainable Warehouse Management",
    description: "Optimise warehouse operations for sustainability.",
    shortDescription: "Sustainable warehouse operations",
    category: "Logistics",
    level: "intermediate",
    duration: 160,
    modules: [
      {
        id: "module-7-1",
        title: "Energy Efficiency",
        resourceType: "pdf",
        duration: 160,
        order: 1,
        content: {
          id: "content-7-1",
          title: "Reducing Energy Consumption",
          duration: 160,
          url: "https://example.com/pdf/energy-efficiency.pdf",
        },
      },
    ],
  },
  {
    id: "course-8",
    slug: "transportation-sustainability",
    title: "Sustainable Transportation",
    description: "Reduce environmental impact of transportation.",
    shortDescription: "Reduce transportation impact",
    category: "Logistics",
    level: "foundation",
    duration: 140,
    modules: [
      {
        id: "module-8-1",
        title: "Alternative Fuels",
        resourceType: "video",
        duration: 140,
        order: 1,
        content: {
          id: "content-8-1",
          title: "Electric Vehicles",
          duration: 140,
          embedUrl: "https://example.com/video/electric-vehicles",
        },
      },
    ],
  },
  {
    id: "course-9",
    slug: "ethical-sourcing",
    title: "Ethical Sourcing",
    description: "Ensure ethical practices throughout your supply chain.",
    shortDescription: "Ethical supply chain practices",
    category: "Procurement",
    level: "intermediate",
    duration: 170,
    modules: [
      {
        id: "module-9-1",
        title: "Ethical Standards",
        resourceType: "text",
        duration: 170,
        order: 1,
        content: {
          id: "content-9-1",
          title: "Setting Ethical Standards",
          duration: 170,
          content: "Learn how to set and maintain ethical standards in your supply chain.",
        },
      },
    ],
  },
  {
    id: "course-10",
    slug: "data-analytics",
    title: "Supply Chain Data Analytics",
    description: "Use data to drive sustainable decisions.",
    shortDescription: "Data-driven sustainability",
    category: "Analytics",
    level: "advanced",
    duration: 220,
    modules: [
      {
        id: "module-10-1",
        title: "Data Collection",
        resourceType: "e-learning module",
        duration: 220,
        order: 1,
        content: {
          id: "content-10-1",
          title: "Key Metrics",
          duration: 220,
          embedUrl: "https://example.com/scorm/data-analytics",
        },
      },
    ],
  },
];

// Mock Pathways (Sequential - resources must be completed in order)
export const mockPathways: Pathway[] = [
  {
    id: "pathway-1",
    slug: "hs2-foundation",
    title: "HS2 Foundation Pathway",
    description: "A comprehensive foundation pathway for HS2 employees covering essential supply chain sustainability topics.",
    shortDescription: "Essential sustainability for HS2",
    category: "Foundation",
    level: "foundation",
    estimatedDuration: 660,
    passingScore: 80,
    sequential: true, // Pathways are always sequential
    resources: [
      {
        ...mockResources[0],
        order: 1,
        // No prerequisites - first resource
      },
      {
        ...mockResources[1],
        order: 2,
        prerequisites: ["resource-1"], // Must complete resource-1 first
      },
      {
        ...mockResources[3],
        order: 3,
        prerequisites: ["resource-2"], // Must complete resource-2 first
      },
      {
        ...mockResources[6],
        order: 4,
        prerequisites: ["resource-3"], // Must complete resource-3 first
      },
      {
        ...mockResources[8],
        order: 5,
        prerequisites: ["resource-6"], // Must complete resource-6 first
      },
    ],
  },
  {
    id: "pathway-2",
    slug: "sustainability-leader",
    title: "Sustainability Leader Pathway",
    description: "Advanced pathway for sustainability leaders in supply chain management.",
    shortDescription: "Advanced sustainability leadership",
    category: "Leadership",
    level: "advanced",
    estimatedDuration: 1200,
    passingScore: 80,
    sequential: true, // Pathways are always sequential
    resources: [
      {
        ...mockResources[0],
        order: 1,
        // No prerequisites - first resource
      },
      {
        ...mockResources[5],
        order: 2,
        prerequisites: ["resource-1"], // Must complete resource-1 first
      },
      {
        ...mockResources[4],
        order: 3,
        prerequisites: ["resource-5"], // Must complete resource-5 first
      },
      {
        ...mockResources[10],
        order: 4,
        prerequisites: ["resource-4"], // Must complete resource-4 first
      },
    ],
  },
];

// Helper functions to get data
export function getPathwayBySlug(slug: string): Pathway | undefined {
  return mockPathways.find((p) => p.slug === slug);
}

export function getCourseBySlug(slug: string): typeof mockCourses[0] | undefined {
  return mockCourses.find((c) => c.slug === slug);
}

export function getResourceById(id: string): Resource | undefined {
  return mockResources.find((r) => r.id === id);
}

export function getUserByState(state?: UserState): User {
  if (!state) return mockUsers.individual;
  return mockUsers[state] || mockUsers.individual;
}

// Mock pathway assignments - tracks which pathways are assigned to users
export interface PathwayAssignment {
  id: string;
  userId: string;
  pathwayId: string;
  assignedAt: Date;
  status: "in_progress" | "upcoming"; // in_progress = user has started, upcoming = assigned but not started
  startedAt?: Date;
  dueDate?: Date; // Optional due date for required learning
  lastAccessedAt?: Date; // Last time user accessed this pathway
  priority?: "high" | "medium" | "low"; // Priority level for nudging
}

export const mockPathwayAssignments: PathwayAssignment[] = [
  {
    id: "assignment-1",
    userId: "user-1",
    pathwayId: "pathway-1", // HS2 Foundation Pathway
    assignedAt: new Date("2024-01-05"),
    status: "in_progress",
    startedAt: new Date("2024-01-15"),
    dueDate: new Date("2024-02-15"), // Due in ~30 days
    lastAccessedAt: new Date("2024-01-20"), // Last accessed 3 days ago (for lapsing detection)
    priority: "high",
  },
  {
    id: "assignment-2",
    userId: "user-1",
    pathwayId: "pathway-2", // Sustainability Leader Pathway
    assignedAt: new Date("2024-01-20"),
    status: "upcoming",
    dueDate: new Date("2024-03-01"), // Due in ~40 days
    priority: "medium",
  },
];

// Mock pathway attempts - tracks assessment attempts and grades for pathways
export const mockPathwayAttempts: PathwayAttempt[] = [
  {
    id: "attempt-1-1",
    userId: "user-1",
    pathwayId: "path-1", // HS2 Foundation Pathway
    attemptNumber: 1,
    completedAt: new Date("2024-01-18"),
    grade: 73,
  },
  // Example: User could have multiple attempts for the same pathway
  // {
  //   id: "attempt-1-2",
  //   userId: "user-1",
  //   pathwayId: "path-1",
  //   attemptNumber: 2,
  //   completedAt: new Date("2024-01-25"),
  //   grade: 85,
  // },
];

// Helper function to get attempt info for a pathway and user
export function getPathwayAttemptInfo(
  pathwayId: string,
  userId: string
): PathwayAttemptInfo {
  const userAttempts = mockPathwayAttempts.filter(
    (a) => a.pathwayId === pathwayId && a.userId === userId
  );
  const attemptsMade = userAttempts.length;

  // Get pathway to check for attempt limits
  const pathway = mockPathways.find((p) => p.id === pathwayId);
  
  // Default: unlimited attempts (null), grading method: highest
  const attemptsAllowed: number | null = null; // null = unlimited
  const gradingMethod: "highest" | "average" | "latest" = "highest";

  // Calculate reported grade based on grading method
  let gradeReported = 0;
  if (userAttempts.length > 0) {
    if (gradingMethod === "highest") {
      gradeReported = Math.max(...userAttempts.map((a) => a.grade));
    } else if (gradingMethod === "average") {
      gradeReported = Math.round(
        userAttempts.reduce((sum, a) => sum + a.grade, 0) / userAttempts.length
      );
    } else {
      // latest
      const latestAttempt = userAttempts.sort(
        (a, b) => b.completedAt.getTime() - a.completedAt.getTime()
      )[0];
      gradeReported = latestAttempt.grade;
    }
  }

  return {
    pathwayId,
    userId,
    attemptsAllowed,
    attemptsMade,
    attempts: userAttempts.sort((a, b) => a.attemptNumber - b.attemptNumber),
    gradingMethod,
    gradeReported,
  };
}

// Mock enrollments and progress
// Plan-1 (halfway through): 5 resources enrolled
export const mockEnrollments: Enrollment[] = [
  {
    id: "enrollment-1",
    userId: "user-1",
    resourceId: "resource-1",
    enrolledAt: new Date("2024-01-15"),
    status: "in_progress",
  },
  {
    id: "enrollment-2",
    userId: "user-1",
    resourceId: "resource-2",
    enrolledAt: new Date("2024-01-16"),
    status: "in_progress",
  },
  {
    id: "enrollment-3",
    userId: "user-1",
    resourceId: "resource-3",
    enrolledAt: new Date("2024-01-17"),
    status: "in_progress",
  },
  {
    id: "enrollment-4",
    userId: "user-1",
    resourceId: "resource-4",
    enrolledAt: new Date("2024-01-18"),
    status: "in_progress",
  },
  {
    id: "enrollment-5",
    userId: "user-1",
    resourceId: "resource-5",
    enrolledAt: new Date("2024-01-19"),
    status: "in_progress",
  },
];

export const mockProgress: Progress[] = [
  {
    id: "progress-1",
    userId: "user-1",
    resourceId: "resource-1",
    completedResources: ["resource-1"],
    progressPercentage: 10, // 1 of 10 resources completed
    lastAccessedAt: new Date("2024-01-18"),
  },
];

// Mock assessment results (all for user-1 - Mike Smith)
export const mockAssessmentResults: AssessmentResult[] = [
  {
    id: "assessment-1",
    userId: "user-1",
    completedAt: new Date("2024-01-10"),
    score: 75,
    recommendations: ["resource-1", "resource-2", "resource-3", "resource-4", "resource-5", "resource-6", "resource-7", "resource-8", "resource-9", "resource-10"],
    learningPlanId: "plan-1",
  },
  {
    id: "assessment-2",
    userId: "user-1",
    completedAt: new Date("2025-12-12T10:49:00"),
    score: 73,
    recommendations: ["resource-1", "resource-2", "resource-3", "resource-4", "resource-5", "resource-6", "resource-7", "resource-8", "resource-9", "resource-10"],
    learningPlanId: "plan-1",
  },
  {
    id: "assessment-3",
    userId: "user-1",
    completedAt: new Date("2025-12-12T10:09:00"),
    score: 68,
    recommendations: ["resource-1", "resource-2", "resource-3", "resource-4", "resource-5", "resource-6", "resource-7", "resource-8", "resource-9", "resource-10"],
    learningPlanId: "plan-1",
  },
];

// Helper function to get assessment history for a user
export function getAssessmentHistoryForUser(userId: string): AssessmentResult[] {
  return mockAssessmentResults
    .filter((result) => result.userId === userId)
    .sort((a, b) => b.completedAt.getTime() - a.completedAt.getTime());
}

// Mock learning plans (assessment-driven only, all for user-1 - Mike Smith)
// Note: Learning plans are only created from personal assessments. Company assessments produce scores, not learning plans.
// Organisations use pathways for structured, sequential learning with assessments.
export const mockLearningPlans: LearningPlan[] = [
  {
    id: "plan-1",
    userId: "user-1",
    title: "Personalised Learning Plan",
    description: "Based on your assessment results, we recommend the following resources to build your supply chain sustainability expertise.",
    resources: ["resource-1", "resource-2", "resource-3", "resource-4", "resource-5", "resource-6", "resource-7", "resource-8", "resource-9", "resource-10"], // Assessment-driven: exactly 10 resources
    createdAt: new Date("2024-01-10"),
    status: "active",
    type: "assessment-driven",
    sequential: false, // Learning plans are always non-sequential - can complete in any order
    lastAccessedAt: new Date("2024-01-22"), // Recently accessed - in progress (halfway through)
  },
  {
    id: "plan-2",
    userId: "user-1",
    title: "Advanced Supply Chain Resilience Plan",
    description: "This plan focuses on advanced strategies for building resilient supply chains, based on your latest assessment.",
    resources: ["resource-2", "resource-4", "resource-5", "resource-7", "resource-9", "resource-10", "resource-1", "resource-3", "resource-6", "resource-8"], // Assessment-driven: exactly 10 resources
    createdAt: new Date("2024-03-01"),
    status: "active",
    type: "assessment-driven",
    sequential: false, // Learning plans are always non-sequential - can complete in any order
    // No lastAccessedAt - enrolled but not started
  },
];

// Mock user summary data
export interface UserSummary {
  organization?: string;
  badgesCount: number;
  certificatesCount: number;
}

export const mockUserSummary: UserSummary = {
  organization: "HS2",
  badgesCount: 8,
  certificatesCount: 3,
};

// Mock activity data
export interface ActivityItem {
  id: string;
  type: "course_completed" | "pathway_started" | "badge_earned" | "certificate_earned";
  title: string;
  description: string;
  date: Date;
  courseId?: string;
  pathId?: string;
}

export const mockActivity: ActivityItem[] = [
  {
    id: "activity-1",
    type: "course_completed",
    title: "Completed: Sustainability Fundamentals",
    description: "You finished this course",
    date: new Date("2024-01-18"),
    courseId: "course-1",
  },
  {
    id: "activity-2",
    type: "pathway_started",
    title: "Started: HS2 Foundation Pathway",
    description: "You began this learning pathway",
    date: new Date("2024-01-15"),
    pathId: "path-1",
  },
  {
    id: "activity-3",
    type: "badge_earned",
    title: "Earned: Sustainability Starter Badge",
    description: "Congratulations on your achievement",
    date: new Date("2024-01-18"),
  },
  {
    id: "activity-4",
    type: "certificate_earned",
    title: "Certificate: Sustainability Fundamentals",
    description: "You earned a certificate",
    date: new Date("2024-01-18"),
    courseId: "course-1",
  },
  {
    id: "activity-5",
    type: "course_completed",
    title: "Completed: Procurement Best Practices",
    description: "You finished this course",
    date: new Date("2024-01-10"),
    courseId: "course-3",
  },
];

// Mock benchmark data (for spiderweb chart)
export interface BenchmarkData {
  category: string;
  userScore: number; // 0-100
  schoolAverage: number; // 0-100
}

export interface BenchmarkTopic {
  id: string;
  name: string;
  data: BenchmarkData[];
}

export const mockBenchmarkTopics: BenchmarkTopic[] = [
  {
    id: "sustainability",
    name: "Sustainability",
    data: [
      { category: "Environmental Impact", userScore: 75, schoolAverage: 68 },
      { category: "Carbon Footprint", userScore: 70, schoolAverage: 65 },
      { category: "Circular Economy", userScore: 60, schoolAverage: 55 },
      { category: "Waste Reduction", userScore: 80, schoolAverage: 72 },
      { category: "Energy Efficiency", userScore: 65, schoolAverage: 60 },
      { category: "Sustainable Sourcing", userScore: 70, schoolAverage: 68 },
    ],
  },
  {
    id: "logistics",
    name: "Logistics",
    data: [
      { category: "Route Optimisation", userScore: 60, schoolAverage: 58 },
      { category: "Warehouse Management", userScore: 55, schoolAverage: 62 },
      { category: "Transportation", userScore: 65, schoolAverage: 60 },
      { category: "Inventory Management", userScore: 70, schoolAverage: 65 },
      { category: "Last Mile Delivery", userScore: 50, schoolAverage: 55 },
      { category: "Supply Chain Visibility", userScore: 58, schoolAverage: 60 },
    ],
  },
  {
    id: "procurement",
    name: "Procurement",
    data: [
      { category: "Supplier Selection", userScore: 85, schoolAverage: 75 },
      { category: "Contract Management", userScore: 80, schoolAverage: 72 },
      { category: "Negotiation", userScore: 75, schoolAverage: 70 },
      { category: "Supplier Relationships", userScore: 82, schoolAverage: 78 },
      { category: "Cost Management", userScore: 78, schoolAverage: 73 },
      { category: "Risk Assessment", userScore: 70, schoolAverage: 68 },
    ],
  },
];

// Legacy format for backward compatibility
export const mockBenchmark: BenchmarkData[] = mockBenchmarkTopics[0].data;

// Organisation-to-Pathway mapping (which pathways are available to which organisations)
export interface OrganisationPathwayMapping {
  organisationName: string;
  pathwayIds: string[];
}

export const mockOrganisationPathways: OrganisationPathwayMapping[] = [
  {
    organisationName: "HS2",
    pathwayIds: ["path-1", "path-2"], // HS2 has access to both pathways
  },
  {
    organisationName: "Construction Co",
    pathwayIds: ["path-1"], // Construction Co has access to path-1 only
  },
];

// Organisation Events
export interface OrganisationEvent {
  id: string;
  organisationName: string;
  title: string;
  description: string;
  date: Date;
  location?: string;
  type: "workshop" | "webinar" | "conference" | "training";
}

export const mockOrganisationEvents: OrganisationEvent[] = [
  {
    id: "event-1",
    organisationName: "HS2",
    title: "Sustainability Workshop",
    description: "A comprehensive workshop on supply chain sustainability practices.",
    date: new Date("2024-02-15"),
    location: "London",
    type: "workshop",
  },
  {
    id: "event-2",
    organisationName: "HS2",
    title: "Carbon Reduction Webinar",
    description: "Learn about carbon reduction strategies in supply chains.",
    date: new Date("2024-03-01"),
    type: "webinar",
  },
  {
    id: "event-3",
    organisationName: "Construction Co",
    title: "Procurement Best Practices",
    description: "Workshop on sustainable procurement practices.",
    date: new Date("2024-02-20"),
    location: "Manchester",
    type: "workshop",
  },
];

// Company Assessment Results
// Note: Company assessments produce scores and recommendations, not learning plans.
export const mockCompanyAssessmentResults: CompanyAssessmentResult[] = [
  {
    id: "company-assessment-1",
    organisationId: "org-hs2",
    organisationName: "HS2",
    completedAt: new Date("2024-01-25"),
    score: 78,
    recommendations: ["course-1", "course-2", "course-3", "course-4", "course-5", "course-6", "course-7", "course-8", "course-9", "course-10"],
  },
];

// Helper functions for organisation data
export function getUserOrganisation(userId: string): string | undefined {
  const user = Object.values(mockUsers).find((u) => u.id === userId);
  return user?.organization;
}

export function getOrganisationPathways(orgName: string): Pathway[] {
  const mapping = mockOrganisationPathways.find((m) => m.organisationName === orgName);
  if (!mapping) return [];
  
  return mockPathways.filter((path) => mapping.pathwayIds.includes(path.id));
}

export function getOrganisationEvents(orgName: string): OrganisationEvent[] {
  return mockOrganisationEvents.filter((event) => event.organisationName === orgName);
}

// Note: Company assessments produce scores and recommendations, not learning plans.
// This function is no longer needed as company assessments don't create learning plans.

// Company/Organisation Mock Data
export const mockCompanies: Company[] = [
  {
    id: "company-hs2",
    name: "HS2",
    logo: "/logos/hs2-logo.svg", // Placeholder - would be actual logo URL
    level: 72,
    targetLevel: 85,
    members: ["user-1"], // Mike Smith
  },
  {
    id: "company-construction",
    name: "Construction Co",
    logo: "/logos/construction-logo.svg", // Placeholder
    level: 65,
    targetLevel: 80,
    members: ["user-2"], // Michael Chen
  },
];

export const mockCompanyAssessments: CompanyAssessment[] = [
  {
    id: "company-assessment-1",
    companyId: "company-hs2",
    title: "HS2 Sustainability Assessment 2024",
    description: "Assess your organisation's current sustainability capabilities and identify areas for improvement.",
    available: true,
    completedBy: ["user-1"],
    aggregatedResults: {
      averageScore: 72,
      totalCompleted: 1,
      totalMembers: 1,
      skillBreakdown: {
        "Sustainability Fundamentals": { averageScore: 75, totalCompleted: 1 },
        "Carbon Management": { averageScore: 70, totalCompleted: 1 },
        "Supply Chain Ethics": { averageScore: 68, totalCompleted: 1 },
        "Circular Economy": { averageScore: 72, totalCompleted: 1 },
        "Stakeholder Engagement": { averageScore: 75, totalCompleted: 1 },
      },
    },
  },
  {
    id: "company-assessment-2",
    companyId: "company-hs2",
    title: "HS2 Advanced Skills Assessment",
    description: "Deep dive assessment for advanced sustainability practices.",
    available: true,
    completedBy: [],
    aggregatedResults: {
      averageScore: 0,
      totalCompleted: 0,
      totalMembers: 1,
      skillBreakdown: {},
    },
  },
  {
    id: "company-assessment-3",
    companyId: "company-construction",
    title: "Construction Co Sustainability Assessment",
    description: "Assess your organisation's sustainability maturity.",
    available: true,
    completedBy: ["user-2"],
    aggregatedResults: {
      averageScore: 65,
      totalCompleted: 1,
      totalMembers: 1,
      skillBreakdown: {
        "Sustainability Fundamentals": { averageScore: 68, totalCompleted: 1 },
        "Carbon Management": { averageScore: 62, totalCompleted: 1 },
        "Supply Chain Ethics": { averageScore: 65, totalCompleted: 1 },
        "Circular Economy": { averageScore: 60, totalCompleted: 1 },
        "Stakeholder Engagement": { averageScore: 70, totalCompleted: 1 },
      },
    },
  },
];

export const mockCompanyProgress: Record<string, CompanyProgress> = {
  "company-hs2": {
    companyId: "company-hs2",
    overallProgress: 72,
    skillAreas: {
      "Sustainability Fundamentals": { currentLevel: 75, targetLevel: 85, progress: 88 },
      "Carbon Management": { currentLevel: 70, targetLevel: 85, progress: 82 },
      "Supply Chain Ethics": { currentLevel: 68, targetLevel: 80, progress: 85 },
      "Circular Economy": { currentLevel: 72, targetLevel: 85, progress: 85 },
      "Stakeholder Engagement": { currentLevel: 75, targetLevel: 85, progress: 88 },
    },
    assessmentsCompleted: 1,
    totalAssessments: 2,
  },
  "company-construction": {
    companyId: "company-construction",
    overallProgress: 65,
    skillAreas: {
      "Sustainability Fundamentals": { currentLevel: 68, targetLevel: 80, progress: 85 },
      "Carbon Management": { currentLevel: 62, targetLevel: 80, progress: 78 },
      "Supply Chain Ethics": { currentLevel: 65, targetLevel: 80, progress: 81 },
      "Circular Economy": { currentLevel: 60, targetLevel: 75, progress: 80 },
      "Stakeholder Engagement": { currentLevel: 70, targetLevel: 85, progress: 82 },
    },
    assessmentsCompleted: 1,
    totalAssessments: 1,
  },
};

export const mockCompanyLevelInfo: Record<string, CompanyLevelInfo> = {
  "company-hs2": {
    companyId: "company-hs2",
    currentLevel: 72,
    targetLevel: 85,
    skillAreas: [
      { name: "Sustainability Fundamentals", currentLevel: 75, targetLevel: 85, progress: 88 },
      { name: "Carbon Management", currentLevel: 70, targetLevel: 85, progress: 82 },
      { name: "Supply Chain Ethics", currentLevel: 68, targetLevel: 80, progress: 85 },
      { name: "Circular Economy", currentLevel: 72, targetLevel: 85, progress: 85 },
      { name: "Stakeholder Engagement", currentLevel: 75, targetLevel: 85, progress: 88 },
    ],
    benchmark: {
      industryAverage: 65,
      topPerformers: 90,
    },
  },
  "company-construction": {
    companyId: "company-construction",
    currentLevel: 65,
    targetLevel: 80,
    skillAreas: [
      { name: "Sustainability Fundamentals", currentLevel: 68, targetLevel: 80, progress: 85 },
      { name: "Carbon Management", currentLevel: 62, targetLevel: 80, progress: 78 },
      { name: "Supply Chain Ethics", currentLevel: 65, targetLevel: 80, progress: 81 },
      { name: "Circular Economy", currentLevel: 60, targetLevel: 75, progress: 80 },
      { name: "Stakeholder Engagement", currentLevel: 70, targetLevel: 85, progress: 82 },
    ],
    benchmark: {
      industryAverage: 65,
      topPerformers: 90,
    },
  },
};

// Helper functions for company data
export function getCompanyByUserId(userId: string): Company | undefined {
  const user = Object.values(mockUsers).find((u) => u.id === userId);
  if (!user?.organization) return undefined;
  
  return mockCompanies.find((c) => c.name === user.organization);
}

export function getCompanyById(companyId: string): Company | undefined {
  return mockCompanies.find((c) => c.id === companyId);
}

export function getCompanyAssessments(companyId: string): CompanyAssessment[] {
  return mockCompanyAssessments.filter((a) => a.companyId === companyId);
}

export function getCompanyProgress(companyId: string): CompanyProgress | undefined {
  return mockCompanyProgress[companyId];
}

export function getCompanyLevelInfo(companyId: string): CompanyLevelInfo | undefined {
  return mockCompanyLevelInfo[companyId];
}

