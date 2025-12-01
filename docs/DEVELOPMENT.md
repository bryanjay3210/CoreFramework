# Development Guide

## Getting Started

### Prerequisites

- Node.js 18.x or later
- pnpm (recommended) or npm
- PostgreSQL database (local or cloud)
- Clerk account

### Initial Setup

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd t3-core-framework
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   # or
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```
   
   Edit `.env.local` with your values:
   ```env
   DATABASE_URL="postgresql://user:password@localhost:5432/mydb"
   NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY="pk_test_..."
   CLERK_SECRET_KEY="sk_test_..."
   NEXT_PUBLIC_CLERK_SIGN_IN_URL="/sign-in"
   NEXT_PUBLIC_CLERK_SIGN_UP_URL="/sign-up"
   NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL="/dashboard"
   NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL="/dashboard"
   ```

4. **Initialize the database**
   ```bash
   # Generate Prisma client
   pnpm prisma generate
   
   # Run migrations
   pnpm prisma migrate dev
   
   # (Optional) Open Prisma Studio
   pnpm prisma studio
   ```

5. **Start the development server**
   ```bash
   pnpm dev
   ```
   
   Open [http://localhost:3000](http://localhost:3000)

## Project Structure Explained

### `/src/app` - Next.js App Router

The App Router uses file-system based routing:

```
app/
├── layout.tsx          # Root layout (wraps all pages)
├── page.tsx            # Home page (/)
├── globals.css         # Global styles
├── api/
│   └── trpc/
│       └── [trpc]/
│           └── route.ts  # tRPC HTTP handler
├── sign-in/
│   └── [[...sign-in]]/
│       └── page.tsx    # Clerk sign-in (/sign-in)
├── sign-up/
│   └── [[...sign-up]]/
│       └── page.tsx    # Clerk sign-up (/sign-up)
└── dashboard/
    └── page.tsx        # Protected page (/dashboard)
```

### `/src/server` - Backend Logic

```
server/
├── db.ts               # Prisma client singleton
└── api/
    ├── trpc.ts         # tRPC context and procedures
    ├── root.ts         # Root router (combines all routers)
    └── routers/
        ├── example.ts  # Example public/private procedures
        └── user.ts     # User-related procedures
```

### `/src/components` - React Components

```
components/
├── ui/                 # Reusable UI primitives
├── layout/             # Layout components (Header, Footer)
└── providers/          # Context providers (tRPC, etc.)
```

## Working with tRPC

### Creating a New Router

1. Create a new file in `src/server/api/routers/`:

   ```typescript
   // src/server/api/routers/post.ts
   import { z } from "zod";
   import { createTRPCRouter, publicProcedure, protectedProcedure } from "../trpc";

   export const postRouter = createTRPCRouter({
     // Public procedure - no auth required
     getAll: publicProcedure.query(async ({ ctx }) => {
       return ctx.db.post.findMany();
     }),

     // Protected procedure - requires authentication
     create: protectedProcedure
       .input(z.object({ title: z.string(), content: z.string() }))
       .mutation(async ({ ctx, input }) => {
         return ctx.db.post.create({
           data: {
             ...input,
             authorId: ctx.userId,
           },
         });
       }),
   });
   ```

2. Add the router to `src/server/api/root.ts`:

   ```typescript
   import { postRouter } from "./routers/post";

   export const appRouter = createTRPCRouter({
     example: exampleRouter,
     user: userRouter,
     post: postRouter, // Add here
   });
   ```

### Using tRPC in Components

```typescript
// In a Client Component
"use client";

import { api } from "~/trpc/react";

export function PostList() {
  const { data: posts, isLoading } = api.post.getAll.useQuery();

  if (isLoading) return <div>Loading...</div>;

  return (
    <ul>
      {posts?.map((post) => (
        <li key={post.id}>{post.title}</li>
      ))}
    </ul>
  );
}
```

```typescript
// In a Server Component
import { api } from "~/trpc/server";

