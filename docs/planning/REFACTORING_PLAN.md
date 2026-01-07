# Refactoring Plan

## Areas Needing Refactoring

### 1. Remove Legacy `/org-view` Routes
**Status**: Legacy routes exist alongside new `/organisation` routes

**Files to Review/Remove**:
- `app/org-view/page.tsx`
- `app/org-view/assessment/page.tsx`
- `app/org-view/assessment/questions/page.tsx`
- `app/org-view/assessment/results/page.tsx`
- `app/org-view/events/page.tsx`
- `components/org/company-assessment-section.tsx` (if only used by org-view)

**Action**: 
- Remove these files if `/organisation` routes fully replace them
- OR migrate any unique functionality to `/organisation` routes

### 2. Clean Up Breadcrumbs Legacy Support
**Status**: Breadcrumbs still support `/org-view` routes

**File**: `components/layout/breadcrumbs.tsx`
- Lines 107-160: Remove `/org-view` breadcrumb handling
- Keep only `/organisation` route handling

### 3. Update View Context Utility
**Status**: Still recognizes `/org-view` as organisation context

**File**: `lib/view-context.ts`
- Remove `/org-view` check (line 14)
- Keep only `/organisation` check

### 4. Review Old Route Pages
**Status**: May be unused with new structure

**Pages to Review**:
- `app/assigned-learning/page.tsx` - Check if still used
- `app/personal-learning/page.tsx` - Check if still used  
- `app/learning-info/page.tsx` - Check if still used

**Action**: 
- If unused, remove them
- If used, ensure they're properly integrated with new navigation structure

### 5. Navigation Consistency
**Status**: Header navigation may reference old routes

**File**: `components/layout/header.tsx`
- Verify all navigation items use correct routes
- Ensure no references to `/assigned-learning`, `/personal-learning`, etc.

### 6. Route Labels Cleanup
**Status**: Breadcrumbs have route labels for old routes

**File**: `components/layout/breadcrumbs.tsx`
- Remove unused route labels:
  - `/assigned-learning`
  - `/personal-learning` (if not used)
  - `/learning-info` (if not used)

## Recommended Order

1. **First**: Remove `/org-view` route support from breadcrumbs and view-context
2. **Second**: Verify which old route pages are actually used
3. **Third**: Remove unused route pages and clean up route labels
4. **Fourth**: Remove `/org-view` page files if confirmed unused

## Questions to Answer Before Refactoring

1. Are `/org-view` routes still being used anywhere, or can they be safely removed?
2. Are `/assigned-learning`, `/personal-learning`, `/learning-info` pages still accessed?
3. Should we keep legacy route support for backwards compatibility, or fully remove?

