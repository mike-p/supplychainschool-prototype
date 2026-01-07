# Company-Level UI Implementation Plan

## Overview

An individual user logs in and can select their company to access company-level features:
- Take company assessments
- View company-level insights/progress
- See aggregated company data

## User Flow

### 1. Individual Login State (Default)
- User logs in as themselves (do not build these screens)
- See individual dashboard:
  - Personal Learning Plans (from individual assessments)
  - Enrolled Pathways (assigned by company)
  - Personal Resources (courses)
  - Personal Events
  - Assessment flow (which we have right?)

### 2. Company Selection/Context Switch
- User can select their company from a dropdown/selector (I think we should use company logo)
- When company is selected, UI switches to "company view"
- Company context persists across navigation (via URL param or state)

### 3. Company View Features
- **Company Assessments**
  - List of available company assessments
  - Take assessment (same flow as individual, but results aggregate to company)
  - Results show: Your score + Company baseline/aggregate
  
- **Company Level Info**
  - Company-wide progress dashboard
  - Aggregated skill levels
  - Team progress metrics
  - Comparison to target levels/benchmarks

- **Company Progress**
  - Overall company progress toward goals
  - Department/team breakdowns (if applicable)
  - Visual indicators of company performance

**Note**: Pathways are NOT shown in company view (they can be assigned by partners - different context, not needed for now)

## UI Components Needed

### 1. Company Selector Component
**Location**: Header (primary navigation tier)
**Functionality**:
- Dropdown showing user's company(ies) with company logo
- Display company logo when company is selected
- "View as [Company Name]" or "Switch to Company View"
- Clear indicator when in company vs individual view
- Easy toggle back to individual view

**Design Considerations**:
- Use company logo for visual identification
- Should be prominent but not intrusive
- Clear visual distinction between individual and company context
- Badge/indicator showing current context

### 2. Company Dashboard/View
**Location**: `/company` or `/company/[companyId]` or `/dashboard?context=company`
**Sections**:
- Company Overview/Stats
- Company Assessments (available, in progress, completed)
- Company Progress Metrics
- Company Level Info

**Design Considerations**:
- Similar structure to individual dashboard but focused on aggregated data
- Clear that this is company-level, not personal
- Visual hierarchy showing company performance

### 3. Company Assessment Flow
**Location**: `/company/assessment` or `/assessment?context=company`
**Functionality**:
- Same assessment UI as individual
- Results page shows:
  - **Your score** (personal results)
  - **Company baseline** (aggregated company results)
  - Clear comparison between personal and company performance

**Design Considerations**:
- Clear indication this is a company assessment
- Prominent display of personal score vs company baseline
- Visual comparison (e.g., "You scored 85%, Company average: 72%")

### 4. Company Level Info Page
**Location**: `/company/level` or `/company/insights`
**Content**:
- Company-wide skill levels (spider diagram?)
- Progress toward company goals
- Benchmark comparisons
- Team/department breakdowns

**Design Considerations**:
- Visual, data-rich dashboard
- Charts/graphs for company metrics
- Comparison views (current vs target, vs industry, etc.)

## Technical Implementation

### 1. State Management
- **URL-based context**: Use query param `?context=company` or path `/company/*`
- **Company selection**: Store selected company ID in URL or session
- **Data filtering**: Filter mock data based on context (individual vs company)

### 2. Mock Data Structure
```typescript
interface Company {
  id: string;
  name: string;
  level: number; // Company skill level
  targetLevel: number;
  members: string[]; // User IDs
  assessments: CompanyAssessment[];
  progress: CompanyProgress;
}

interface CompanyAssessment {
  id: string;
  companyId: string;
  title: string;
  description: string;
  available: boolean;
  completedBy: string[]; // User IDs who completed
  aggregatedResults: AssessmentResults;
}

interface CompanyProgress {
  overallProgress: number; // 0-100
  skillAreas: {
    [key: string]: {
      currentLevel: number;
      targetLevel: number;
      progress: number;
    };
  };
}
```

### 3. Navigation Structure

#### Primary Navigation Tier (Always Visible)
- Overview/Dashboard
- My Learning (or similar)
- Company (when company selected)
- Resources/Courses
- Events

#### Secondary Navigation Tier (Contextual to Primary)
**When in Individual context:**
- Overview
- My Plans (Personal)
- My Plans (Organisation)
- Learning Pathways
- Assessment

**When in Company context:**
- Company Overview/Dashboard
- Company Assessments
- Company Level/Insights
- Company Progress

**Design Approach:**
- Primary nav: Horizontal tabs or main menu items
- Secondary nav: Sub-navigation, sidebar, or contextual menu
- Secondary nav changes based on primary selection (Individual vs Company)
- Clear visual hierarchy showing which tier you're in

#### URL Structure
```
Individual View (default):
- /dashboard (individual)
- /my-plans/personal
- /my-plans/organisation
- /learning-pathways
- /assessment (individual)

Company View (when company selected):
- /company or /dashboard?context=company
- /company/assessment
- /company/level
- /company/insights
```

