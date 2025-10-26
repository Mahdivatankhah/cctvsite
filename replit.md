# Overview

This is a professional B2B CCTV and network security services website for "cctv.roozdar," built with a modern full-stack architecture. The application serves as a portfolio and contact platform for a security equipment and installation business, featuring Persian/Farsi language support with full RTL (right-to-left) layout capabilities.

The platform showcases portfolio categories (CCTV cameras, network equipment, access control systems), team members (manager and employees), and provides contact functionality for client engagement. The design emphasizes trust, credibility, and professional presentation following enterprise security industry standards.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture

**Framework & Build System**
- React 18 with TypeScript for type-safe component development
- Vite as the build tool and development server for fast HMR and optimized production builds
- Wouter for lightweight client-side routing (single-page application)

**UI Component System**
- Radix UI primitives for accessible, unstyled component foundations
- Shadcn/ui design system with "new-york" style variant
- Tailwind CSS for utility-first styling with custom design tokens
- Class Variance Authority (CVA) for component variant management

**State Management & Data Fetching**
- TanStack Query (React Query) for server state management, caching, and data synchronization
- Declarative data fetching with automatic background refetching disabled (staleTime: Infinity)
- Custom API client wrapper using native fetch API

**Design System**
- Persian/Farsi optimized typography using Vazir font family loaded from CDN
- RTL-first layout architecture
- Responsive grid system (mobile-first: 1 column → tablet: 2 columns → desktop: 3-4 columns)
- Custom color system using CSS variables for light/dark mode support
- Elevation system for hover/active states using opacity-based overlays

## Backend Architecture

**Server Framework**
- Express.js with TypeScript for API routes and static file serving
- ESM (ES Modules) throughout the codebase
- Custom middleware for request/response logging and JSON payload capture

**API Design Pattern**
- RESTful API endpoints following resource-based conventions:
  - `GET /api/portfolio` - List all portfolio categories
  - `GET /api/portfolio/:id` - Get single category
  - `POST /api/portfolio` - Create category
  - `PUT /api/portfolio/:id` - Update category
  - `DELETE /api/portfolio/:id` - Delete category
  - Similar patterns for `/api/manager` and `/api/employees`

**Data Validation**
- Zod schemas for runtime type validation on API inputs
- Drizzle-Zod integration to automatically generate validation schemas from database schemas
- Centralized error handling with appropriate HTTP status codes (400 for validation, 404 for not found, 500 for server errors)

**Development Tooling**
- Vite middleware mode integration for seamless client/server development
- Replit-specific plugins for error overlay and development banner
- Custom logging with formatted timestamps

## Data Storage Solutions

**Database Architecture**
- PostgreSQL as the primary relational database
- Neon serverless PostgreSQL for cloud-native database hosting (inferred from `@neondatabase/serverless` dependency)
- Drizzle ORM for type-safe database queries and schema management

**Schema Design**
Three main entities with consistent structure:
1. **portfolio_categories** - Service/product categories with name, description, and image
2. **manager** - Single manager profile with name, description, and image
3. **employees** - Team member profiles with name, description, and image

All tables use serial primary keys and text fields for content storage.

**Storage Abstraction**
- `IStorage` interface defining contract for data operations
- `MemStorage` implementation for in-memory development/testing with default seed data
- Separation of concerns enabling easy swap to database-backed implementation

**Migration Strategy**
- Drizzle Kit for schema migrations in `./migrations` directory
- Schema definitions in `shared/schema.ts` for cross-environment consistency

## External Dependencies

**Database Services**
- Neon Serverless PostgreSQL (connection via `DATABASE_URL` environment variable)
- Connection string required at build time for Drizzle configuration

**CDN Resources**
- jsDelivr CDN for Vazir font family (Persian typography)
- Static asset hosting under `/assets` route for generated images

**Third-Party Libraries**
- Radix UI component primitives (20+ component packages)
- React Hook Form with Hookform Resolvers for form state management
- Embla Carousel for image carousels
- Lucide React for icon system
- React Icons (specifically SiInstagram, SiTelegram, SiLinkedin for social media)
- date-fns for date manipulation utilities

**Build Dependencies**
- esbuild for server-side bundling (production builds)
- PostCSS with Autoprefixer for CSS processing
- TSX for TypeScript execution in development

**Development Tools**
- Replit-specific Vite plugins for enhanced development experience
- Custom Vite configuration with path aliasing (@, @shared, @assets)

**Asset Management**
- Images stored in `attached_assets/` directory
- Generated placeholder images for portfolio items and team members
- Static file serving via Express middleware