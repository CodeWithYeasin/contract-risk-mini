# Overview

This is a legal document analysis application that uses AI to identify and assess risky clauses in PDF documents. The application allows users to upload PDF files (typically legal contracts), extracts text content, and analyzes it using Google's Gemini AI to identify potentially problematic clauses with risk assessments and recommendations. Users can view detailed analysis results and export them as PDF reports.

# User Preferences

Preferred communication style: Simple, everyday language.
UI Theme: Green color scheme (changed from blue on 2025-01-12)

# System Architecture

## Frontend Architecture
- **Framework**: React with TypeScript using Vite as the build tool
- **UI Library**: Shadcn/ui components built on Radix UI primitives for accessible, customizable components
- **Styling**: Tailwind CSS with CSS variables for theming and responsive design
- **State Management**: TanStack Query (React Query) for server state management and data fetching
- **Routing**: Wouter for lightweight client-side routing
- **File Handling**: Native HTML5 file input with drag-and-drop support for PDF uploads

## Backend Architecture
- **Runtime**: Node.js with Express.js server framework
- **Language**: TypeScript with ES modules
- **File Processing**: PDF.js for text extraction from uploaded PDF documents
- **Development**: Hot module replacement via Vite integration for seamless development experience
- **Error Handling**: Centralized error middleware with structured error responses
- **Request Processing**: Multer for handling multipart file uploads with size limits and type validation

## Data Storage
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Provider**: Neon Database (serverless PostgreSQL)
- **Schema Management**: Drizzle Kit for migrations and schema management
- **Fallback Storage**: In-memory storage implementation for development/testing
- **Data Models**: Users table for authentication and documents table for storing file metadata and analysis results

## Authentication & Security
- **File Validation**: Strict PDF MIME type checking and 10MB file size limits
- **CORS**: Express middleware for cross-origin request handling
- **Input Sanitization**: Zod schemas for runtime type validation and data parsing
- **Session Management**: Express session handling with PostgreSQL session store

## External Dependencies
- **AI Service**: Google Gemini AI API for legal document analysis and risk assessment
- **PDF Processing**: PDF.js library for client-side and server-side PDF text extraction
- **Database**: Neon Database serverless PostgreSQL for persistent data storage
- **Development Tools**: Replit integration for cloud development environment
- **Export Functionality**: jsPDF for generating downloadable analysis reports
- **UI Components**: Extensive Radix UI component library for accessible interface elements
- **Build Tools**: Vite with ESBuild for fast development and production builds