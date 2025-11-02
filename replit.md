# GlucoseMama - Gestational Diabetes Management App

## Overview

GlucoseMama is a comprehensive gestational diabetes (GDM) tracking and educational application designed to help pregnant women manage their condition with confidence. The app provides tools for tracking glucose readings, meals, exercise, and daily notes, while offering educational resources and personalized insights. It combines clinical precision with maternal care aesthetics to create an empowering, user-friendly experience.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React 18 with TypeScript, built using Vite as the build tool and development server.

**Routing**: The application uses `wouter` for client-side routing, providing a lightweight alternative to React Router. Protected routes redirect unauthenticated users to the welcome page.

**State Management**: The application uses React Query (`@tanstack/react-query`) for server state management and caching. Local state is managed through React hooks and a custom localStorage abstraction layer.

**UI Component Library**: The application implements shadcn/ui components (Radix UI primitives with Tailwind CSS styling) following the "new-york" style variant. Components are modular and reusable, stored in `client/src/components/ui/`.

**Styling Approach**: Tailwind CSS with custom design tokens defined in CSS variables. The design system includes specific color schemes for medical contexts (status colors for glucose levels), maternal care aesthetics (purple/pink/blue palette), and accessibility considerations.

**Design System**: A comprehensive design guideline exists (`design_guidelines.md`) specifying typography (Inter/DM Sans fonts), color palette (purple primary, blue/pink accents, status-coded glucose colors), spacing system (Tailwind units), and component specifications. The design balances clinical precision with emotional support.

**Client-Side Data Storage**: All user data is stored in browser localStorage through a custom abstraction (`client/src/lib/localStorage.ts`). This includes user profiles, glucose entries, meal logs, exercise records, daily notes, and customizable glucose targets. Data persistence is entirely client-side with no backend database currently implemented.

### Backend Architecture

**Server Framework**: Express.js running on Node.js with TypeScript.

**API Structure**: The server is configured to register routes with an `/api` prefix. Currently, the routes file (`server/routes.ts`) is a skeleton awaiting implementation - no actual API endpoints are defined yet.

**Storage Interface**: An abstract storage interface (`IStorage`) is defined with methods for CRUD operations on users. The current implementation uses in-memory storage (`MemStorage` class) with no persistence. This is designed to be replaced with a database-backed implementation.

**Development Setup**: The application uses Vite in middleware mode during development, allowing the Express server to handle API routes while Vite handles HMR and asset serving. In production, Vite builds static assets that are served by Express.

**Session Management**: The package.json includes `connect-pg-simple` for session storage, suggesting planned PostgreSQL session management, though not currently implemented.

### Data Storage Solutions

**Current Implementation**: All data is stored client-side in browser localStorage through a custom wrapper (`localStorage.ts`). This provides offline-first functionality but limits data portability and multi-device access.

**Planned Database**: The application is configured to use PostgreSQL with Drizzle ORM. Configuration exists in `drizzle.config.ts` pointing to a `DATABASE_URL` environment variable. A basic user schema is defined in `shared/schema.ts` using Drizzle's PostgreSQL dialect and Zod for validation.

**ORM Choice**: Drizzle ORM was chosen for its TypeScript-first approach and SQL-like query builder. The configuration uses PostgreSQL as the dialect, with migrations stored in the `./migrations` directory.

**Schema Validation**: Drizzle-Zod integration provides runtime validation of database schemas, ensuring type safety between database layer and application logic.

### Authentication and Authorization

**Current State**: Authentication is rudimentary - user credentials (email/password) are stored in localStorage and validated client-side. A simple boolean flag determines login state.

**Protected Routes**: The application implements route protection through a `ProtectedRoute` component that checks localStorage for login status and redirects to the welcome page if not authenticated.

**Planned Implementation**: The infrastructure suggests planned session-based authentication (connect-pg-simple for session storage) with PostgreSQL-backed user management. The user schema includes username and hashed password fields, indicating intention for proper authentication.

### External Dependencies

**UI Components**: 
- Radix UI suite (`@radix-ui/*`) for accessible, unstyled component primitives
- shadcn/ui component patterns built on top of Radix
- Lucide React for iconography

**Database & ORM**:
- `@neondatabase/serverless` for PostgreSQL connection (Neon-specific driver)
- `drizzle-orm` for type-safe database operations
- `drizzle-zod` for schema validation

**Form Management**:
- React Hook Form (via `@hookform/resolvers`)
- Zod for form validation schemas

**Date Handling**:
- `date-fns` for date manipulation and formatting

**Styling**:
- Tailwind CSS with PostCSS
- `class-variance-authority` (cva) for component variant management
- `clsx` and `tailwind-merge` for conditional class composition

**Development Tools**:
- Replit-specific plugins for development banner, error overlay, and cartographer
- ESBuild for server bundling in production
- TSX for TypeScript execution in development

**Unique Dependencies**:
- `cmdk` for command palette functionality
- `embla-carousel-react` for carousel components
- `vaul` for drawer/bottom sheet components
- `input-otp` for OTP input fields
- `react-day-picker` for calendar/date picker functionality

**Assets**: The application includes generated images (maternal care illustrations) stored in an `attached_assets` directory, referenced through Vite aliases.