# Afromusic Mobile App - Design Guidelines

## Design Approach: Reference-Based with Custom Identity

Drawing inspiration from **Spotify's** music-first interface and **Dribbble's** creative showcase aesthetic, combined with Afrobeat's vibrant cultural energy. This is an experience-focused platform where visual appeal drives engagement and discovery.

---

## Core Design Principles

1. **Immersive Dark Experience** - Dark theme as foundation with strategic neon highlights for energy and cultural vibrancy
2. **Rhythm & Flow** - Vertical scrolling patterns that mirror musical beats with strategic pauses
3. **Cultural Authenticity** - Neon accents inspired by African nightlife, neon signage, and festival energy
4. **Touch-First Interaction** - All elements designed for thumb-friendly mobile navigation

---

## Color Palette

### Dark Mode Foundation
- **Background Primary**: 15 8% 8% (Deep charcoal, almost black)
- **Background Secondary**: 15 10% 12% (Slightly lighter for cards/surfaces)
- **Background Elevated**: 15 12% 16% (Frosted glass surfaces)

### Neon Accent System
- **Electric Blue**: 195 100% 50% (Primary CTAs, active states)
- **Neon Pink**: 330 100% 60% (Highlights, notifications, tips)
- **Vibrant Purple**: 270 100% 65% (Premium features, badges)
- **Neon Green**: 150 100% 45% (Success states, growth metrics)

### Text & Content
- **Text Primary**: 0 0% 95% (Headers, important info)
- **Text Secondary**: 0 0% 70% (Body text, descriptions)
- **Text Muted**: 0 0% 50% (Metadata, timestamps)

---

## Typography

**Primary Font**: 'Inter' via Google Fonts (clean, modern readability)
**Display Font**: 'Clash Display' or 'Space Grotesk' for bold headlines and artist names

### Type Scale
- **Hero/Display**: text-4xl to text-5xl, font-bold (Artist names, page titles)
- **Headings**: text-2xl to text-3xl, font-semibold (Section headers)
- **Body**: text-base to text-lg, font-normal (Descriptions, bios)
- **Metadata**: text-sm to text-xs, font-medium (Stats, tags, timestamps)

---

## Layout System

### Spacing Primitives
Use Tailwind units: **2, 4, 6, 8, 12, 16** for consistent rhythm
- Micro spacing (between elements): p-2, gap-2
- Component spacing: p-4, p-6, gap-4
- Section spacing: py-8, py-12, py-16
- Container padding: px-4 (mobile), px-6 (larger devices)

### Grid System
- Single column for mobile-first design
- Max container width: max-w-md (448px) for optimal mobile experience
- Card layouts: Full-width with rounded-2xl corners

---

## Component Library

### Navigation
**Frosted Bottom Navigation Bar**
- Fixed bottom position with backdrop-blur-xl and bg-black/40
- 5 icon navigation: Home, Discover, Upload (center, elevated), Charts, Profile
- Icons: 24px with neon glow on active state (drop-shadow-[0_0_8px_currentColor])
- Active indicator: Neon blue underline or filled icon state

### Music Cards
**Track Cards**: Rounded-2xl with album artwork, artist name, play count, neon border on hover
**Artist Cards**: Circular profile image with neon ring, gradient overlay on banner, genre tags with neon backgrounds

### Buttons & CTAs
- **Primary**: Neon blue background with glow effect (shadow-[0_0_20px_rgba(0,200,255,0.5)])
- **Secondary**: Outline with neon pink border, transparent background
- **Icon Buttons**: Ghost style with neon glow on hover
- All buttons: rounded-full, py-3 px-6, font-semibold

### Forms & Inputs
**Upload Interface**: Drag-and-drop zone with dashed neon border, file format icons
**Text Inputs**: Dark background (bg-white/5), neon blue focus ring, rounded-lg
**Tags/Pills**: Rounded-full chips with neon borders for genres, moods, locations

### Data Displays
**Charts & Leaderboards**: Gradient overlays, neon progress bars, animated count-up numbers
**Stats Dashboard**: Grid of cards with large numbers, neon accent icons, trend indicators
**Profile Metrics**: Horizontal stat bars with neon fill, icon + number + label

### Content Sections

**Onboarding Flow**
- Full-screen slides with gradient backgrounds (dark to neon accents)
- Large illustrative icons with neon glow
- Progress dots with neon active state
- Role selection cards with neon border on selection

**Music Upload**
- Centered upload zone with neon dashed border
- AI tagging interface: Tag chips appear with slide-in animation
- Visual theme selector: Grid of color/pattern swatches with neon highlights
- Waveform visualization in neon blue

**Artist Profile**
- Hero banner with gradient overlay (dark to transparent)
- Circular profile image with double neon ring (outer: pink, inner: blue)
- Bio section with expandable text, AI-generated badge with purple glow
- Genre/mood tags as neon pills below bio
- Social links as icon row with neon hover states

**Discovery Tab**
- Sticky filter bar with horizontal scroll of tag chips
- Masonry grid of artist/track cards
- Infinite scroll with skeleton loaders (pulsing neon edges)

**Collaboration Marketplace**
- Producer cards with profile image, specialty tags, price range, rating stars (neon gold)
- Filter sidebar: Price slider with neon thumb, genre checkboxes, location dropdown
- Match indicator: Percentage badge with gradient fill (green to pink)

**Monetization Features**
- Tip jar: Animated coin drop with neon trail
- Locked content: Overlay with frosted glass and unlock button (neon pink)
- Crowdfunding: Progress bar with neon fill, supporter avatars in neon rings

**Admin Dashboard**
- Data tables with alternating row colors (subtle neon tint)
- "Label Ready" badge toggle with neon green active state
- Analytics graphs with neon line charts
- Artist cards with quick action buttons (neon outlines)

### Overlays & Modals
- Frosted glass background with backdrop-blur-2xl
- Neon border (1px solid with blur)
- Slide-up animation for mobile
- Close button with neon pink on hover

---

## Visual Effects & Animations

### Neon Glow Effects
- CTAs: box-shadow with neon color at 30% opacity, 20px blur
- Active states: Increase glow spread to 30px
- Icons: drop-shadow filter with neon color

### Micro-interactions
- Button press: Scale down to 0.95 with duration-100
- Card hover: Lift with shadow-2xl and neon border fade-in
- Tag selection: Background fill with neon color + scale pulse
- Music play: Waveform animation with neon bars

### Transitions (Use Sparingly)
- Page transitions: Fade with duration-200
- Content loading: Skeleton screens with subtle shimmer (neon tint)
- Upload progress: Animated neon progress bar

---

## Images

**Profile & Content Images**
- Artist profile banners: 16:9 ratio, gradient overlay (dark bottom)
- Album artwork: Square 1:1, rounded-xl corners
- Producer showcase: Circular profile images
- Background patterns: Subtle African-inspired geometric patterns in dark tones with neon outlines

**Hero Sections**
- Onboarding screens: Abstract neon geometric illustrations
- Empty states: Neon line art illustrations with playful messaging

---

## Accessibility & UX

- Minimum touch target: 44px × 44px for all interactive elements
- Neon colors meet WCAG AA contrast on dark backgrounds
- Focus indicators: Neon blue outline (2px solid) on keyboard navigation
- Loading states: Skeleton screens with neon shimmer
- Error states: Neon red borders with clear messaging
- Success states: Neon green checkmarks with subtle glow