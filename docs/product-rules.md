## Global Product Rules

### Assignment Model

- **Pathways are always organisation-assigned.**
  - Learners do **not** self-enrol on pathways.
  - A pathway being visible does not imply the learner can start it themselves.
  - States for a (user, pathway) assignment are: **Enrolled → In Progress → Completed**.
    - **Enrolled**: Assigned to the user but not yet started (no `lastAccessedAt` or `startedAt`)
    - **In Progress**: User has started the pathway (has `lastAccessedAt` or `startedAt`)
    - **Completed**: Pathway has been fully completed
  - Companies can include standard individual assessments within pathways they assign, but cannot create custom assessments.
- **Learning Plans:**
  - **Personal learning plans** (`type: "assessment-driven"`): Created when an individual takes a personal assessment. Always contains exactly 10 resources.
  - States for learning plans: **Enrolled → In Progress → Completed**.
    - **Enrolled**: Plan exists but user hasn't accessed it yet (no `lastAccessedAt`)
    - **In Progress**: User has accessed the plan and started resources (has `lastAccessedAt`)
    - **Completed**: All resources in the plan have been completed
  - **Company assessments produce scores and recommendations, not learning plans.** Company assessment results are used to track company-level progress and inform company-level insights.
  - **Organisations cannot manually assign learning plans to individuals.** If a company wants to set learning objectives for employees, they use pathways instead.

### Route Responsibilities

- **`/learning-pathways`**
  - Acts as **"My Learning Pathways"**.
  - Shows only pathways that are assigned to the current user (In Progress / Enrolled).
  - No catalogue-style "browse everything and self-start" behaviour.

- **Company assessments**
  - Produce scores and recommendations, not learning plans.
  - Used to track company-level progress and inform company-level insights.
  - Results are displayed in the organisation view dashboard.

- **Homepage (`/`)**
  - Shows all learning (pathways and learning plans) split into two sections:
    - **Continue Learning**: In-progress pathways and in-progress learning plans (those with `lastAccessedAt`)
    - **New Assignments**: Enrolled pathways and enrolled learning plans (those without `lastAccessedAt` - assigned/created but not yet started)
  - Learning plans shown are personal learning plans (assessment-driven) for the current user.
  - **Terminology**: Use "Enrolled" consistently for both pathways and learning plans to mean assigned/created but not yet started.

### Iconography Rules

- **Headings and labels**
  - Page titles, section headings, tab labels, and subtitles should **never** include icons next to the text.
  - Example: "Continue Learning", "New Assignments", "Completed" appear as text-only headings.
  - **Page headers must never include icons** - icons are only for item-level content (pathways, learning plans in cards/lists).

- **Item-level icons**
  - Only **pathways** and **learning plans** have persistent icons, and only next to their **item titles**, not headings.
  - **Pathway icon**: `Route` (represents a learning pathway).
  - **Learning plan icon**: `ClipboardList` (represents a learning plan).
  - These icons are used consistently wherever an individual pathway or learning plan title is shown (cards, lists, detail summaries).

- **Navigation icons**
  - The main navigation uses its own icon set:
    - Assigned Learning: `Target`
    - Personal Learning: `User`
    - Events: `Calendar`
    - Carbon: `Leaf`
    - My Learning Info: `BarChart3`
  - **Do not reuse** these nav icons as the canonical icons for pathways or learning plans.

### Pathway and Resource Structure

- **Pathway (1) : Resource (n)** - A pathway contains multiple resources
- **A series of resources are the steps** - Resources are ordered steps in a pathway
- **A resource can be ONE type**: `text`, `video`, `pdf`, `weblink` (opens external site), or `e-learning module`
- Each resource has its own resource type (`Resource.resourceType`)
- A pathway can contain resources of different types (e.g., a video resource, followed by a text resource, followed by an e-learning module resource)

### Sequential vs Non-Sequential Learning

