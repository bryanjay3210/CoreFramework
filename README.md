# T3 Core Framework

A production-ready, reusable T3 Stack framework for rapid web application development. Optimized for Vercel deployment with Clerk authentication and PostgreSQL database.

## 🚀 Quick Start

```bash
# Clone the repository
git clone <your-repo-url>
cd t3-core-framework

# Install dependencies
pnpm install

# Set up environment variables
cp .env.example .env.local
# Edit .env.local with your values

# Initialize database
pnpm prisma generate
pnpm prisma migrate dev

# Start development server
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to see your app.

## 📚 Tech Stack

- **[Next.js 14](https://nextjs.org/)** - React framework with App Router
- **[TypeScript](https://www.typescriptlang.org/)** - Type-safe JavaScript
- **[Tailwind CSS](https://tailwindcss.com/)** - Utility-first CSS
- **[tRPC](https://trpc.io/)** - End-to-end typesafe APIs
- **[Prisma](https://www.prisma.io/)** - Type-safe database ORM
- **[PostgreSQL](https://www.postgresql.org/)** - Relational database
- **[Clerk](https://clerk.com/)** - Authentication & user management
- **[Vercel](https://vercel.com/)** - Hosting & deployment

## 📁 Project Structure

```
├── prisma/                 # Database schema and migrations
├── public/                 # Static assets
├── src/
│   ├── app/               # Next.js App Router pages
│   ├── components/        # React components
│   │   ├── ui/           # Reusable UI components
│   │   ├── layout/       # Layout components
│   │   └── providers/    # Context providers
│   ├── lib/              # Utility functions
│   ├── server/           # Backend code
│   │   ├── api/         # tRPC routers
│   │   └── db.ts        # Prisma client
│   ├── types/            # TypeScript types
│   └── middleware.ts     # Clerk auth middleware
└── docs/                  # Documentation
```

## 🔧 Environment Variables

Create a `.env.local` file with the following variables:

```env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/mydb"

# Clerk Authentication
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=""
CLERK_SECRET_KEY=""
NEXT_PUBLIC_CLERK_SIGN_IN_URL="/sign-in"
NEXT_PUBLIC_CLERK_SIGN_UP_URL="/sign-up"
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL="/dashboard"
NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL="/dashboard"
```

## 📖 Documentation

- [Architecture Overview](./docs/ARCHITECTURE.md) - System design and folder structure
- [Development Guide](./docs/DEVELOPMENT.md) - Local development setup and workflows
- [Deployment Guide](./docs/DEPLOYMENT.md) - Vercel deployment instructions

## 🛠️ Available Scripts

```bash
pnpm dev          # Start development server
pnpm build        # Build for production
pnpm start        # Start production server
pnpm lint         # Run ESLint
pnpm type-check   # Run TypeScript type checking
pnpm format       # Format code with Prettier

# Database commands
pnpm db:generate  # Generate Prisma client
pnpm db:push      # Push schema changes
pnpm db:migrate   # Run migrations
pnpm db:studio    # Open Prisma Studio
```

## 🚢 Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Import the repository in Vercel
3. Add environment variables
4. Deploy!

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

For detailed deployment instructions, see [Deployment Guide](./docs/DEPLOYMENT.md).

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📄 License

MIT License - see [LICENSE](./LICENSE) for details.