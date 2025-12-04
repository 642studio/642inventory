# 642 Inventory - Design Guidelines

## Design Approach
**System Selected:** Design System Approach combining Linear's minimalist productivity aesthetic with modern SaaS dashboard patterns (Notion, Asana)

**Rationale:** This is a utility-focused inventory management tool where efficiency, data clarity, and quick task completion are paramount. The design should emphasize functionality while maintaining a clean, professional appearance suitable for a creative studio.

---

## Core Design Elements

### A. Typography
- **Primary Font:** Inter (via Google Fonts CDN)
- **Hierarchy:**
  - Page titles: text-2xl font-semibold
  - Section headers: text-lg font-medium
  - Labels: text-sm font-medium uppercase tracking-wide
  - Body text: text-base
  - Table content: text-sm
  - Helper text: text-xs

### B. Layout System
**Spacing Primitives:** Use Tailwind units of 2, 4, 6, 8, 12, 16
- Component padding: p-4 or p-6
- Section spacing: space-y-6 or space-y-8
- Card gaps: gap-4
- Form field spacing: space-y-4

**Grid Structure:**
- Dashboard: Two-column layout (md:grid-cols-2) for metrics/stats
- Main content: Single column max-w-7xl centered
- Tables: Full-width with horizontal scroll on mobile

---

## C. Component Library

### Navigation
- **Top Bar:** Fixed header with app logo/name, search bar, and user/settings icon
- **Sidebar:** Collapsible left sidebar (Desktop: w-64, Mobile: slide-over drawer)
  - Navigation items: Dashboard, Boxes, Items, Movements, Add New
- Height: h-16 for top bar
- Spacing: px-6 for horizontal padding

### Dashboard Layout
- **Stats Cards:** Grid of 4 cards showing key metrics (Total Boxes, Total Items, Checked Out, Recent Activity)
  - Card structure: rounded-lg border with p-6
  - Icon + Label + Large Number layout
  - Use Heroicons for icons

- **Quick Actions:** Prominent action buttons for "Add Box" and "Add Item"
  - Button size: px-6 py-3 with rounded-md
  - Primary actions use solid backgrounds

### Forms
- **Add Box/Item Forms:** Card-based layout (max-w-2xl)
  - Input fields: Full-width with border, rounded-md, px-4 py-2.5
  - Label positioning: Above input with mb-2
  - Field spacing: space-y-4
  - Submit button: Full-width on mobile, inline on desktop

- **Form Sections:** Group related fields with subtle borders or spacing
  - Use fieldset/legend semantically

### Data Tables
- **Box/Item Tables:** Responsive tables with:
  - Header: Sticky top with font-medium
  - Row height: py-4
  - Borders: Border between rows (border-b)
  - Hover states: Subtle background change on row hover
  - Actions column: Right-aligned with icon buttons
  
- **Table Columns:**
  - ID (monospace font for readability)
  - Name
  - Category (badge/pill styling)
  - Status/Condition
  - Actions (View, Edit, QR, Check-in/out)

### Cards & Containers
- **Standard Card:** rounded-lg border with shadow-sm, p-6
- **Compact Card:** p-4 for tighter spaces
- **Elevated Card:** Add shadow-md for important content

### QR Code Display
- **QR Preview Modal:** Centered modal with:
  - QR code centered at 256x256px
  - Item/Box name above
  - Download/Print buttons below
  - Modal backdrop: Semi-transparent overlay

### Badges & Status Indicators
- **Category Badges:** Small rounded pills (px-2.5 py-0.5 rounded-full text-xs font-medium)
- **Status Indicators:** 
  - Available: Success state
  - Checked Out: Warning state
  - Different categories: Use semantic grouping without specific styling

### Buttons
- **Primary Actions:** Solid background, medium weight font, px-4 py-2 rounded-md
- **Secondary Actions:** Border style, transparent background
- **Icon Buttons:** Square (h-10 w-10) for table actions
- **Sizes:** sm (px-3 py-1.5 text-sm), md (default), lg (px-6 py-3)

### Icons
**Library:** Heroicons (via CDN)
- Navigation icons: 24px
- Table action icons: 20px  
- Card/stat icons: 28px
- Form field icons: 20px

### Search & Filters
- **Search Bar:** Full-width input with search icon, rounded-md border
- **Filter Dropdowns:** Inline with search, max 2-3 visible filters
- **Active Filters:** Show as dismissible chips below search bar

---

## D. Layout Patterns

### Page Structure
```
[Top Navigation Bar - h-16]
[Sidebar (Desktop) | Main Content Area]
  └─ [Page Header with title + actions]
  └─ [Content Cards/Tables with consistent spacing]
```

### Responsive Breakpoints
- Mobile: Stack all elements vertically
- Tablet (md): Show 2-column grids, expand tables
- Desktop (lg): Full sidebar + multi-column layouts

### Dashboard Specific
- Stats grid: 1 column mobile, 2 columns tablet, 4 columns desktop
- Recent activity feed below stats
- Quick action buttons prominently placed in top-right of dashboard

---

## E. Animations
**Minimal Approach:**
- Table row hover: Smooth background transition (150ms)
- Modal open/close: Fade and scale (200ms)
- Sidebar toggle: Slide animation (250ms)
- Button interactions: Built-in browser defaults only

---

## Images
**No hero images needed.** This is a functional application dashboard.

**Icon Usage:**
- Use Heroicons throughout for consistency
- Category-specific icons for boxes/items (cable icon, tool icon, etc.)
- Status indicators use simple dot/circle shapes

---

## Key Principles
1. **Clarity over decoration** - Every element serves a functional purpose
2. **Rapid task completion** - Forms and actions are immediately accessible
3. **Data density without clutter** - Tables show maximum info while remaining scannable
4. **Professional minimalism** - Clean aesthetic suitable for a creative studio environment