export default async function PostPage() {
  const posts = await api.post.getAll();

  return (
    <ul>
      {posts.map((post) => (
        <li key={post.id}>{post.title}</li>
      ))}
    </ul>
  );
}
```

## Working with Prisma

### Modifying the Schema

1. Edit `prisma/schema.prisma`:

   ```prisma
   model Post {
     id        String   @id @default(cuid())
     title     String
     content   String
     authorId  String
     createdAt DateTime @default(now())
     updatedAt DateTime @updatedAt
   }
   ```

2. Create and apply migration:

   ```bash
   pnpm prisma migrate dev --name add_post_model
   ```

3. The Prisma client is automatically regenerated.

### Database Commands

```bash
# Generate Prisma client
pnpm prisma generate

# Create migration
pnpm prisma migrate dev --name <migration_name>

# Apply migrations (production)
pnpm prisma migrate deploy

# Reset database (WARNING: deletes all data)
pnpm prisma migrate reset

# Open Prisma Studio (GUI)
pnpm prisma studio

# Format schema file
pnpm prisma format
```

## Working with Clerk

### Protecting Pages

Use the middleware to protect routes:

```typescript
// src/middleware.ts
import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";

const isProtectedRoute = createRouteMatcher([
  "/dashboard(.*)",
  "/settings(.*)",
  "/api/trpc(.*)",
]);

export default clerkMiddleware(async (auth, req) => {
  if (isProtectedRoute(req)) {
    await auth.protect();
  }
});
```

### Accessing User in Components

```typescript
// Client Component
"use client";

import { useUser } from "@clerk/nextjs";

export function UserGreeting() {
  const { user, isLoaded } = useUser();

  if (!isLoaded) return null;

  return <p>Hello, {user?.firstName}!</p>;
}
```

```typescript
// Server Component
import { currentUser } from "@clerk/nextjs/server";

export default async function ProfilePage() {
  const user = await currentUser();

  return <p>Hello, {user?.firstName}!</p>;
}
```

### Accessing User in tRPC

The user context is automatically available in protected procedures:

```typescript
// src/server/api/routers/user.ts
export const userRouter = createTRPCRouter({
  getProfile: protectedProcedure.query(async ({ ctx }) => {
    // ctx.userId is the Clerk user ID
    // ctx.auth contains full auth object
    return ctx.db.user.findUnique({
      where: { clerkId: ctx.userId },
    });
  }),
});
```

## Code Style & Linting

### Running Linters

```bash
# ESLint
pnpm lint

# Fix auto-fixable issues
pnpm lint --fix

# Type checking
pnpm type-check
```

### Formatting with Prettier

```bash
# Format all files
pnpm format

# Check formatting
pnpm format:check
```

## Useful Scripts

```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint",
    "type-check": "tsc --noEmit",
    "format": "prettier --write .",
    "format:check": "prettier --check .",
    "db:push": "prisma db push",
    "db:studio": "prisma studio",
    "db:generate": "prisma generate",
    "db:migrate": "prisma migrate dev"
  }
}
```

## Troubleshooting

### Common Issues

**Prisma Client Not Found**
```bash
pnpm prisma generate
```

**Database Connection Error**
- Check `DATABASE_URL` in `.env.local`
- Ensure PostgreSQL is running
- Verify connection string format

**Clerk Authentication Not Working**
- Check Clerk keys in `.env.local`
- Verify middleware configuration
- Check Clerk dashboard for errors

**tRPC Type Errors**
```bash
# Restart TypeScript server in VS Code
Cmd/Ctrl + Shift + P → "TypeScript: Restart TS Server"
```

### Getting Help

1. Check the [T3 Stack documentation](https://create.t3.gg/)
2. Check the [Clerk documentation](https://clerk.com/docs)
3. Check the [Prisma documentation](https://www.prisma.io/docs)
4. Check the [tRPC documentation](https://trpc.io/docs)