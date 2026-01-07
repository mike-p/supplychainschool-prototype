# Supply Chain School — Learner UX Prototype

A north-star learner experience prototype for Supply Chain Sustainability School demonstrating modern UX for learning paths, assessments, and allocated journeys.

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
supplychainschool-prototype/
├── app/                    # Next.js App Router pages
│   ├── learning-plans/     # Personal learning plans (assessment-driven)
│   ├── learning-pathways/  # Organisation-assigned pathways
│   ├── courses/            # Course catalog and detail pages
│   ├── assessment/         # Assessment flow
│   ├── organisation/       # Organisation-level views
│   └── ...
├── components/             # React components
│   ├── layout/             # Layout components (header, footer, breadcrumbs)
│   ├── homepage/           # Homepage-specific components
│   ├── ui/                 # Reusable UI components (shadcn/ui)
│   └── ...
├── lib/                    # Utilities and helpers
│   ├── mock-data.ts        # Mock data for prototype
│   ├── user.ts             # User utilities
│   ├── navigation.ts       # Navigation utilities
│   └── ...
├── types/                  # TypeScript type definitions
├── docs/                   # Project documentation
│   ├── product-rules.md    # Active product rules and standards
│   ├── planning/           # Planning documents and briefs
│   ├── research/           # Research and reference materials
│   └── audits/             # Code audits and reviews
└── public/                 # Static assets (logos, images)
```

## Key Features

- **Dashboard** - Core routing surface with state-driven content
- **Learning Paths** - Interactive visualization of course progression
- **Course Catalog** - Browseable course library
- **Assessment Flow** - Simple assessment with personalized learning plan
- **Deep-linkable URLs** - Support query params for demo states

## Key Routes

- `/` - Homepage (dashboard view)
- `/learning-plans` - Personal learning plans
- `/learning-pathways` - Organisation-assigned pathways
- `/courses` - Course catalog
- `/assessment` - Skills assessment flow
- `/organisation` - Organisation-level dashboard
- `/action-required` - Items requiring attention

## Design System

- **Colors**: Navy (#12314E) primary, Lime (#B1FF5C) accent
- **Typography**: Bitter (headings), Inter (body)
- **Components**: shadcn/ui based components

## Deployment

This project is configured for Vercel deployment. Simply connect your GitHub repository to Vercel for automatic deployments.

## Logo Assets

Replace the placeholder logo files in `/public`:
- `logo.svg` - Full-color logo for light backgrounds
- `logo-white.svg` - White logo for dark backgrounds