- **Pathways are SEQUENTIAL** (like Moodle's "All in order"):
  - Resources must be completed in order
  - Next resource is locked until previous resource is completed
  - Sequential navigation enforced (Previous/Next buttons)
  - Progress tracking shows position in sequence
  - Supports prerequisites between resources
  - Visual indicators show locked/unlocked/completed states
  
- **Learning Plans are NON-SEQUENTIAL** (like Moodle's "All in any order"):
  - Resources can be completed in any order
  - All resources are unlocked from the start
  - Free navigation - learners choose their own path
  - Progress tracking shows overall completion percentage
  - No prerequisites or locking
  - Collection/library metaphor - check off items as completed

### Typography & Heading Rules

- **Page Headers (Main List Pages)**
  - **Size**: `text-5xl`
  - **Font**: `font-heading`
  - **Weight**: `font-bold`
  - **No icons** - text only
  - **Subtitle**: `text-xl text-muted-foreground` (optional, appears below main heading)
  - **Spacing**: `mb-4` for heading, `mb-8` for header section
  - Examples: `/learning-plans`, `/learning-pathways`, `/courses`

- **Detail Page Headers**
  - **Size**: `text-4xl`
  - **Font**: `font-heading`
  - **Weight**: `font-bold`
  - **No icons** - text only
  - **Subtitle**: `text-lg text-muted-foreground` (optional)
  - **Spacing**: `mb-4` for heading
  - Examples: `/plan/[id]`, `/courses/[slug]`, `/learning-pathways/[slug]`

- **Section Headings (Within Pages)**
  - **Size**: `text-3xl`
  - **Font**: `font-heading`
  - **Weight**: `font-bold` or `font-semibold`
  - **No icons** - text only
  - Examples: "Continue Learning", "New Assignments", "Learning Info"

- **Consistency Requirements**
  - All page headers must use the same pattern: heading size, font, weight, and spacing
  - Never mix heading sizes for the same level of content
  - Icons are **never** used in page headers or section headings

### Page Layout Standards

- **Standard Page Structure - Use PageLayout Component**
  
  All pages MUST use the `PageLayout` component for consistent structure:
  
  ```tsx
  import { PageLayout, PageHeader } from "@/components/layout/page-layout";
  
  export default function MyPage() {
    return (
      <PageLayout showBreadcrumbs maxWidth="7xl">
        <PageHeader title="Page Title" subtitle="Subtitle" />
        {/* Content */}
      </PageLayout>
    );
  }
  ```

- **PageLayout Component Props**
  - `showBreadcrumbs?: boolean` - Default: `true`. Set to `false` for homepage or pages without breadcrumbs
  - `maxWidth?: "7xl" | "4xl" | "2xl"` - Default: `"7xl"`. Use `"4xl"` for detail pages, `"2xl"` for narrow content

- **PageHeader Component Props**
  - `title: string` - The page heading (required)
  - `subtitle?: string` - Optional subtitle text
  - `size?: "5xl" | "4xl"` - Default: `"5xl"`. Use `"4xl"` for detail pages

- **Container Padding Standards**
  - All pages use `container py-12 px-4` (handled by PageLayout)
  - Breadcrumb strip: `container px-6 py-2 max-w-7xl leading-[5px]` (handled by PageLayout)

- **Special Cases**
  - **Homepage (`/`)**: Uses `PageLayout` with `showBreadcrumbs={false}` and `RequiredLearningView` component
  - **Learn page**: Uses custom sidebar layout (intentionally different)
  - **Organisation pages**: Use `PageLayout` with `showBreadcrumbs={false}` (no breadcrumbs in org view)

### Content & Copy Principles

- Be explicit when learning is **organisation-assigned**:
  - Use phrases like “assigned to you by your organisation”.
  - Avoid language that suggests free choice for pathways (e.g. “pick any pathway”).
- Personal learning copy should emphasise:
  - Assessment-driven plans.
  - Browsing **courses** and building your own journey, not self-assigning org pathways.
  Tone of voice

Brand voice strongly affects how our audience feels about us. It’s important to have consistency across the language we use to 
ensure we send the right message.
Our voice is
• Confident but not presumptuous
• Smart but not intellectual
• Informal but not colloquial
• Helpful but not spammy
• Expert but not exclusive
Tips
• Use active voice. Avoid passive voice. e.g. “Sue changed the tyre” instead of “the tyre was changed by Sue”
• Avoid slang and jargon. Write in plain English. Be specific. Avoid vague language.
• Use positive language rather than negative language. Detect negative language by looking for words like 
“can’t”, “don’t”, etc.
• Write in person-first perspective – e.g. “Do we want to do that?” “I think so.


