import { z } from "zod";
import { createTRPCRouter, protectedProcedure } from "../trpc";

export const userRouter = createTRPCRouter({
  /**
   * Get the current user's profile from the database
   */
  getCurrent: protectedProcedure.query(async ({ ctx }) => {
    const user = await ctx.db.user.findUnique({
      where: { clerkId: ctx.userId },
    });
    return user;
  }),

  /**
   * Create or update the current user's profile
   * Useful for syncing Clerk user data with your database
   */
  upsert: protectedProcedure
    .input(
      z.object({
        email: z.string().email(),
        name: z.string().optional(),
        imageUrl: z.string().url().optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const user = await ctx.db.user.upsert({
        where: { clerkId: ctx.userId },
        update: {
          name: input.name,
          imageUrl: input.imageUrl,
        },
        create: {
          clerkId: ctx.userId,
          email: input.email,
          name: input.name,
          imageUrl: input.imageUrl,
        },
      });
      return user;
    }),

  /**
   * Update the current user's name
   */
  updateName: protectedProcedure
    .input(z.object({ name: z.string().min(1).max(100) }))
    .mutation(async ({ ctx, input }) => {
      const user = await ctx.db.user.update({
        where: { clerkId: ctx.userId },
        data: { name: input.name },
      });
      return user;
    }),
});