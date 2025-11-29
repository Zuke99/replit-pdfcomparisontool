# PDFComparisonTool Design Guidelines

## Design Approach

**Selected Framework:** Design System Approach - Drawing from Linear and Vercel's minimal SaaS aesthetic

**Rationale:** This is a utility-focused productivity tool where clarity, efficiency, and professional trustworthiness are paramount. The clean, function-first approach of Linear and Vercel perfectly matches the user's requirement for "modern, clean, minimal" design.

**Core Design Principles:**
1. Clarity over decoration - every element serves a purpose
2. Generous whitespace for breathing room and focus
3. Subtle, purposeful interactions - no distracting animations
4. Professional trust through restraint and polish

## Typography

**Font Stack:**
- Primary: Inter (via Google Fonts CDN) - all weights 400, 500, 600, 700
- Use system fonts as fallback

**Hierarchy:**
- Hero H1: text-5xl md:text-6xl lg:text-7xl, font-bold, tracking-tight
- Section H2: text-3xl md:text-4xl, font-bold
- Feature H3: text-xl md:text-2xl, font-semibold
- Body: text-base md:text-lg, font-normal
- Small/Caption: text-sm, font-medium

## Layout System

**Spacing Primitives:** Use Tailwind units of 1, 2, 4, 6, 8, 12, 16, 20, 24 for consistent rhythm

**Container Strategy:**
- Full-width sections with `max-w-7xl mx-auto px-4 md:px-6 lg:px-8`
- Text content: `max-w-3xl` for optimal readability
- Section padding: `py-16 md:py-24 lg:py-32` for generous vertical spacing

## Component Library

### Landing Page Structure

**Hero Section:**
- Full-width container with centered content
- Large hero image showing a clean mockup of PDF comparison in action (split-screen PDF preview with highlighted differences)
- Headline + subtext stacked vertically with 4-unit spacing
- CTA buttons in horizontal flex layout: primary (solid) + secondary (outline) with 4-unit gap
- Background: Subtle gradient or single neutral tone
- Buttons over image should have backdrop-blur-md bg-white/90 treatment

**How It Works (3 Steps):**
- Three-column grid on desktop (grid-cols-1 md:grid-cols-3)
- Each step: number badge, title, description
- Icons from Heroicons (outline style)
- Vertical layout on mobile

**Features Section:**
- Two-column alternating layout (image left/right switches per feature)
- Feature images: Show UI screenshots or illustrations of AI extraction, difference highlighting, export functionality
- Grid of feature cards as secondary approach: grid-cols-1 md:grid-cols-3

**Pricing Preview:**
- Three cards in grid-cols-1 md:grid-cols-3
- Center card (Pro) elevated with subtle shadow and border treatment
- Each card: plan name, price, feature list with checkmarks, CTA button

**Footer:**
- Four-column grid on desktop (grid-cols-2 md:grid-cols-4)
- Company info, Product links, Resources, Legal
- Newsletter signup with inline form (email input + button)
- Social icons (Heroicons)

### Pricing Page

**Toggle Component:**
- Monthly/Yearly switch centered above pricing cards
- Yearly shows "Save 20%" badge

**Pricing Cards:**
- Same three-column grid as preview
- Expanded feature lists
- Prominent "Recommended" badge on Pro tier
- Clear feature comparison hierarchy

### Dashboard

**Layout Structure:**
- Sidebar navigation: fixed left, w-64, full height
- Main content: ml-64 with full padding
- Sidebar links: hover states with subtle background, active state with accent border-left

**Top Bar:**
- Sticky header with "Upload PDF" primary button (top-right)
- Breadcrumb navigation (left)

**Comparison History:**
- Table layout with columns: Date, File Names, Status, Actions
- Hover row highlight
- Action buttons: View, Download, Delete (icon buttons)

### Comparison Result Page

**Side-by-Side Layout:**
- Two-column grid (grid-cols-1 lg:grid-cols-2) with gap-6
- PDF preview boxes with borders and subtle shadows
- Synchronized scroll (implementation detail)

**Difference Table:**
- Full-width below PDF previews
- Striped rows for readability
- Highlight differences with subtle background accent
- Columns: Spec Field, PDF 1 Value, PDF 2 Value, Difference

**Download Button:**
- Fixed bottom-right floating action button with shadow
- Or prominent centered button below table

## Reusable Components

**Button:**
- Variants: primary (filled), secondary (outline), ghost (text-only)
- Sizes: sm (px-3 py-1.5 text-sm), md (px-4 py-2 text-base), lg (px-6 py-3 text-lg)
- Rounded: rounded-lg
- Built-in hover/active states with smooth transitions

**Card:**
- Border with rounded-xl
- Padding: p-6 md:p-8
- Subtle shadow on hover for interactive cards

**Navbar:**
- Sticky top-0 with backdrop-blur
- Logo left, navigation center, CTA right
- Mobile: hamburger menu with slide-in drawer

## Images

**Hero Image:** 
Large, high-quality mockup showing the PDF comparison interface in action - split screen with two PDF documents side-by-side and highlighted differences between them. Clean, professional screenshot style. Place full-width or max-w-5xl centered below headline.

**Feature Images:**
- Screenshot of AI extraction interface highlighting text being pulled from PDF
- Visual of difference highlighting feature showing color-coded changes
- Export preview showing comparison table being downloaded

**Dashboard/Result Screenshots:**
Use actual UI screenshots once built for marketing materials.

## Visual Refinements

- Border radius: rounded-lg for cards/buttons, rounded-xl for major containers
- Shadows: Minimal usage - shadow-sm for subtle elevation, shadow-lg for modals/dropdowns
- Transitions: transition-all duration-200 for smooth micro-interactions
- Focus states: ring-2 ring-offset-2 for accessibility