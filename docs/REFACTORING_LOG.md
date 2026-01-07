# Pathway → Resource Refactoring Log

## Status: In Progress

### ✅ Completed

1. **Product Rules** (`docs/product-rules.md`)
   - Updated to reflect Pathway (1) : Resource (n) structure
   - Resources are the steps in a pathway
   - Removed references to Course/Module/PathStep

2. **TypeScript Types** (`types/index.ts`)
   - ✅ Created `Resource` interface
   - ✅ Created `Pathway` interface (replaces `LearningPath`)
   - ✅ Removed `PathStep` interface
   - ✅ Removed `Course` interface (kept for backward compatibility but not used in pathways)
   - ✅ Removed `Module` and `ModuleContent` interfaces
   - ✅ Updated `LearningPlan` to use `resources: string[]` instead of `courses: string[]`
   - ✅ Updated `Enrollment` and `Progress` to use `resourceId` instead of `courseId`

3. **Mock Data** (`lib/mock-data.ts`)
   - ✅ Created `mockResources` array with 12 sample resources
   - ✅ Created `mockPathways` array (replaces `mockLearningPaths`)
   - ✅ Updated `mockLearningPlans` to use resource IDs
   - ✅ Updated `mockEnrollments` and `mockProgress` to use resource IDs
   - ✅ Updated `mockAssessmentResults` to reference resources
   - ✅ Renamed `getPathBySlug` → `getPathwayBySlug`
   - ✅ Added `getResourceById` helper function
   - ✅ Updated `getOrganisationPathways` to return `Pathway[]`

4. **UI Components - Partially Updated**
   - ✅ `app/plan/[id]/page.tsx` - Updated to display resources instead of courses
   - ✅ `app/learning-pathways/page.tsx` - Updated to use `mockPathways` and resources
   - ✅ `components/layout/breadcrumbs.tsx` - Fixed import to use `getPathwayBySlug`
   - ✅ `app/learning-pathways/[slug]/page.tsx` - Fixed import
   - ✅ `app/learning-pathways/[slug]/learn/page.tsx` - Fixed import

### 🔄 Remaining Work

#### High Priority (Build Errors / Core Functionality)

1. **`app/learning-pathways/[slug]/page.tsx`**
   - [ ] Update to use `Pathway` instead of `LearningPath`
   - [ ] Update to display `pathway.resources` instead of `pathway.steps`
   - [ ] Remove references to `PathStep`, `course`, `courseId`
   - [ ] Update visualization component if needed

2. **`app/learning-pathways/[slug]/learn/page.tsx`**
   - [ ] Update to use `pathway.resources` instead of `pathway.steps`
   - [ ] Change URL param from `?step=` to `?resource=`
   - [ ] Update navigation logic to work with resources
   - [ ] Update UI to display resources directly (no course/module nesting)
   - [ ] Update resource type icons and display

3. **`app/learning-plans/page.tsx`**
   - [ ] Update to use `plan.resources` instead of `plan.courses`
   - [ ] Update to use `getResourceById` instead of finding courses
   - [ ] Update progress calculation based on resources

4. **`components/homepage/required-learning-view.tsx`**
   - [ ] Update imports: `mockPathways` instead of `mockLearningPaths`
   - [ ] Update to use `Pathway` type
   - [ ] Update pathway display logic

5. **`lib/action-required.ts`**
   - [ ] Update import: `Pathway` instead of `LearningPath`
   - [ ] Update to use `mockPathways` instead of `mockLearningPaths`
   - [ ] Update logic to work with resources instead of steps

#### Medium Priority (Components & Utilities)

6. **`components/layout/header.tsx`**
   - [ ] Update imports: `mockPathways` instead of `mockLearningPaths`
   - [ ] Update type references

7. **`components/layout/action-required-dropdown.tsx`**
   - [ ] Update imports: `mockPathways` instead of `mockLearningPaths`
   - [ ] Update type references

8. **`components/homepage/action-required-section.tsx`**
   - [ ] Update imports: `mockPathways` instead of `mockLearningPaths`
   - [ ] Update type references

9. **`components/learning-path/learning-path-visualization.tsx`**
   - [ ] Update to use `Pathway` instead of `LearningPath`
   - [ ] Update to display resources instead of steps/courses
   - [ ] Remove course/module visualization logic

10. **`components/org/org-pathways-view.tsx`**
    - [ ] Update to use `Pathway` instead of `LearningPath`
    - [ ] Update imports

11. **`app/assessment/results/page.tsx`**
    - [ ] Update to reference resources instead of courses
    - [ ] Update `mockCourses` references if any

12. **`app/courses/page.tsx`** and **`app/courses/[slug]/page.tsx`**
    - [ ] **DECISION NEEDED**: Do we still need a course catalog?
    - [ ] If yes: Keep but update to work with new structure
    - [ ] If no: Remove or redirect to resources

#### Low Priority (Cleanup & Testing)

13. **Type Cleanup**
    - [ ] Remove `Course` interface if not needed
    - [ ] Remove `Module` and `ModuleContent` interfaces
    - [ ] Remove `PathStepType` if not needed
    - [ ] Update any remaining type references

14. **Mock Data Cleanup**
    - [ ] Remove `mockCourses` array if not needed
    - [ ] Remove `getCourseBySlug` if not needed
    - [ ] Clean up any unused mock data

15. **Component Cleanup**
    - [ ] Remove any unused course-related components
    - [ ] Update any hardcoded references to old structure

16. **Testing & Verification**
    - [ ] Test all pathway pages load correctly
    - [ ] Test learning plan pages display resources
    - [ ] Test navigation between resources in pathways
    - [ ] Verify breadcrumbs work correctly
    - [ ] Check for any console errors

### 📝 Notes

- The old `Course` interface is kept for backward compatibility but should be removed if not needed
- URL structure changed: `?step=` → `?resource=` for pathway learning pages
- Resources are now the direct steps in pathways (no intermediate course/module structure)
- Learning plans now contain 10 resources (not 10 courses)

### 🔍 Files to Check for Remaining References

Run these searches to find remaining references:
- `grep -r "LearningPath"` (should be 0 results when done)
- `grep -r "PathStep"` (should be 0 results when done)
- `grep -r "mockLearningPaths"` (should be 0 results when done)
- `grep -r "pathway.steps"` (should be 0 results when done)
- `grep -r "courseId"` (should only be in legacy code if courses still exist)

