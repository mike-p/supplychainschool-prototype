# Visual Treatment Analysis - Context Switcher Header

## Key Visual Patterns from Best Practices

### 1. **Spacing & Breathing Room**
- Context bar should have **generous padding** (not condensed)
- Clear separation between context bar and main nav
- Context switcher buttons need **adequate spacing** between them
- Logo needs space to breathe

### 2. **Logo Placement Options**

**Option A: Logo spans both bars (Full Height)**
```
┌─────────────────────────────────────────┐
│ [Logo]  [Personal | Organisation]     │  ← Logo spans full height
│         Overview | My Plans | Pathways │
└─────────────────────────────────────────┘
```
- Logo is prominent
- Creates visual anchor
- Used by: Some enterprise apps

**Option B: Logo only in main nav (Separate)**
```
┌─────────────────────────────────────────┐
│         [Personal | Organisation]       │  ← Context bar only
├─────────────────────────────────────────┤
│ [Logo]  Overview | My Plans | Pathways │  ← Logo in main nav
└─────────────────────────────────────────┘
```
- Clear separation of concerns
- Logo doesn't compete with context
- Used by: Slack, Linear, Figma

### 3. **Visual Treatment of Context Bar**

**Current Issues:**
- Too condensed/tight
- Feels cramped
- No breathing room

**Best Practice Treatment:**
- **Generous padding**: `px-6 py-3` or more
- **Subtle background**: Very light, almost white (`bg-neutral-50` or `bg-white/50`)
- **Clear border**: Subtle divider between bars
- **Proper spacing**: Context switcher buttons have gap between them
- **Typography**: Slightly smaller but still readable

### 4. **Context Switcher Button Treatment**

**Current Issues:**
- Buttons feel cramped
- Icons too small
- Not enough padding

**Best Practice:**
- **Padding**: `px-4 py-2` minimum
- **Icon size**: `h-4 w-4` (readable)
- **Gap between buttons**: `gap-2` or `gap-3`
- **Active state**: Clear visual distinction (background + border)
- **Hover state**: Subtle but noticeable

### 5. **Overall Header Height**

**Current**: 
- Context bar: `h-10` (40px)
- Main nav: `h-14` (56px)
- Total: 96px

**Best Practice**:
- Context bar: `h-12` (48px) - more breathing room
- Main nav: `h-16` (64px) - standard nav height
- Total: 112px (still reasonable)

## Recommended Visual Treatment

### Structure:
```
┌─────────────────────────────────────────────────────┐
│         [Personal | Organisation]    [User Menu]     │  ← Context bar (h-12)
│                                                     │     Subtle bg, generous padding
├─────────────────────────────────────────────────────┤
│ [Logo]    Overview | My Plans | Pathways            │  ← Main nav (h-16)
└─────────────────────────────────────────────────────┘     Clean white bg
```

### Specific Improvements:

1. **Context Bar**:
   - Height: `h-12` (48px) instead of `h-10`
   - Padding: `px-6 py-3` (generous)
   - Background: `bg-neutral-50/80` (very subtle)
   - Border: `border-b border-border/30` (subtle divider)

2. **Context Switcher**:
   - Button padding: `px-4 py-2` (more comfortable)
   - Icon size: `h-4 w-4` (readable)
   - Gap between buttons: `gap-2` (not `gap-1`)
   - Background: Remove the `bg-neutral-100` wrapper, use individual button backgrounds
   - Active state: `bg-white shadow-sm border border-border` (clear distinction)

3. **Logo**:
   - Only in main nav (Option B)
   - Size: `h-8` or `h-9` (slightly larger)
   - Padding: `pl-6` (generous left padding)

4. **Main Nav**:
   - Height: `h-16` (64px) - standard
   - Background: `bg-white` (clean)
   - Nav items: `px-4 py-2` (comfortable padding)
   - Gap between items: `gap-2` (breathing room)

5. **User Menu**:
   - In context bar (top right)
   - Compact but readable
   - Icon size: `h-4 w-4`

## Visual Hierarchy Principles

1. **Context is Primary** → Top bar, subtle but clear
2. **Navigation is Secondary** → Main bar, prominent
3. **Logo is Anchor** → Main nav, left side
4. **User Actions** → Context bar, right side

## Spacing Guidelines

- **Between bars**: Clear border separator
- **Within context bar**: Generous horizontal padding (`px-6`)
- **Between switcher buttons**: `gap-2` minimum
- **Nav items**: `gap-2` between items
- **Logo to nav**: `gap-6` or `gap-8`

