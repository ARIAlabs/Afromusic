# Afromusic - Mobile Music Platform

## Overview

Afromusic is a mobile-first music discovery and collaboration platform focused on Afrobeat and African music. The application enables artists to upload and monetize tracks, fans to discover music, and producers to collaborate with artists. Key features include AI-powered music analysis, music video generation, real-time radio streaming, charts, crowdfunding, and tip-based monetization.

The platform follows a dark-theme, neon-accented design inspired by Spotify's music-first interface and African nightlife aesthetics, with a focus on immersive, touch-first mobile interactions.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React 18 with TypeScript, using Vite as the build tool and development server.

**Routing**: Wouter for lightweight client-side routing with page-based navigation (Home, Discover, Upload, Charts, Profile, Collaborate, Player, Onboarding).

**State Management**: TanStack Query (React Query) for server state management with custom query client configuration. Local state managed with React hooks.

**UI Component Library**: Radix UI primitives for accessible, unstyled components combined with custom styled components. Full shadcn/ui component system with extensive UI components (Accordion, Alert Dialog, Avatar, Badge, Button, Card, Carousel, Chart, Checkbox, Command, Dialog, Drawer, Dropdown Menu, Form, Input, Label, Progress, Select, Sheet, Slider, Switch, Tabs, Toast, Tooltip, etc.).

**Styling**: Tailwind CSS with custom design tokens and CSS variables for theming. Custom neon color palette (blue, pink, purple, green) for accents against dark backgrounds. Typography uses Inter for body text and Space Grotesk for display text.

**Design System**: Mobile-first approach with dark mode as the foundation, neon accent system, vertical scrolling patterns, and thumb-friendly navigation via bottom navigation bar.

### Backend Architecture

**Server Framework**: Express.js running on Node.js with TypeScript.

**API Design**: RESTful API with routes prefixed with `/api`. Currently minimal route implementation in place (server/routes.ts) with placeholder for CRUD operations.

**Storage Layer**: Abstracted storage interface (IStorage) with in-memory implementation (MemStorage) for development. Interface designed for easy swap to database-backed storage.

**Session Management**: Prepared for session-based authentication using connect-pg-simple for PostgreSQL session storage.

**Development Tools**: Custom Vite middleware integration for HMR and development server proxying. Runtime error overlay and dev banners in development mode.

### Data Model

**Database**: PostgreSQL configured via Drizzle ORM with schema-first approach.

**Core Entities**:
- **Users**: Artists, fans, and producers with profiles including bio, images, location, genres, social links, subscription tiers, follower counts, and label-ready status
- **Tracks**: Music uploads with metadata (title, genre, sub-genre, mood, tempo, visual theme), engagement metrics (plays, likes, tips), and monetization options (locked/unlocked)
- **Producers**: Extended user profiles for collaboration with specialty areas, pricing, ratings, reviews, and availability

**Schema Management**: Drizzle Kit for migrations with schema defined in TypeScript (shared/schema.ts). Zod integration for runtime validation.

### Key Architectural Decisions

**Monorepo Structure**: Single repository with client, server, and shared code. Path aliases (@/, @shared/) for clean imports. Client code in `client/src/`, server in `server/`, shared schemas in `shared/`.

**AI-First Philosophy**: System designed with AI capabilities as core features rather than add-ons. Planned integrations include genre/BPM/mood detection on upload, music video generation, weekly growth insights, fanbase recommendations, and producer matching.

**Monetization Strategy**: Multiple revenue streams built into data model - tipping, pay-to-unlock tracks, crowdfunding campaigns, paid fan clubs, and subscription tiers (Free, Pro, Label).

**Mobile-Optimized**: Bottom navigation for thumb-friendly interaction, card-based layouts for vertical scrolling, and touch-first gesture handling. Maximum viewport width constraints for mobile-first experience.

**Type Safety**: Full TypeScript implementation across client and server. Shared types between frontend and backend via shared schema definitions. Zod schemas for runtime validation derived from Drizzle schemas.

## External Dependencies

**Database**: PostgreSQL via Neon serverless driver (@neondatabase/serverless). Connection configured through DATABASE_URL environment variable.

**ORM**: Drizzle ORM for type-safe database operations with PostgreSQL dialect. Drizzle Kit for schema migrations.

**UI Framework**: Radix UI component primitives for accessible base components. Embla Carousel for hero carousels with autoplay support.

**Styling**: Tailwind CSS with PostCSS and Autoprefixer. Class Variance Authority (CVA) for component variant management. Clsx and tailwind-merge for conditional class composition.

**Fonts**: Google Fonts integration for Inter (body text) and Space Grotesk (display text).

**Development Tools**: 
- Replit-specific plugins for runtime error modals, cartographer, and dev banners
- TSX for TypeScript execution in development
- esbuild for production server bundling

**Form Handling**: React Hook Form with Hookform Resolvers for validation integration.

**Date Utilities**: date-fns for date formatting and manipulation.

**Query Management**: TanStack React Query for server state synchronization, caching, and data fetching.

**Session Store**: connect-pg-simple for PostgreSQL-backed session storage (configured but not yet implemented).

**Icons**: Lucide React for consistent icon set across the application.

**Media**: Planned integration with AI services for music video generation and cover art creation (not yet implemented).

**Audio Streaming**: HTML5 audio element for music playback and radio streaming. Placeholder implementation using external audio sources.

**Build Tools**: Vite for frontend bundling with React plugin, esbuild for server-side bundling in production.