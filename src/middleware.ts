import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";

/**
 * Define routes that require authentication
 * Add more routes as needed
 */
const isProtectedRoute = createRouteMatcher([
  "/dashboard(.*)",
  // Add more protected routes here
  // "/api/protected(.*)",
  // "/settings(.*)",
]);

/**
 * Clerk middleware for authentication
 * Protects specified routes and handles auth state
 */
export default clerkMiddleware(async (auth, req) => {
  if (isProtectedRoute(req)) {
    await auth.protect();
  }
});

/**
 * Middleware configuration
 * Specifies which routes the middleware should run on
 */
export const config = {
  matcher: [
    // Skip Next.js internals and static files
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    // Always run for API routes
    "/(api|trpc)(.*)",
  ],
};