### 4. Component Updates Needed

**Header/Navigation**:
- Implement top-level context switcher: Personal | Organisation (with company logo when org selected)
- Implement secondary navigation tier that changes based on context
- Secondary nav shows as horizontal tabs below context switcher
- Update active links based on context
- Clear visual hierarchy: Context switcher → Secondary nav → Content

**Secondary Navigation Component**:
- Context-aware sub-navigation
- Changes dynamically based on primary selection
- Clear visual indication of current section
- Breadcrumb integration

**Dashboard**:
- Conditional rendering based on context
- Individual dashboard (existing)
- Company dashboard (new)

**Assessment Flow**:
- Detect context (individual vs company)
- Show appropriate results view
- For company: show "Your score" + "Company baseline"

**User Info Panel**:
- Show company affiliation
- Quick switch to company view

## Design Decisions Needed

### 1. Context Switcher Placement
**Decision**: Top-level tab/segmented control (Personal | Organisation)
- This IS the primary navigation
- Always visible at top of page
- Company logo displayed when Organisation is selected
- Clear visual distinction between contexts

### 2. Context Persistence
**Options**:
- A. URL-based (`?context=company`) - shareable, bookmarkable
- B. Session storage - persists during session
- C. Both - URL for sharing, session for convenience

**Recommendation**: Option C - URL for deep linking, session for UX

### 3. Company View Breadcrumbs
**Options**:
- A. Show "Company > [Page]" in breadcrumbs
- B. Show company name in header only
- C. Both

**Recommendation**: Option C - clear context at all levels

### 4. Visual Distinction
**Options**:
- A. Different color scheme for company view
- B. Badge/indicator showing context
- C. Subtle background or border treatment
- D. Combination

**Recommendation**: Option D - Badge + subtle visual treatment

## Implementation Phases

### Phase 1: Foundation
1. Implement top-level context switcher (Personal | Organisation) with company logo
2. Create context state management (Personal vs Organisation)
3. Update routing to support context (`/personal/*` vs `/organisation/*` or query param)
4. Implement secondary navigation that changes based on context
5. Create basic organisation dashboard structure

### Phase 2: Company Assessments
1. Add company assessment listing page
2. Update assessment flow to handle company context
3. Create company assessment results view (personal + aggregated)
4. Mock data for company assessments

### Phase 3: Company Level Info
1. Create company level/insights page
2. Add company progress visualizations
3. Mock aggregated company data
4. Company benchmark comparisons

### Phase 4: Integration & Polish
1. Update all navigation to respect company context
2. Add breadcrumbs for company pages
3. Visual distinction between individual/company views
4. Context switching UX polish

## Navigation Architecture

### Primary Navigation Tier (Context Switcher)
**Purpose**: Top-level context selection - Personal OR Organisation
**Structure**:
- Two main options: **Personal** | **Organisation**
- User selects one context (default: Personal)
- This IS the primary navigation - it determines everything below

**Visual Design**:
- Tab-style switcher or segmented control at top of page
- Clear visual indication of selected context
- Company logo shown when Organisation is selected
- Always visible, always accessible

**Industry Best Practice**: ✅ This is a solid pattern
- Similar to GitHub's "Personal" vs "Organisation" switcher
- Used by Slack, Notion, and other multi-context apps
- Clear mental model: "I'm viewing as me" vs "I'm viewing as my company"
- Prevents confusion about which context you're in

### Secondary Navigation Tier (Context-Dependent)
**Purpose**: Sub-navigation that changes based on primary context selection

**When "Personal" is selected:**
- Overview
- My Plans (Personal)
- My Plans (Organisation) - these are org-assigned to me personally
- Learning Pathways - pathways assigned to me
- Assessment - personal assessment
- Resources
- Events

**When "Organisation" is selected:**
- Company Overview/Dashboard
- Company Assessments
- Company Level/Insights
- Company Progress
- (Resources/Events if company-specific)

**Design Considerations**:
- Horizontal tabs below primary nav (recommended for clarity)
- Clear visual hierarchy showing context dependency
- Smooth transition when switching contexts
- Breadcrumbs reflect: "Organisation > Company Assessments" or "Personal > My Plans"

## Questions Resolved

1. **Pathways in Company View**: No - pathways can be assigned by partners (different context), not needed for company view
2. **Assessment Results**: Show "Your score" + "Company baseline" (personal score vs aggregated company results)
3. **Company Selector**: Use company logo for visual identification
4. **Navigation Structure**: Primary tier (always visible) + Secondary tier (contextual to primary)

## Mock Data Requirements

- Company entities (at least 2-3 companies)
- Company assessments (different from individual assessments)
- Aggregated company results/progress
- Company level metrics
- User-company relationships

## Success Criteria

- User can easily switch between individual and company views
- Company assessments are clearly distinct from individual assessments
- Company level info is visually clear and informative
- Context is always clear (never ambiguous whether viewing individual or company)
- Navigation works seamlessly in both contexts

