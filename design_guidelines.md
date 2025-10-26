# Tria Glass-Style Contact Dashboard — Design Guidelines

## Design Philosophy
A minimal, Apple-inspired single-page application with clean, bright, and light aesthetics. The design emphasizes subtle glassmorphism effects with restrained animations and a sophisticated color palette that prioritizes clarity and elegance.

---

## Design Approach
**Reference-Based Approach**: Apple HIG (Human Interface Guidelines)
- Inspiration drawn from Apple's minimalist content-focused design language
- Emphasis on clarity, depth through translucency, and purposeful motion
- Clean hierarchy with generous whitespace and breathing room

---

## Core Design Elements

### A. Typography
**Font Family**: Inter or system sans-serif stack
- **Headings**: Font weight 600, neutral-800 color
- **Body Text**: Font weight 500, neutral-700 color
- **Secondary Text**: Font weight 500, neutral-500 color
- **Micro Copy**: Font weight 400, neutral-400 color, text-xs to text-sm

**Hierarchy**:
- App Title (Sidebar): text-lg, font-semibold
- Contact Names: font-medium, text-base, neutral-800
- Contact Details: text-sm, neutral-500
- Version/Meta: text-xs, neutral-400

---

### B. Color Palette
**Base Background**: Gradient from sky-50 to white (soft, airy feel)

**Glass Elements**:
- Background: white/40 opacity with backdrop-blur-xl
- Border: white/30 opacity
- Shadow: subtle `[0_8px_30px_rgb(0,0,0,0.04)]`

**Accent Color**: Sky-500 (primary actions, favorites, interactive elements)

**Neutral Scale**:
- Text primary: neutral-800
- Text secondary: neutral-700
- Text tertiary: neutral-500
- Placeholder/disabled: neutral-400

---

### C. Layout System
**Spacing Primitives**: Tailwind units of 2, 4, 6, and 8
- Component padding: p-4 to p-6
- Section spacing: gap-3 to gap-6
- Container margins: mx-4 to mx-auto

**Layout Structure**:
- **Sidebar**: Fixed left, w-56, hidden on mobile (md:flex)
- **Navbar**: Sticky top-0, full-width with horizontal flex layout
- **Main Content**: Left margin offset by sidebar width on desktop, centered on mobile
- **Contact Grid**: Responsive stack (1 column mobile, multi-column on md+)

**Responsive Breakpoints**:
- Mobile-first approach
- Sidebar appears at md breakpoint (768px)
- Contact cards scale from 1 column to 2-3 columns on larger screens

---

### D. Component Library

#### 1. Glass Container
**Visual Treatment**:
- Backdrop-blur: backdrop-blur-xl
- Background: bg-white/40
- Border: border border-white/30
- Border radius: rounded-2xl
- Shadow: shadow-[0_8px_30px_rgb(0,0,0,0.04)]
- Padding: p-6

**Usage**: Wraps all major content sections (contact list, modals, cards)

#### 2. Navbar
**Structure**:
- Sticky positioning at top
- Backdrop-blur-md bg-white/30
- Border-bottom: border-white/40
- Horizontal flex layout with space-between
- Contains search input (left) and Add Contact button (right)
- Padding: p-4

#### 3. Sidebar
**Structure**:
- Fixed positioning, full height
- Glass treatment with border-right
- Vertical flex with justify-between
- Logo/title at top, version at bottom
- Padding: p-6
- Hidden on mobile, visible from md breakpoint

#### 4. Contact Card
**Visual Design**:
- Glass container styling (backdrop-blur-xl, bg-white/40)
- Rounded-2xl corners
- Padding: p-4
- Horizontal flex layout (items-center, justify-between)
- Subtle hover scale: hover:scale-[1.01]
- Smooth transition: transition-transform

**Internal Structure**:
- Left: Avatar (w-10 h-10, rounded-full, border border-white/60) + Contact info vertical stack
- Right: Star icon (favorite indicator)

**Avatar**:
- 40px circular images
- Border with white/60 opacity for subtle depth
- Auto-generated via DiceBear API (initials style)

#### 5. Input Fields
**Search Input**:
- Background: bg-white/60
- Border: border-white/40
- Border radius: rounded-lg
- Padding: px-3 py-2
- Text size: text-sm
- Placeholder color: placeholder:text-neutral-400

