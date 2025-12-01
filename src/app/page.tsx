import { SignInButton, SignedIn, SignedOut, UserButton } from "@clerk/nextjs";
import Link from "next/link";

export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-[#2e026d] to-[#15162c] text-white">
      <div className="container flex flex-col items-center justify-center gap-12 px-4 py-16">
        <h1 className="text-5xl font-extrabold tracking-tight sm:text-[5rem]">
          T3 <span className="text-[hsl(280,100%,70%)]">Core</span> Framework
        </h1>

        <p className="max-w-2xl text-center text-xl text-white/80">
          A production-ready T3 Stack framework with Next.js, tRPC, Prisma, and
          Clerk authentication. Built for Vercel deployment.
        </p>

        <div className="flex flex-col items-center gap-4">
          <SignedOut>
            <SignInButton mode="modal">
              <button className="rounded-full bg-white/10 px-10 py-3 font-semibold no-underline transition hover:bg-white/20">
                Sign In to Get Started
              </button>
            </SignInButton>
          </SignedOut>

          <SignedIn>
            <div className="flex items-center gap-4">
              <Link
                href="/dashboard"
                className="rounded-full bg-white/10 px-10 py-3 font-semibold no-underline transition hover:bg-white/20"
              >
                Go to Dashboard
              </Link>
              <UserButton afterSignOutUrl="/" />
            </div>
          </SignedIn>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-8">
          <a
            className="flex max-w-xs flex-col gap-4 rounded-xl bg-white/10 p-4 transition hover:bg-white/20"
            href="https://create.t3.gg/en/introduction"
            target="_blank"
            rel="noopener noreferrer"
          >
            <h3 className="text-2xl font-bold">T3 Stack →</h3>
            <p className="text-lg">
              Learn about the T3 Stack and its best practices for building
              modern web applications.
            </p>
          </a>
          <a
            className="flex max-w-xs flex-col gap-4 rounded-xl bg-white/10 p-4 transition hover:bg-white/20"
            href="https://clerk.com/docs"
            target="_blank"
            rel="noopener noreferrer"
          >
            <h3 className="text-2xl font-bold">Clerk Docs →</h3>
            <p className="text-lg">
              Learn about Clerk authentication and user management features.
            </p>
          </a>
        </div>

        <div className="mt-8 text-center text-sm text-white/60">
          <p>
            Built with Next.js 14, tRPC, Prisma, Tailwind CSS, and Clerk
          </p>
          <p className="mt-2">
            Ready for Vercel deployment with all settings via environment
            variables
          </p>
        </div>
      </div>
    </main>
  );
}