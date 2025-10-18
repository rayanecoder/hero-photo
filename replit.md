# HeroTransform - Superhero Photo Transformation SaaS

## Overview

HeroTransform is a SaaS landing page for an AI-powered photo transformation service that converts user photos into superhero characters. The application features a marketing-focused frontend showcasing the transformation capabilities, with a waitlist collection system for user registration before launch. Built with React, Express, and modern UI components, the platform emphasizes visual appeal and user engagement through a dark mode-first design aesthetic.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- **React 18** with TypeScript for type-safe component development
- **Vite** as the build tool and development server, providing fast HMR and optimized production builds
- **Wouter** for lightweight client-side routing (alternative to React Router)
- File-based organization with components separated by concern (pages, UI components, examples)

**UI Component System**
- **shadcn/ui** component library built on Radix UI primitives
- Customized with "new-york" style variant
- **Tailwind CSS** for utility-first styling with custom design tokens
- CSS variables-based theming system supporting light/dark modes
- Custom color palette focused on superhero aesthetic (electric blue primary, vibrant red accent, gold highlights)

**Typography Design**
- Primary heading font: 'Exo 2' (bold, futuristic superhero aesthetic)
- Body text font: 'Inter' (clean, modern readability)
- Google Fonts integration for web font delivery

**State Management**
- **TanStack Query (React Query)** for server state management and data fetching
- Custom query client with configured retry logic and cache behavior
- Form state managed through react-hook-form with Zod validation

**Component Structure**
- Landing page sections: Navbar, HeroSection, HowItWorks, TransformationGallery, SuperheroGrid, Features, Stats, WaitlistForm, Footer
- Reusable UI primitives in `/components/ui/` following shadcn conventions
- Example wrappers for component isolation and testing

### Backend Architecture

**Server Framework**
- **Express.js** with TypeScript for API server
- Middleware-based request processing
- Custom logging middleware tracking API response times and payloads
- Error handling with centralized error middleware

**Development/Production Split**
- Development: Vite middleware integration for HMR and asset serving
- Production: Static file serving from build output
- Environment-aware configuration through NODE_ENV

**API Design**
- RESTful endpoints under `/api` prefix
- Waitlist endpoint: `POST /api/waitlist` for email collection
- Admin endpoint: `GET /api/waitlist` for entry retrieval
- Zod schema validation on all inputs with friendly error messages

### Data Storage Solutions

**Database Layer**
- **Drizzle ORM** for type-safe database operations
- PostgreSQL as the target database (via Neon serverless connector)
- Schema-first approach with generated TypeScript types
- Migration support through drizzle-kit

**Database Schema**
- `users` table: id (UUID), username, password (for future authentication)
- `waitlist_entries` table: id (UUID), email (unique), created_at (timestamp)
- Automatic UUID generation using PostgreSQL's `gen_random_uuid()`

**Storage Abstraction**
- `IStorage` interface defining data access operations
- `MemStorage` in-memory implementation for development/testing
- Designed for easy swap to database implementation
- Email uniqueness validation at storage layer

### Authentication and Authorization

**Current State**
- No authentication implemented in current version
- User schema exists for future auth implementation
- Session management dependencies installed (connect-pg-simple)

**Future Architecture**
- Prepared for session-based authentication
- Password field in users table (ready for hashing implementation)
- Session store configuration for PostgreSQL

### External Dependencies

**Third-Party Services**
- **Nano Banana AI**: Mentioned as the AI transformation engine (integration pending)
- **Google Fonts**: Typography delivery for Exo 2 and Inter fonts

**Asset Management**
- Static assets stored in `/attached_assets/generated_images/`
- Before/after transformation examples for gallery display
- Hero section background imagery

**NPM Packages**
- **UI Framework**: @radix-ui/* components, lucide-react icons, react-icons for social media
- **Forms**: react-hook-form, @hookform/resolvers, zod for validation
- **Styling**: tailwindcss, class-variance-authority, clsx, tailwind-merge
- **Database**: drizzle-orm, drizzle-zod, @neondatabase/serverless
- **Date Handling**: date-fns for timestamp formatting
- **Development Tools**: tsx for TypeScript execution, esbuild for production builds

**Replit Integration**
- Custom Replit plugins for development experience (@replit/vite-plugin-*)
- Runtime error overlay
- Development banner
- Cartographer for code navigation

### Design System

**Color System**
- Dark mode primary (220 15% 8% deep slate background)
- Electric blue primary (220 90% 56%) for brand and CTAs
- Vibrant red accent (0 85% 60%) for action elements
- Gold highlights (45 95% 58%) for premium features
- Elevated surfaces using opacity-based overlays

**Interaction Patterns**
- Hover elevation effects (--elevate-1, --elevate-2)
- Active state feedback with deeper elevations
- Smooth scroll navigation for single-page experience
- Toast notifications for user feedback

**Responsive Strategy**
- Mobile-first breakpoint system (768px mobile breakpoint)
- Grid-based layouts with responsive columns (md:, lg: variants)
- Collapsible mobile navigation
- Touch-friendly button sizing