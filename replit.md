# Tria Contact Dashboard

## Overview

Tria Contact Dashboard is a minimal, Apple-inspired single-page application for managing contacts. The application features a clean, bright interface with glassmorphism design elements, built following Apple's Human Interface Guidelines. Users can view, search, add, and favorite contacts with data persisted in localStorage.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- React with TypeScript using Vite as the build tool and development server
- Single-page application (SPA) architecture with client-side routing via Wouter
- Component-based architecture following the composition pattern

**UI Component Library**
- shadcn/ui component system based on Radix UI primitives
- Tailwind CSS for styling with custom design tokens
- Framer Motion for animations and transitions
- React Hook Form with Zod for form validation

**Design System**
- Apple-inspired minimal aesthetics with glassmorphism effects
- Custom Tailwind configuration with HSL-based color system
- Neutral color palette (sky-50 to neutral-800) with sky-500 as primary accent
- Typography using Inter/system sans-serif stack
- Glass effect components using backdrop-blur and opacity overlays

**State Management**
- Context API with useReducer for global contact state management
- TanStack Query (React Query) for server state management and caching
- Local state with React hooks for component-level state

**Data Persistence**
- localStorage as the primary data store
- Fake API layer simulating async operations with artificial delays
- Automatic seeding with demo contacts on first load
- Contact schema validation using Zod

### Backend Architecture

**Server Framework**
- Express.js server with TypeScript
- Vite integration for HMR (Hot Module Replacement) in development
- Static file serving in production

**API Design**
- RESTful API structure with `/api` prefix routing
- Currently using in-memory storage (MemStorage) with interface-based design
- Prepared for database integration via IStorage interface

**Middleware**
- JSON body parsing with raw body preservation
- Request logging middleware for API endpoints
- Error handling and response transformation

### Data Storage Solutions

**Current Implementation**
- In-memory storage using Map data structures
- Interface-based storage abstraction (IStorage) enabling easy swapping
- localStorage on client-side for contact persistence

**Database Readiness**
- Drizzle ORM configured for PostgreSQL
- Schema definitions in shared directory for type safety
- Migration system set up via drizzle-kit
- Connection prepared for Neon Database serverless PostgreSQL

**Schema Design**
- Contact entity with fields: id, name, email, phone, avatar, favorite
- Zod schemas for runtime validation
- Type inference from Zod schemas for TypeScript types
- Insert schemas (omitting generated fields like id)

### External Dependencies

**UI Component Libraries**
- @radix-ui/* primitives for accessible, unstyled components
- Lucide React for icon system
- Framer Motion for animation and gesture handling
- cmdk for command palette functionality

**Form Management**
- React Hook Form for form state and validation
- @hookform/resolvers for Zod schema integration
- Zod for schema definition and validation

**Database & ORM**
- Drizzle ORM for type-safe database queries
- @neondatabase/serverless for PostgreSQL connection
- drizzle-kit for migrations and schema management
- connect-pg-simple for PostgreSQL session storage

**Development Tools**
- Vite with React plugin for fast development
- @replit/vite-plugin-* for Replit-specific development features
- tsx for TypeScript execution in development
- esbuild for production builds

**Styling**
- Tailwind CSS for utility-first styling
- PostCSS with Autoprefixer
- class-variance-authority for variant-based component styling
- clsx and tailwind-merge for conditional class management

**Utilities**
- date-fns for date manipulation
- nanoid for unique ID generation
- wouter for lightweight client-side routing

### Key Architectural Decisions

**Fake API Layer**
- Simulates async behavior to make localStorage feel like a real backend
- Provides consistent interface for future backend integration
- 400ms artificial delay for realistic UX

**Interface-Based Storage**
- IStorage interface allows swapping between MemStorage and database implementations
- Enables testing with mock implementations
- Facilitates migration from localStorage to PostgreSQL without frontend changes

**Shared Schema Directory**
- Type definitions and validation schemas shared between client and server
- Single source of truth for data structures
- Ensures type safety across the full stack

**Component Organization**
- UI components in shadcn pattern (components/ui)
- Feature components grouped by domain (components/contacts, components/layout)
- Reusable hooks in dedicated hooks directory
- Clear separation between presentation and business logic

**Keyboard Shortcuts**
- "/" to focus search input
- "n" to open add contact modal
- ESC to close modal
- Enhances UX following desktop application patterns