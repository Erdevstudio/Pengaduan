# Overview

SiAdu is a public complaint system application that allows citizens to report road damage and infrastructure issues. The system enables users to submit reports with photos, location data, and descriptions, while providing administrators with tools to manage and track these reports through their lifecycle.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React with TypeScript using Vite as the build tool
- **UI Components**: Shadcn/ui component library with Radix UI primitives
- **Styling**: Tailwind CSS with custom design tokens for consistent theming
- **State Management**: TanStack Query for server state management and caching
- **Routing**: Wouter for lightweight client-side routing
- **Form Handling**: React Hook Form with Zod validation

## Backend Architecture
- **Framework**: Express.js with TypeScript
- **Database ORM**: Drizzle ORM for type-safe database operations
- **File Handling**: Multer for image upload processing with file size and type validation
- **Session Management**: Express sessions with PostgreSQL storage using connect-pg-simple
- **API Design**: RESTful endpoints with proper error handling and logging middleware

## Authentication & Authorization
- **Provider**: Replit OAuth integration for user authentication
- **Strategy**: Passport.js with OpenID Connect for secure authentication flow
- **Role-based Access**: Two-tier system with 'citizen' and 'admin' roles
- **Session Security**: HTTP-only cookies with secure configuration

## Data Storage
- **Primary Database**: PostgreSQL with Neon serverless connection
- **Schema Management**: Drizzle migrations for version-controlled database changes
- **File Storage**: Local filesystem storage for uploaded images with organized directory structure
- **Session Storage**: PostgreSQL-backed sessions for scalability

## Key Features
- **Report Management**: Full CRUD operations for damage reports with status tracking
- **Geolocation**: Browser-based location capture for accurate report positioning
- **Image Upload**: Photo attachment with validation and size limits
- **Admin Dashboard**: Comprehensive interface for report review and status updates
- **Real-time Updates**: Query invalidation for immediate UI updates after mutations

## Design Patterns
- **Repository Pattern**: Abstracted storage interface for database operations
- **Middleware Architecture**: Layered request processing with authentication, logging, and error handling
- **Component Composition**: Reusable UI components with consistent design system
- **Type Safety**: End-to-end TypeScript coverage with shared schema definitions

# External Dependencies

## Database Services
- **Neon Database**: Serverless PostgreSQL hosting with connection pooling
- **Drizzle Kit**: Database migration and schema management tools

## Authentication Services
- **Replit OAuth**: Integrated authentication provider for seamless user login
- **OpenID Connect**: Standard protocol implementation for secure authentication

## Development Tools
- **Vite**: Fast development server with hot module replacement
- **ESBuild**: High-performance bundling for production builds
- **TypeScript**: Static type checking across the entire application

## UI Libraries
- **Radix UI**: Accessible component primitives for complex UI elements
- **Lucide React**: Icon library for consistent iconography
- **Tailwind CSS**: Utility-first CSS framework for rapid styling

## File Processing
- **Multer**: Express middleware for handling multipart/form-data file uploads
- **Image Validation**: Built-in file type and size validation for security