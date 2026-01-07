# Navigation Hierarchy Research - Context Switcher Placement

## Analysis of 5 Best Practice Examples

### 1. **GitHub**
**Pattern**: Context switcher in User Menu (Top Right)
- **Location**: User avatar dropdown (top-right corner)
- **Structure**: 
  - Logo (left) → Main Nav (center) → User Menu (right)
  - Context switcher is INSIDE user menu dropdown
  - Main nav items are separate and don't change position
- **Hierarchy**: Context is a user-level setting, not a navigation item
- **Visual Separation**: Clear - context switching is a user action, not navigation

### 2. **Slack**
**Pattern**: Workspace switcher (Top Left, BEFORE logo/nav)
- **Location**: Top-left corner, separate bar above main navigation
- **Structure**:
  - Workspace Switcher (top-left, full width bar)
  - Then: Logo + Main Nav below
- **Hierarchy**: Context is the PRIMARY thing - you're always "in" a workspace
- **Visual Separation**: Very clear - dedicated space above everything else

### 3. **Notion**
**Pattern**: Workspace switcher in Sidebar (Top of Left Nav)
- **Location**: Top of left sidebar, above all navigation items
- **Structure**:
  - Workspace Switcher (top of sidebar)
  - Then: Navigation items below
- **Hierarchy**: Context comes first, then navigation within that context
- **Visual Separation**: Clear - it's the first thing you see in the sidebar

### 4. **Linear**
**Pattern**: Team switcher (Top Left, BEFORE logo/nav)
- **Location**: Top-left corner, separate from main nav
- **Structure**:
  - Team Switcher (top-left)
  - Logo + Main Nav (below/next to switcher)
- **Hierarchy**: Context is primary - you're always "in" a team
- **Visual Separation**: Clear - dedicated space, separate from nav

### 5. **Figma**
**Pattern**: Team switcher (Top Left, BEFORE logo/nav)
- **Location**: Top-left corner, before logo
- **Structure**:
  - Team Switcher (top-left)
  - Logo + Main Nav (to the right)
- **Hierarchy**: Context is primary
- **Visual Separation**: Very clear - separate component before main nav

## Common Patterns Identified

### Pattern A: Context in User Menu (GitHub)
- ✅ Context switching is a user-level action
- ✅ Keeps main nav clean
- ✅ Context is "where am I viewing from" not "where am I navigating"
- ❌ Less discoverable (requires clicking user menu)

### Pattern B: Context Above/Before Navigation (Slack, Linear, Figma)
- ✅ Context is PRIMARY - you're always "in" a context
- ✅ Very discoverable
- ✅ Clear hierarchy: Context → Navigation
- ✅ Context switcher gets its own dedicated space
- ❌ Takes up more vertical/horizontal space

### Pattern C: Context in Sidebar (Notion)
- ✅ Works well for sidebar-based navigation
- ✅ Context is first thing you see
- ✅ Clear hierarchy
- ❌ Only works if you have a sidebar

## Key Insights

1. **Context switcher is NEVER mixed with main nav items**
   - It's always separate, either:
     - Above/before navigation (Slack, Linear, Figma)
     - In user menu (GitHub)
     - Top of sidebar (Notion)

2. **Visual Hierarchy is Critical**
   - Context = "What am I viewing?"
   - Navigation = "Where do I want to go?"
   - These are different mental models

3. **Context is Usually Primary**
   - Most platforms treat context as the PRIMARY thing
   - You're always "in" a workspace/team/organization
   - Navigation happens WITHIN that context

4. **Separation Creates Clarity**
   - When context switcher is separate, users understand:
     - "I'm switching my view context"
     - vs "I'm navigating to a page"

## Recommendation for Our App

Based on the research, we have two viable options:

### Option 1: Context Switcher Above Navigation (Like Slack/Linear/Figma)
```
┌─────────────────────────────────────────┐
│ [Personal | Organisation]  [User Menu] │  ← Context bar (full width or left)
├─────────────────────────────────────────┤
│ Logo    Overview | My Plans | Pathways │  ← Main nav
└─────────────────────────────────────────┘
```
**Pros**: Very clear hierarchy, context is primary, very discoverable
**Cons**: Takes more vertical space

### Option 2: Context Switcher in User Menu (Like GitHub)
```
┌─────────────────────────────────────────┐
│ Logo    Overview | My Plans | Pathways  [User ▼] │
└─────────────────────────────────────────┘
         (Context switcher inside user menu dropdown)
```
**Pros**: Cleaner header, less space
**Cons**: Less discoverable, context feels secondary

## Questions to Consider

1. **Is context switching a primary action or secondary?**
   - Primary → Pattern B (above nav)
   - Secondary → Pattern A (in user menu)

2. **How often do users switch contexts?**
   - Often → Pattern B (more discoverable)
   - Rarely → Pattern A (keeps nav clean)

3. **What's the mental model?**
   - "I'm IN a workspace" → Pattern B
   - "I'm viewing AS a user/org" → Pattern A

4. **Do we have space constraints?**
   - Tight space → Pattern A
   - Can spare space → Pattern B

