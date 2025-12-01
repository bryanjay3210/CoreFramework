import { z } from "zod";
import { createTRPCRouter, publicProcedure, protectedProcedure } from "../trpc";

export const exampleRouter = createTRPCRouter({
  /**
   * Public hello procedure
   * Available to anyone, authenticated or not
   */
  hello: publicProcedure
    .input(z.object({ text: z.string() }))
    .query(({ input }) => {
      return {
        greeting: `Hello ${input.text}`,
      };
    }),

  /**
   * Protected procedure - requires authentication
   * Only accessible to logged-in users
   */
  getSecretMessage: protectedProcedure.query(({ ctx }) => {
    return `You are logged in as user ${ctx.userId}`;
  }),
});