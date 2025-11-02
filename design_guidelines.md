# GlucoseMama GDM Tracking App - Design Guidelines

## Design Approach
Medical productivity app with maternal care aesthetics. Balance clinical precision with emotional support.

**Core Principles**: Trust & Clarity | Gentle Authority | Effortless Tracking | Empowering Insights

## Color System

```css
--primary: #5A47C7        /* Headers, primary actions */
--primary-dark: #3F369D   /* Depth/emphasis */
--accent-blue: #7FBBE6    /* Informational elements */
--accent-pink: #FF8AA3    /* Tagline pill, positive highlights */
--status-green: #339844   /* Within target */
--status-blue: #1976D2    /* Low glucose */
--status-orange: #E67E22  /* High glucose */
--text-muted: #8D8D8D     /* Secondary text/notes */
--surface-bg: #F5F7FA     /* Page backgrounds */
```

## Typography

**Font**: Inter or DM Sans (tabular figures for data tables)

**Scale**:
- App title: 28px bold
- Page headers: 24px bold
- Section headers: 18px semibold
- Card titles: 16px semibold
- Body: 15px regular
- Input labels: 13px medium
- Data values: 16px medium (glucose), 14px regular (meal/exercise)
- Helper text/timestamps: 12px regular
- Tagline: 11px uppercase tracking-wide

## Layout System

**Spacing**: Tailwind units (2, 4, 6, 8, 12, 16)
- Component padding: `p-4` to `p-6`
- Section spacing: `mb-6` to `mb-8`
- Form fields: `space-y-4`

**Containers**:
- Mobile: `max-w-md mx-auto` (448px)
- Desktop: `max-w-2xl mx-auto` (672px)
- Page padding: `px-4` mobile, `px-6` desktop

## Component Specifications

### Top Banner (Fixed, 140px)
- Gradient background (primary purple)
- Title "GlucoseMama" centered with heart icon
- Subtitle below (90% opacity)
- Pink pill tagline at bottom
- Subtle bottom shadow

### Bottom Navigation (Fixed, 68px)
- White background, top border
- 5 items: Dashboard, Add, Reports, Education, Menu
- Icons: 24px | Labels: 11px
- Active: primary purple | Inactive: muted gray

### Cards
- `rounded-2xl` (16px), `p-4`, white background, `shadow-sm`

### Input Fields
- Height: 48px | `rounded-xl` (12px)
- Border: 1.5px light gray (focus: primary purple)
- Padding: 12px horizontal
- Required indicator: asterisk in accent pink

### Buttons
- **Primary**: 48px height, `rounded-xl`, primary purple bg, white text
- **Secondary**: outlined purple border, purple text
- **Icon**: 40x40px circular
- Padding: 16px horizontal for text buttons

### Status Pills (Glucose)
- `rounded-full` (20px), `px-3 py-1`, 13px medium
- Colors: green/orange/blue bg with white text

### Tables (Reports)
**Structure**:
- Time columns: 80px fixed width (6:00, 8:00, 10:00, 12:00, 1/2PM, 4:00, 6:00, 8:00)
- Row headers: 100px fixed (Blood Sugar, Meal, Exercise)
- Cells: 80x60px, center-aligned

**Cell Styling**:
- Empty: light gray bg | Filled: white bg with border
- Glucose: color-coded pills | Meal: truncated text (click to expand)
- Exercise: icon + duration | Editable: pointer cursor, hover bg
- Active editing: primary purple border highlight

**Daily Notes**: Full-width card below table, light bg, 14px muted text

### History Lists
- White cards with 4px left border (status-colored)
- Layout: timestamp top-left, value center, edit icon top-right
- 1px dividers between cards

### Dashboard Stat Cards
- 3:2 aspect ratio
- Large number: 32px bold, status-colored
- Label: 13px medium, muted gray
- 20px icon top-left
- 5% opacity status color gradient background

### Education Cards
- 160px image height, rounded top
- Content: `p-4`
- Title: 16px semibold (2-line max)
- Description: 14px regular (3-line max), muted
- Category pill tag

## Page Layouts

### Welcome/Login
- Centered card on gradient background
- Logo/illustration: 200px height
- Stacked form fields (16px spacing)
- Full-width primary button
- "New user? Register" link at bottom

### Registration
- Multi-step progress indicator
- 1-2 questions per screen
- Back button in banner
- "Continue" button always visible at bottom

### Dashboard
- "Good morning, [Name]" greeting: 20px semibold
- Today's summary card (featured)
- 3-column stat grid (mobile: 2-column)
- Recent entries: last 5 activities
- Quick action Add buttons

### Add Entry Screens
- Back button to Dashboard
- Date/Time at top (pre-filled)
- Required fields clearly marked
- Tag selection: chip-style multi-select
- Notes: expandable text area
- Fixed bottom submit button (full-width, above nav)

### Reports
- Tab selector: Daily/Weekly/Monthly (horizontal pills)
- Date selector: prev/next arrows
- Horizontal scroll table, sticky headers
- Notes section below
- Export: floating action button or top-right menu

### Education
- Category filter tabs
- Card grid: 1-column mobile, 2-column tablet+
- External link icons

### Menu/Settings
- Profile summary card at top
- Grouped sections with dividers (Profile, Glucose Targets, Notifications, Data Export)
- Logout at bottom (subtle, secondary)

## Animations & Interactions

Minimal approach:
- Page transitions: fade/slide (300ms)
- Card taps: scale-down 0.98
- Form validation: shake on error
- Success: checkmark animation
- Loading: spinner or skeleton screens
- Table editing: smooth highlight transition

## Accessibility

- **Tap targets**: 44x44px minimum
- **Contrast**: WCAG AA (4.5:1 for text)
- **Status indicators**: icons + text, never color alone
- **Form labels**: always visible and associated
- **Error messages**: clear, specific, actionable
- **Glucose values**: number + status text, not just color

## Empty & Error States

- **Empty history**: illustration + "Start tracking today"
- **No reports**: "Log your first reading to see reports"
- **Form errors**: inline below field, red text with icon
- **Network errors**: toast notification at top
- **Success**: brief toast with checkmark

## Images

**Icons** (24px):
- Navigation: home, plus, chart, book, menu
- Activity: droplet (BGC), utensils (meal), running (exercise)
- Status: checkmark (target), warning (high/low)

**Welcome screen**: Maternal care illustration (pregnancy silhouette with heart), 240x200px

**Education thumbnails**: 16:9 warm-toned stock photos (healthy meals, exercise)

**Empty states**: Simple line-art illustrations (clipboard, calendar)

**No large hero images** - utility-focused data app.