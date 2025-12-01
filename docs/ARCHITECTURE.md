# T3 Core Framework Architecture

## Overview

This is a reusable T3 Stack core framework designed for rapid deployment on Vercel. It combines the best practices from the T3 Stack with Clerk authentication for a production-ready starting point.

## Tech Stack

| Technology | Purpose |
|------------|---------|
| **Next.js 14+** | React framework with App Router |
| **TypeScript** | Type-safe JavaScript |
| **Tailwind CSS** | Utility-first CSS framework |
| **tRPC** | End-to-end typesafe APIs |
| **Prisma** | Type-safe database ORM |
| **PostgreSQL** | Relational database |
| **Clerk** | Authentication & user management |
| **Vercel** | Hosting & deployment |

## Folder Structure

```
t3-core-framework/
├── .env.example                 # Environment variables template
├── .env.local                   # Local environment variables (gitignored)
├── .eslintrc.cjs               # ESLint configuration
├── .gitignore                  # Git ignore rules
├── .prettierrc                 # Prettier configuration
├── next.config.js              # Next.js configuration
├── package.json                # Dependencies and scripts
├── postcss.config.cjs          # PostCSS configuration
├── tailwind.config.ts          # Tailwind CSS configuration
├── tsconfig.json               # TypeScript configuration
├── prisma/
│   ├── schema.prisma           # Database schema
│   └── migrations/             # Database migrations
├── public/
│   ├── favicon.ico             # Favicon
│   └── images/                 # Static images
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── layout.tsx          # Root layout
│   │   ├── page.tsx            # Home page
│   │   ├── globals.css         # Global styles
│   │   ├── api/
│   │   │   └── trpc/
│   │   │       └── [trpc]/
│   │   │           └── route.ts # tRPC API handler
│   │   ├── sign-in/
│   │   │   └── [[...sign-in]]/
│   │   │       └── page.tsx    # Clerk sign-in page
│   │   ├── sign-up/
│   │   │   └── [[...sign-up]]/
│   │   │       └── page.tsx    # Clerk sign-up page
│   │   └── dashboard/
│   │       └── page.tsx        # Protected dashboard page
│   ├── components/
│   │   ├── ui/                 # Reusable UI components
│   │   │   └── button.tsx      # Example button component
│   │   ├── layout/             # Layout components
│   │   │   ├── header.tsx      # Header component
│   │   │   └── footer.tsx      # Footer component
│   │   └── providers/          # Context providers
│   │       └── trpc-provider.tsx # tRPC React provider
│   ├── lib/                    # Utility libraries
│   │   ├── utils.ts            # Utility functions
│   │   └── constants.ts        # App constants
│   ├── server/
│   │   ├── api/
│   │   │   ├── root.ts         # tRPC root router
│   │   │   ├── trpc.ts         # tRPC initialization
│   │   │   └── routers/
│   │   │       ├── example.ts  # Example router
│   │   │       └── user.ts     # User-related procedures
│   │   └── db.ts               # Prisma client instance
│   ├── styles/                 # Additional styles (if needed)
│   ├── types/                  # TypeScript type definitions
│   │   └── index.ts            # Shared types
│   └── middleware.ts           # Next.js middleware (Clerk auth)
└── docs/
    ├── ARCHITECTURE.md         # This file
    ├── DEPLOYMENT.md           # Deployment guide
    └── DEVELOPMENT.md          # Development guide
```

## Data Flow

```mermaid
flowchart TD
    A[Client Browser] --> B[Next.js App Router]
    B --> C{Protected Route?}
    C -->|Yes| D[Clerk Middleware]
    D --> E{Authenticated?}
    E -->|No| F[Redirect to Sign-in]
    E -->|Yes| G[Page Component]
    C -->|No| G
    G --> H[tRPC Client]
    H --> I[tRPC API Route]
    I --> J[tRPC Router]
    J --> K[Prisma ORM]
    K --> L[(PostgreSQL)]
```

## Authentication Flow

```mermaid
sequenceDiagram
    participant U as User
    participant C as Client
    participant M as Middleware
    participant CL as Clerk
    participant API as tRPC API
    participant DB as PostgreSQL

    U->>C: Access protected route
    C->>M: Request with cookies
    M->>CL: Validate session
    CL-->>M: Session valid/invalid
    alt Session Invalid
        M-->>C: Redirect to /sign-in
        C->>CL: Show sign-in UI
        U->>CL: Enter credentials
        CL-->>C: Auth success + cookies
    end
    M-->>C: Allow access
    C->>API: tRPC query with auth
    API->>CL: Get user from context
    API->>DB: Database query
    DB-->>API: Query result
    API-->>C: Response data
    C-->>U: Render page
```

## Environment Variables

All configuration is managed through environment variables:

| Variable | Description | Required |
|----------|-------------|----------|
| `DATABASE_URL` | PostgreSQL connection string | Yes |
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` | Clerk public key | Yes |
| `CLERK_SECRET_KEY` | Clerk secret key | Yes |
| `NEXT_PUBLIC_CLERK_SIGN_IN_URL` | Sign-in route | Yes |
| `NEXT_PUBLIC_CLERK_SIGN_UP_URL` | Sign-up route | Yes |
| `NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL` | Post sign-in redirect | Yes |
| `NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL` | Post sign-up redirect | Yes |

## Best Practices Implemented

### 1. Type Safety
- Full TypeScript coverage
- tRPC for end-to-end type safety
- Prisma for type-safe database queries

### 2. Security
- Clerk handles authentication securely
- Environment variables for all secrets
- Middleware-based route protection

### 3. Performance
- Next.js App Router with React Server Components
- Optimized for Vercel Edge deployment
- Prisma connection pooling ready

### 4. Developer Experience
- ESLint + Prettier for code consistency
- Clear folder structure
- Comprehensive documentation

### 5. Deployment Ready
- Vercel-optimized configuration
- Environment variable templates
- Database migration strategy