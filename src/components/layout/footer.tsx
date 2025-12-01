import Link from "next/link";
import { APP_NAME, EXTERNAL_URLS } from "~/lib/constants";

/**
 * Application footer component
 */
export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#15162c]">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {/* Brand */}
          <div>
            <h3 className="text-lg font-bold text-white">{APP_NAME}</h3>
            <p className="mt-2 text-sm text-white/60">
              A production-ready T3 Stack framework built for Vercel deployment.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white/80">
              Resources
            </h4>
            <ul className="mt-4 space-y-2">
              <li>
                <a
                  href={EXTERNAL_URLS.T3_DOCS}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-white/60 transition hover:text-white"
                >
                  T3 Stack Documentation
                </a>
              </li>
              <li>
                <a
                  href={EXTERNAL_URLS.CLERK_DOCS}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-white/60 transition hover:text-white"
                >
                  Clerk Documentation
                </a>
              </li>
              <li>
                <a
                  href={EXTERNAL_URLS.PRISMA_DOCS}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-white/60 transition hover:text-white"
                >
                  Prisma Documentation
                </a>
              </li>
            </ul>
          </div>

          {/* More Links */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white/80">
              Learn More
            </h4>
            <ul className="mt-4 space-y-2">
              <li>
                <a
                  href={EXTERNAL_URLS.TRPC_DOCS}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-white/60 transition hover:text-white"
                >
                  tRPC Documentation
                </a>
              </li>
              <li>
                <a
                  href={EXTERNAL_URLS.VERCEL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-white/60 transition hover:text-white"
                >
                  Deploy on Vercel
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 border-t border-white/10 pt-8 text-center">
          <p className="text-sm text-white/60">
            © {currentYear} {APP_NAME}. Built with the T3 Stack.
          </p>
        </div>
      </div>
    </footer>
  );
}