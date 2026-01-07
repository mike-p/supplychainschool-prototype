# Original PRD/Brief - Supply Chain School Learner Experience Prototype

## Project Overview

**Project:** Supply Chain School — Learner UX Prototype  
**Purpose:** Build a "north-star" learner experience prototype that demonstrates how learning paths, assessments, and allocated journeys should feel for learners, while assuming Moodle (v5+) and existing custom journey logic remain the system of record.

## Key Characteristics

This prototype is:
- **Learner-only** (no admin)
- **Static / mock-data driven**
- **Designed to be iterated quickly**
- **Built to support deep links and demo scenarios**

## Product Assumptions (Important)

- Moodle remains the LMS (courses, SCORM, completion, CPD)
- Existing journey types do not change:
  1. Employer-allocated learning pathway
  2. Employer member → assessment → learning plan
  3. Individual learner → self-select or assessment
- The prototype wraps these journeys in a modern UX — it does not replace Moodle logic

## Core Learner Journeys to Support

### 1. Allocated Pathway
- Learner logs in
- Dashboard highlights allocated pathway
- Learner views pathway → progresses through required courses

### 2. Assessment-Driven Plan
- Learner prompted to take assessment
- Assessment generates a learning plan
- Learner progresses via recommended path/courses

### 3. Self-Directed Learning
- Learner browses learning paths or courses
- Self-selects a learning plan
- Progress tracked visually

**Note:** All routing happens via the Dashboard, not a standalone "gateway screen".

## Tech Constraints

- **Next.js (App Router)** + TypeScript
- **Tailwind CSS** + CSS variables
- **shadcn/ui** components
- **Framer Motion** for interaction polish
- **Mock data only**
- **URL structure must be clean and shareable**

## URL Design Principles

- Human-readable slugs
- Support query params for demo state
- Examples:
  - `/dashboard?state=allocated`
  - `/paths/hs2-foundation?org=hs2`
  - `/assessment?state=solo_unknown`

## Original To-Do List (Ordered, Learner-First)

1. **Project Setup**
   - Initialise Next.js project with TypeScript
   - Install Tailwind CSS and configure global styles
   - Install and configure shadcn/ui
   - Add Framer Motion
   - Set up basic folder structure

2. **Design System Foundation**
   - Define CSS variables for:
     - Brand colours (from palette)
     - Semantic colours (primary, success, warning, required)
     - Typography (Bitter for headings, system/Inter for body)
   - Create base components:
     - Button (primary, secondary)
     - Card
     - Badge (required, level, status)
     - Progress indicator (ring / bar)

3. **Core Data Models (Mocked)**
   - Define TypeScript interfaces for:
     - User
     - Course
     - LearningPath
     - PathStep
     - Enrollment
     - Progress
     - AssessmentResult
   - Create realistic mock data:
     - 10–15 courses
     - 3–4 learning paths
     - Users in different states (allocated, member, individual)

4. **URL Context & State Handling**
   - Implement helper to read query params:
     - state
     - org
     - user
   - Use these params to control:
     - Dashboard CTAs
     - Which data is shown
   - Ensure all key screens are deep-linkable

5. **Base Layout & Navigation**
   - Header with:
     - Logo
     - Learn / Paths / Courses
     - Profile menu
   - Responsive layout
   - Footer (simple)

6. **Dashboard (Core Routing Surface)**
   - Build dashboard with:
     - Hero "Next best action" panel (varies by state)
     - Progress summary
     - Continue learning section
   - Ensure only one primary CTA per state

7. **Learning Paths**
   - Paths listing page
   - Path detail page with:
     - Overview
     - Required vs optional steps
     - Duration and level
     - "Start / Continue" CTA

8. **Learning Path Visualisation**
   - Interactive path component:
     - Nodes for courses
     - Completion states
     - Locked prerequisites
     - Hover tooltips
     - Responsive behaviour
     - Subtle animations

9. **Courses**
   - Course catalogue:
     - Grid/list toggle
     - Filters
     - Search
   - Course detail page:
     - Description
     - Modules/resources
     - Duration
     - Enrol / Continue CTA

10. **Assessment & Learning Plan**
    - Simple assessment flow (mock questions)
    - Results screen
    - Generated learning plan view
    - Link plan to paths/courses

11. **Polish & UX Quality**
    - Loading states
    - Empty states
    - Micro-interactions
    - Mobile responsiveness
    - Consistent progress indicators

## Definition of "Done" (for this phase)

- Stakeholders can open any URL and see a coherent learner state
- Learning paths feel like the core mental model
- UX feels modern, calm, and production-ready
- Prototype is easy to tweak without refactoring everything

## Key Clarifications Made During Development

### Terminology & Data Model
- **Pathways** and **Plans** are 2 different products:
  - **Pathways**: Sequential learning with 80% pass requirement, created by org leaders
  - **Learning Plans**: Collections of resources/courses only
    - Assessment-driven: Always exactly 10 courses
    - Org-allocated: 1+ courses

### Learning Structure
- **Organisation-Led Learning:**
  - Pathways (sequential, 80% pass, org-created)
  - Allocated Learning Plans (org-assigned courses)
  - Users cannot choose pathways themselves

- **Self-Directed Learning:**
  - Personal Learning Plans (assessment-driven, 10 courses)
  - Created from assessments

### Homepage Structure
- Two main tabs: Organisation-Led and Self-Directed
- Each tab shows:
  - **Continue Learning** (in progress items)
  - **Start New** (upcoming/new items)
  - **Completed** (completed items)

### UK English Spelling
- All user-facing text uses UK English:
  - "organisation" not "organization"
  - "personalised" not "personalized"
  - "optimise" not "optimize"

## Design System

### Colours
- Navy: `#12314E`
- Accent: `#B1FF5C` (later changed to blue-based palette)
- Light Blue: `#3ABFF1`
- Teal: `#59B9B7`
- Purple: `#5707AD`
- Orange: `#FFA600`
- Red: `#C90A00`

### Typography
- **Headings:** Bitter (serif, 600-700 weight)
- **Body/UI:** Inter/system (400-500 weight)

### Logo
- Existing horizontal logo (text + icon)
- Located at `/public/logo.svg` and `/public/logo-white.svg`
- No restyling, distortion, or recoloring

## Hosting

- **Vercel** (as specified)

