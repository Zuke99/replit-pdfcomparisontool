# PDFComparisonTool

## Overview

PDFComparisonTool is a SaaS application that enables users to compare PDF specification sheets using AI-powered extraction and difference highlighting. The tool provides an intuitive interface for uploading PDFs, viewing side-by-side comparisons, and exporting results in multiple formats. Built with a modern tech stack featuring React, Express, and Drizzle ORM, the application follows a minimal, professional design aesthetic inspired by Linear and Vercel.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React 18+ with TypeScript in SPA mode using Wouter for client-side routing

**Build System**: Vite for fast development and optimized production builds with hot module replacement

**UI Component Library**: Shadcn/ui (Radix UI primitives) with the "new-york" style preset, providing accessible, composable components

**Styling Approach**: 
- TailwindCSS for utility-first styling with custom design tokens
- CSS variables for theme customization supporting light/dark modes
- Design system based on minimal SaaS aesthetic (Linear/Vercel inspiration)
- Custom spacing scale and typography using Inter font family

**State Management**: 
- TanStack Query (React Query) for server state with aggressive caching strategies (staleTime: Infinity)
- React hooks for local component state
- Custom query client with automatic error handling

**Form Handling**: React Hook Form with Zod schema validation via @hookform/resolvers

**Key Design Patterns**:
- Component composition with reusable UI primitives
- Page-based routing structure (Landing, Pricing, Dashboard, Blog, ComparisonResult)
- Example components for documentation and testing
- Responsive-first mobile design with breakpoint-based layouts

### Backend Architecture

**Runtime**: Node.js with TypeScript (ES modules)

**Web Framework**: Express.js with custom middleware for:
- JSON body parsing with raw body preservation (for webhook verification)
- Request logging with formatted timestamps
- Static file serving for production builds

**API Design**: RESTful endpoints following resource-based patterns
- Blog CRUD operations (`/api/blogs`)
- Supports create, read, update, delete with validation

**Data Access Layer**: 
- Abstracted storage interface (IStorage) allowing multiple implementations
- In-memory storage (MemStorage) for development/testing
- Prepared for Drizzle ORM with PostgreSQL in production

**Error Handling**: Centralized with Zod validation errors providing structured error responses

**Build Strategy**: 
- ESBuild for server bundling with selective dependency bundling (allowlist approach)
- Vite for client bundling
- Separate dev/production modes with conditional middleware

### Data Storage

**ORM**: Drizzle ORM v0.39+ with drizzle-zod for runtime validation

**Database**: PostgreSQL (via @neondatabase/serverless for serverless compatibility)

**Schema Design**:
- Users table: Simple authentication structure (id, username, password)
- Blogs table: Content management with slug-based routing, status flags, tags array, timestamps
- UUID primary keys with automatic generation
- Timestamp tracking for created/updated dates

**Migration Strategy**: Drizzle Kit for schema migrations stored in `/migrations` directory

**Connection Management**: Environment-based DATABASE_URL configuration with validation

### External Dependencies

**UI Components**: 
- @radix-ui/* suite for accessible primitives (dialogs, dropdowns, popovers, etc.)
- embla-carousel-react for carousel functionality
- lucide-react for icon system

**Validation & Schemas**: 
- Zod for runtime type validation
- drizzle-zod for bridging ORM and validation layers

**Date Handling**: date-fns for date manipulation and formatting

**Session Management**: 
- express-session for session handling
- connect-pg-simple for PostgreSQL session storage
- memorystore as fallback session store

**Development Tools**:
- @replit/* plugins for Replit integration (vite-plugin-runtime-error-modal, cartographer, dev-banner)
- tsx for TypeScript execution in development

**Build Dependencies**:
- TypeScript 5+ for type safety
- ESBuild for fast server compilation
- PostCSS with Autoprefixer for CSS processing

**Potential Future Integrations** (based on package.json):
- Stripe for payment processing
- OpenAI for AI-powered PDF extraction
- Nodemailer for email notifications
- Passport.js for authentication
- XLSX for spreadsheet export
- Multer for file uploads
- WebSocket (ws) for real-time features