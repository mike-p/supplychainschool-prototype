# Module Structure Analysis

## Current State vs Product Rules

### Product Rule (New)
- **A module contains a single item (1:1 relationship)**
- **A module can be ONE type**: `text`, `video`, `activity` (SCORM exercise), or `pdf`
- Each module has its own resource type defined at the module level (`Module.resourceType`)
- A course contains multiple modules, and each module can be a different type

### Current Implementation

**Data Model:**
- `Course.resourceType` - Resource type at course level ❌ (should be at module level)
- `Module.lessons: Lesson[]` - Array of lessons ❌ (should be 1:1, single item)
- `Module` has no `resourceType` field ❌ (should have resourceType)

**Pages Not Adhering:**
1. `/learning-pathways/[slug]/learn` - Shows modules with multiple lessons, uses `course.resourceType` for icon
2. `/courses/[slug]` - Shows modules with multiple lessons, uses `course.resourceType` for icon

**Required Changes:**
1. Remove `resourceType` from `Course` interface
2. Add `resourceType: ResourceType` to `Module` interface
3. Change `Module.lessons` from array to single item OR remove lessons entirely (module IS the item)
4. Update all mock data to have `resourceType` on modules instead of courses
5. Update UI components to use `module.resourceType` instead of `course.resourceType`
6. Update UI to show single item per module (not multiple lessons)

