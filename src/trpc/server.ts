import "server-only";

import { headers } from "next/headers";
import { cache } from "react";
import { createCaller } from "~/server/api/root";
import { createTRPCContext } from "~/server/api/trpc";

/**
 * This wraps the `createTRPCContext` helper and provides the required context for the tRPC API when
 * handling a tRPC call from a React Server Component.
 */
const createContext = cache(async () => {
  const headersList = await headers();
  const heads = new Headers();
  
  // Copy headers from the request
  headersList.forEach((value, key) => {
    heads.set(key, value);
  });
  
  heads.set("x-trpc-source", "rsc");

  return createTRPCContext({
    headers: heads,
  });
});

/**
 * Server-side tRPC caller for React Server Components
 * Use this in server components to call tRPC procedures
 *
 * @example
 * const posts = await api.post.getAll();
 */
export const api = createCaller(createContext);