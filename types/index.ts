/**
 * TypeScript Interfaces for Supply Chain School Prototype
 */

export type UserState = "allocated" | "member" | "individual";
export type CourseStatus = "not_started" | "in_progress" | "completed" | "locked";
export type AssessmentStatus = "not_started" | "in_progress" | "completed";

export interface User {
  id: string;
  name: string;
  email: string;
  state: UserState;
  organization?: string;
}

export type ResourceType = "text" | "video" | "pdf" | "weblink" | "e-learning module";
export type ResourceStatus = "not_started" | "in_progress" | "completed";

export interface ResourceProgress {
  resourceId: string;
  percent: number; // 0-100
  status: ResourceStatus;
  lastTouched: Date;
  // Type-specific progress data
  videoTimestamp?: number; // seconds
  pdfPage?: number;
}

export interface Resource {
  id: string;
  title: string;
  description?: string;
  resourceType: ResourceType; // A resource can be ONE type: text, video, pdf, weblink, or e-learning module
  duration: number; // minutes
  order: number; // Order within the pathway or plan
  prerequisites?: string[]; // Resource IDs that must be completed before this resource (for sequential pathways)
  // Content fields vary by resourceType
  url?: string; // For weblink type
  embedUrl?: string; // For video or e-learning module
  content?: string; // For text type
  fileUrl?: string; // For pdf type
}

export interface Pathway {
  id: string;
  slug: string;
  title: string;
  description: string;
  shortDescription?: string;
  category: string;
  level: "foundation" | "intermediate" | "advanced";
  estimatedDuration: number; // minutes (sum of all resources)
  resources: Resource[]; // Ordered series of resources (steps) - MUST be completed sequentially
  thumbnail?: string;
  passingScore?: number; // Required score to progress (default 80%)
  sequential: true; // Pathways are always sequential (like Moodle's "All in order")
}

export interface Enrollment {
  id: string;
  userId: string;
  resourceId: string; // Resource ID (for learning plans) or pathway ID (for pathways)
  enrolledAt: Date;
  status: CourseStatus;
}

export interface Progress {
  id: string;
  userId: string;
  resourceId: string; // Resource ID being tracked
  completedResources: string[]; // Resource IDs that have been completed
  progressPercentage: number;
  lastAccessedAt: Date;
}

export interface AssessmentResult {
  id: string;
  userId: string;
  completedAt: Date;
  score?: number;
  recommendations: string[]; // Resource or pathway IDs
  learningPlanId?: string;
}

export interface LearningPlan {
  id: string;
  userId: string;
  title: string;
  description: string;
  resources: string[]; // Resource IDs - collection of resources (10 resources for assessment-driven plans)
  createdAt: Date;
  status: "active" | "completed";
  type: "assessment-driven"; // Learning plans are only created from personal assessments
  dueDate?: Date; // Optional due date for required learning
  lastAccessedAt?: Date; // Last time user accessed this plan
  priority?: "high" | "medium" | "low"; // Priority level for nudging
  sequential: false; // Learning plans are always non-sequential (like Moodle's "All in any order")
  // Assessment-driven plans: Created when an individual takes a personal assessment. Always contains exactly 10 resources.
  // Note: Company assessments produce scores, not learning plans. Organisations use pathways for structured, sequential learning.
  // Learning plans allow free navigation - resources can be completed in any order.
}

export interface PathwayAttempt {
  id: string;
  userId: string;
  pathwayId: string;
  attemptNumber: number;
  completedAt: Date;
  grade: number; // Percentage score (0-100)
}

export interface PathwayAttemptInfo {
  pathwayId: string;
  userId: string;
  attemptsAllowed: number | null; // null means unlimited
  attemptsMade: number;
  attempts: PathwayAttempt[];
  gradingMethod: "highest" | "average" | "latest"; // How the final grade is calculated
  gradeReported: number; // The calculated grade based on grading method
}

export interface CompanyAssessmentResult {
  id: string;
  organisationId: string;
  organisationName: string;
  completedAt: Date;
  score?: number;
  recommendations: string[]; // Resource or pathway IDs (for reference, not used to create learning plans)
  // Note: Company assessments produce scores and recommendations, not learning plans.
  // Learning plans are only created from personal assessments.
}

// Company/Organisation interfaces
export interface Company {
  id: string;
  name: string;
  logo?: string; // URL to company logo
  level: number; // Company skill level (0-100)
  targetLevel: number; // Target skill level
  members: string[]; // User IDs who belong to this company
}

export interface CompanyAssessment {
  id: string;
  companyId: string;
  title: string;
  description: string;
  available: boolean;
  completedBy: string[]; // User IDs who have completed this assessment
  aggregatedResults?: {
    averageScore: number;
    totalCompleted: number;
    totalMembers: number;
    skillBreakdown: {
      [skillArea: string]: {
        averageScore: number;
        totalCompleted: number;
      };
    };
  };
}

export interface CompanyProgress {
  companyId: string;
  overallProgress: number; // 0-100
  skillAreas: {
    [key: string]: {
      currentLevel: number;
      targetLevel: number;
      progress: number; // 0-100
    };
  };
  assessmentsCompleted: number;
  totalAssessments: number;
}

export interface CompanyLevelInfo {
  companyId: string;
  currentLevel: number;
  targetLevel: number;
  skillAreas: {
    name: string;
    currentLevel: number;
    targetLevel: number;
    progress: number;
  }[];
  benchmark?: {
    industryAverage: number;
    topPerformers: number;
  };
}

export interface PathwayAssignment {
  id: string;
  userId: string;
  pathwayId: string;
  assignedAt: Date;
  dueDate?: Date;
  status: "upcoming" | "in_progress" | "completed";
  lastAccessedAt?: Date;
}

