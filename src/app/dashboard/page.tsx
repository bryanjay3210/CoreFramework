import { auth, currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { UserButton } from "@clerk/nextjs";
import Link from "next/link";
import { api } from "~/trpc/server";

export default async function DashboardPage() {
  const { userId } = await auth();

  if (!userId) {
    redirect("/sign-in");
  }

  const user = await currentUser();
  const secretMessage = await api.example.getSecretMessage();

  return (
    <main className="flex min-h-screen flex-col bg-gradient-to-b from-[#2e026d] to-[#15162c] text-white">
      {/* Header */}
      <header className="flex items-center justify-between border-b border-white/10 p-4">
        <Link href="/" className="text-xl font-bold">
          T3 Core
        </Link>
        <div className="flex items-center gap-4">
          <span className="text-sm text-white/60">
            {user?.emailAddresses[0]?.emailAddress}
          </span>
          <UserButton afterSignOutUrl="/" />
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto flex flex-col gap-8 px-4 py-16">
        <h1 className="text-4xl font-bold">Dashboard</h1>

        {/* Welcome Card */}
        <div className="rounded-xl bg-white/10 p-6">
          <h2 className="mb-4 text-2xl font-semibold">
            Welcome, {user?.firstName ?? "User"}!
          </h2>
          <p className="text-white/80">
            You are now signed in and can access protected routes. This
            dashboard demonstrates a protected page using Clerk authentication.
          </p>
        </div>

        {/* tRPC Test Card */}
        <div className="rounded-xl bg-white/10 p-6">
          <h2 className="mb-4 text-2xl font-semibold">tRPC Test</h2>
          <p className="text-white/80">
            Secret message from tRPC:{" "}
            <span className="text-[hsl(280,100%,70%)]">{secretMessage}</span>
          </p>
        </div>

        {/* User Info Grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
          <div className="rounded-xl bg-white/10 p-6">
            <h3 className="mb-2 text-xl font-semibold">User ID</h3>
            <p className="break-all text-sm text-white/60">{userId}</p>
          </div>
          <div className="rounded-xl bg-white/10 p-6">
            <h3 className="mb-2 text-xl font-semibold">Email</h3>
            <p className="text-sm text-white/60">
              {user?.emailAddresses[0]?.emailAddress ?? "N/A"}
            </p>
          </div>
          <div className="rounded-xl bg-white/10 p-6">
            <h3 className="mb-2 text-xl font-semibold">Created</h3>
            <p className="text-sm text-white/60">
              {user?.createdAt
                ? new Date(user.createdAt).toLocaleDateString()
                : "N/A"}
            </p>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="rounded-xl bg-white/10 p-6">
          <h2 className="mb-4 text-2xl font-semibold">Quick Actions</h2>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/"
              className="rounded-lg bg-white/10 px-6 py-3 font-semibold transition hover:bg-white/20"
            >
              ← Back to Home
            </Link>
            <a
              href="https://dashboard.clerk.com"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg bg-white/10 px-6 py-3 font-semibold transition hover:bg-white/20"
            >
              Clerk Dashboard →
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}