**Form Inputs** (in modal):
- Similar styling to search
- Full width: w-full
- Labels: text-sm font-medium mb-1

#### 6. Buttons
**Primary Button** (Add Contact, Submit):
- Background: bg-sky-500
- Text: text-white
- Border radius: rounded-lg
- Padding: px-4 py-2
- Shadow: shadow with hover:shadow-lg
- Transition: transition-all for smooth hover

**Icon Buttons** (Star/Favorite):
- No background in default state
- Color toggle: sky-500 (active) vs neutral-400 (inactive)
- Cursor: cursor-pointer
- Size: responsive to context

#### 7. Modal (Contact Form)
**Overlay**:
- Fixed positioning, full viewport
- Background: bg-black/20 with backdrop-blur-sm
- Centered flex container

**Modal Content**:
- Glass container treatment
- Max width: max-w-md
- Padding: p-6
- Vertical form layout with gap-4

#### 8. Empty State
**Design**:
- Centered content with vertical flex
- Icon: large, neutral-300 color
- Text: neutral-400, text-sm
- Generous padding: py-12

#### 9. Loading State
**Skeleton Loader**:
- 1-second duration
- Pulse animation with Framer Motion
- Maintains layout structure of contact cards
- Background: bg-white/30

---

### E. Animations & Micro-interactions

**Framer Motion Transitions**:
- **Fade-in on mount**: opacity 0 to 1, duration 0.3s
- **Contact list stagger**: each card fades in with 0.05s delay
- **Scale on hover**: Contact cards scale to 1.01 on hover
- **Modal entrance**: scale from 0.95 to 1 with fade-in

**Interaction States**:
- Button hover: Increase shadow (shadow to shadow-lg)
- Favorite toggle: Instant color change (neutral-400 to sky-500)
- Input focus: Subtle ring (focus:ring-2 ring-sky-300)

**Performance Note**: Keep animations subtle and purposeful—no excessive motion

---

### F. Toast Notifications
**Positioning**: Top-center or top-right
**Style**: Align with glass aesthetic
- Backdrop-blur background
- Rounded corners
- Subtle shadow
- Auto-dismiss after 3 seconds

**Usage**:
- Contact added successfully
- Favorite toggled
- Error messages

---

## UX Patterns

### Search Behavior
- Real-time filtering as user types
- No submit button required
- Filters by contact name
- Shows all contacts when search is empty
- Keyboard shortcut: '/' focuses search input

### Add Contact Flow
1. Click "+ Add Contact" button in navbar
2. Modal appears with backdrop blur overlay
3. Form with name (required), email, phone fields
4. Avatar auto-generated from name (DiceBear API)
5. Submit adds contact + shows success toast
6. Modal closes automatically

### Favorite System
- Star icon on each contact card
- Click to toggle favorite status
- Visual feedback: sky-500 (favorited) vs neutral-400 (not favorited)
- No separate favorites view—visual indicator only

### Keyboard Shortcuts
- `/`: Focus search input
- `n`: Open Add Contact modal
- `Escape`: Close modal (if open)

---

## Responsive Considerations

**Mobile (<768px)**:
- Hide sidebar
- Single column contact list
- Full-width search and button in navbar
- Stack navbar items if needed
- Modal takes most of viewport

**Desktop (≥768px)**:
- Show sidebar with fixed positioning
- Offset main content by sidebar width
- Multi-column contact grid (2-3 columns)
- Horizontal navbar layout maintained

---

## Images
**No hero images** for this application—it's a utility-focused dashboard.

**Avatar Images**:
- Source: DiceBear API (https://api.dicebear.com/7.x/initials/svg?seed={name})
- Style: Initials-based generation
- Size: 40x40px circular
- Border: 1px white/60 for depth against glass backgrounds

---

## Visual Hierarchy Summary
1. **Primary**: Add Contact button (sky-500, prominent position)
2. **Secondary**: Contact names (medium weight, darker text)
3. **Tertiary**: Contact details (smaller, lighter text)
4. **Subtle**: Version info, placeholders (neutral-400)

**Depth Layers**:
- Background gradient (deepest)
- Glass containers (middle layer with blur)
- Interactive elements (topmost with shadows)