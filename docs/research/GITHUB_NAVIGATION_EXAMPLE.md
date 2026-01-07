# GitHub Personal vs Organisation Navigation Pattern

## How It Works

### Visual Structure

```
┌─────────────────────────────────────────────────────────┐
│ [GitHub Logo]  [Search]              [Notifications] [Avatar ▼] │
└─────────────────────────────────────────────────────────┘
                                                              │
                                                              ▼
                                                    ┌─────────────────┐
                                                    │ Your Name       │
                                                    │ @yourusername   │
                                                    ├─────────────────┤
                                                    │ Your profile    │
                                                    │ Your repositories│
                                                    ├─────────────────┤
                                                    │ ┌─────────────┐ │
                                                    │ │ Organisation│ │
                                                    │ │ Name        │ │
                                                    │ │ @orgname    │ │
                                                    │ └─────────────┘ │
                                                    │ ┌─────────────┐ │
                                                    │ │ Another Org │ │
                                                    │ │ @org2       │ │
                                                    │ └─────────────┘ │
                                                    └─────────────────┘
```

### Behavior

1. **Default State**: When logged in, you're viewing as your **Personal** account
   - Your avatar shows in top right
   - Navigation shows: Overview, Repositories, Projects, Packages, etc.
   - All content is personal to you

2. **Switching Context**: Click your avatar → Select an organisation
   - The entire interface changes
   - Your avatar is replaced with the organisation's avatar/logo
   - Navigation changes to organisation-specific items:
     - Overview (organisation's pinned repos)
     - Repositories (organisation's repos)
     - Projects (organisation's projects)
     - People (organisation members)
     - Settings (organisation settings)

3. **Visual Indicators**:
   - Organisation logo/avatar appears in top right
   - URL changes: `github.com/orgname` vs `github.com/username`
   - Navigation items are contextual to the selected context
   - Breadcrumbs reflect the context

### Key Characteristics

✅ **Top-level switcher**: Avatar dropdown acts as context switcher  
✅ **Entire UI changes**: Not just content, but navigation too  
✅ **Clear visual distinction**: Different avatar/logo shows current context  
✅ **Persistent**: Context persists across navigation until you switch  
✅ **URL reflects context**: `/username` vs `/orgname`

## How This Maps to Your Design

### Your Pattern (from diagram):
```
┌─────────────────────────────────────┐
│ Personal | Organisation             │  ← Top-level context switcher
├─────────────────────────────────────┤
│ Overview | My Plans | Pathways | ... │  ← Secondary nav (changes based on context)
└─────────────────────────────────────┘
```

### GitHub's Pattern:
```
┌─────────────────────────────────────┐
│ [Avatar ▼]                           │  ← Context switcher (dropdown)
├─────────────────────────────────────┤
│ Overview | Repos | Projects | ...   │  ← Secondary nav (changes based on context)
└─────────────────────────────────────┘
```

## Differences & Similarities

**Similarities:**
- ✅ Top-level context selection (Personal vs Organisation)
- ✅ Secondary navigation changes based on context
- ✅ Clear visual indication of current context
- ✅ Context persists across navigation

**Differences:**
- GitHub uses a dropdown (avatar click)
- Your design uses tabs/segmented control (always visible)
- Your approach is more explicit/always visible
- GitHub's is more compact but requires a click to see options

## Recommendation for Your Design

Your tab-based approach (`Personal | Organisation`) is actually **more explicit** and **better UX** for your use case because:

1. **Always visible**: Users always know what context they're in
2. **One-click switching**: No need to open dropdown
3. **Company logo visible**: Can show company logo in the Organisation tab
4. **Better for learning context**: Clear separation is important for learning/assessment flows

The GitHub pattern works well for GitHub's use case (many orgs, less frequent switching), but your pattern is better for a learning platform where context switching is more common and clarity is critical.

