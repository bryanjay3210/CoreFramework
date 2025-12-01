/**
 * Application name
 */
export const APP_NAME = "T3 Core Framework";

/**
 * Application description
 */
export const APP_DESCRIPTION =
  "A production-ready T3 Stack framework with Next.js, tRPC, Prisma, and Clerk";

/**
 * Route paths used throughout the application
 */
export const ROUTES = {
  HOME: "/",
  SIGN_IN: "/sign-in",
  SIGN_UP: "/sign-up",
  DASHBOARD: "/dashboard",
} as const;

/**
 * API route paths
 */
export const API_ROUTES = {
  TRPC: "/api/trpc",
} as const;

/**
 * External URLs
 */
export const EXTERNAL_URLS = {
  T3_DOCS: "https://create.t3.gg/en/introduction",
  CLERK_DOCS: "https://clerk.com/docs",
  PRISMA_DOCS: "https://www.prisma.io/docs",
  TRPC_DOCS: "https://trpc.io/docs",
  VERCEL: "https://vercel.com",
  CLERK_DASHBOARD: "https://dashboard.clerk.com",
} as const;

/**
 * Pagination defaults
 */
export const PAGINATION = {
  DEFAULT_PAGE_SIZE: 10,
  MAX_PAGE_SIZE: 100,
} as const;