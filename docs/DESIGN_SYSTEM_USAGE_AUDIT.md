# Design System Usage Audit

**Date:** 2026-01-20  
**Purpose:** Verify design system tokens are being used consistently across the prototype

## ✅ Components Using Design System Correctly

### Core UI Components
- **Button** (`components/ui/button.tsx`)
  - Uses: `bg-primary`, `bg-accent`, `text-primary-foreground`, `bg-neutral-100`
  - ✅ All variants use design tokens

- **Badge** (`components/ui/badge.tsx`)
  - Uses: `bg-error`, `bg-success`, `bg-warning`, `bg-info`, `bg-blue-500`, `bg-primary`
  - ✅ All variants use design tokens

- **Card** (`components/ui/card.tsx`)
  - Uses standard Tailwind classes that map to design tokens
  - ✅ Properly configured

- **Header** (`components/layout/header.tsx`)
  - Uses: `border-border`, `bg-white`, `text-foreground`, `text-muted-foreground`, `bg-primary`
  - ✅ Uses design tokens

### Design System Configuration
- **Tailwind Config** (`tailwind.config.ts`)
  - ✅ All design tokens properly mapped
  - Colors, typography, spacing all configured

- **Global CSS** (`app/globals.css`)
  - ✅ CSS variables defined correctly
  - ✅ Typography (Bitter, Inter) applied globally

## ⚠️ Components Using Hardcoded Colors

### High Priority (User-Facing)

1. **Alert Banner** (`components/homepage/alert-banner.tsx`)
   - **Issues:**
     - `border-red-500/30`, `bg-red-50/50`, `bg-red-100`, `text-red-600`, `text-red-900`, `text-red-800`, `border-red-200`
     - `text-orange-600`, `text-yellow-600`
   - **Should use:** `error`, `warning` design tokens
   - **Impact:** High - visible on homepage

2. **Top Actions Dashboard** (`components/homepage/top-actions-dashboard.tsx`)
   - **Issues:**
     - `border-red-500`, `text-red-700`, `bg-red-50`, `text-red-500`, `border-red-200`, `bg-red-50/50`, `text-red-600`
     - `bg-red-600`, `hover:bg-red-700`
     - `border-amber-500`, `text-amber-700`, `bg-amber-50`
     - `border-yellow-500`, `text-yellow-700`, `bg-yellow-50`
   - **Should use:** `error`, `warning` design tokens
   - **Impact:** High - main dashboard component

### Medium Priority (Learning Components)

3. **SCORM Resource** (`components/learning/resource-renderers/scorm-resource.tsx`)
   - **Issues:**
     - `text-green-500`, `text-green-600`, `bg-green-50`, `border-green-200`, `text-green-900`
   - **Should use:** `success` design tokens
   - **Impact:** Medium - used in learning flow

4. **Pathway Navigation** (`components/learning/pathway-navigation.tsx`)
   - **Issues:**
     - `bg-blue-50`, `border-blue-500`, `text-blue-500`, `text-blue-600`
   - **Should use:** `blue-50`, `blue-500`, `blue-600` from design tokens (these are already in the system)
   - **Impact:** Medium - navigation component

5. **PDF Resource** (`components/learning/resource-renderers/pdf-resource.tsx`)
   - **Issues:**
     - `text-red-500`, `text-green-600`
   - **Should use:** `error`, `success` design tokens
   - **Impact:** Medium - used in learning flow

6. **Weblink Resource** (`components/learning/resource-renderers/weblink-resource.tsx`)
   - **Issues:**
     - `bg-blue-100`, `text-blue-600`, `text-green-600`
   - **Should use:** `blue-100`, `blue-600`, `success` design tokens
   - **Impact:** Medium - used in learning flow

## 📊 Summary

### Design System Coverage
- **Core UI Components:** ✅ 100% using design tokens
- **Layout Components:** ✅ 100% using design tokens
- **Feature Components:** ⚠️ ~60% using design tokens

### Recommendations

1. **Immediate Action:** Update Alert Banner and Top Actions Dashboard to use design tokens
2. **Short-term:** Update resource renderers to use design tokens
3. **Long-term:** Add linting rules to prevent hardcoded color values

### Design Tokens Available

From `lib/design-system.ts`:
- **Status Colors:** `error` (#DC2626), `success` (#059669), `warning` (#D97706), `info` (#158FDD)
- **Blue Scale:** `blue-50` through `blue-900`
- **Brand:** `primary` (#22384E), `accent` (#158FDD)

### Tailwind Classes to Use

Instead of hardcoded colors, use:
- `bg-error`, `text-error`, `border-error` (instead of `bg-red-600`, etc.)
- `bg-success`, `text-success`, `border-success` (instead of `bg-green-600`, etc.)
- `bg-warning`, `text-warning`, `border-warning` (instead of `bg-yellow-600`, etc.)
- `bg-info`, `text-info`, `border-info` (instead of `bg-blue-600`, etc.)
- `bg-blue-50`, `bg-blue-100`, etc. (these are already in the design system)
