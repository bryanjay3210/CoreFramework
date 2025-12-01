"use client";

import Link from "next/link";
import { SignInButton, SignedIn, SignedOut, UserButton } from "@clerk/nextjs";
import { APP_NAME, ROUTES } from "~/lib/constants";

/**
 * Application header component
 * Includes navigation and authentication UI
 */
export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#15162c]/80 backdrop-blur-sm">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        {/* Logo */}
        <Link href={ROUTES.HOME} className="text-xl font-bold text-white">
          {APP_NAME}
        </Link>

        {/* Navigation */}
        <nav className="flex items-center gap-6">
          <SignedOut>
            <SignInButton mode="modal">
              <button className="rounded-lg bg-white/10 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/20">
                Sign In
              </button>
            </SignInButton>
          </SignedOut>

          <SignedIn>
            <Link
              href={ROUTES.DASHBOARD}
              className="text-sm text-white/80 transition hover:text-white"
            >
              Dashboard
            </Link>
            <UserButton afterSignOutUrl={ROUTES.HOME} />
          </SignedIn>
        </nav>
      </div>
    </header>
  );
}