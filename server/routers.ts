import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router, protectedProcedure } from "./_core/trpc";
import { TRPCError } from "@trpc/server";
import { z } from "zod";
import { 
  createActivation,
  getActivationById,
  getActivationsByUserId,
  updateActivation,
  getAllActivations,
} from "./db";

const adminProcedure = protectedProcedure.use(async ({ ctx, next }) => {
  if (ctx.user?.role !== 'admin') {
    throw new TRPCError({ code: 'FORBIDDEN', message: 'Admin access required' });
  }
  return next({ ctx });
});

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return { success: true } as const;
    }),
  }),

  activation: router({
    // Request free activation
    requestFree: publicProcedure
      .input(z.object({
        discordUsername: z.string().min(1),
        discordId: z.string().optional(),
        email: z.string().email(),
      }))
      .mutation(async ({ input }) => {
        const result = await createActivation({
          discordUsername: input.discordUsername,
          discordId: input.discordId,
          email: input.email,
          type: 'free',
          status: 'pending',
        });
        return { success: true, id: result.insertId };
      }),

    // Get user's activations
    getMyActivations: protectedProcedure.query(async ({ ctx }) => {
      if (!ctx.user) throw new TRPCError({ code: 'UNAUTHORIZED' });
      return getActivationsByUserId(ctx.user.id);
    }),

    // Get activation details
    getById: publicProcedure
      .input(z.object({ id: z.number() }))
      .query(async ({ input }) => {
        return getActivationById(input.id);
      }),
  }),

  // Admin routes
  admin: router({
    activations: adminProcedure.query(() => getAllActivations()),

    updateActivation: adminProcedure
      .input(z.object({
        id: z.number(),
        status: z.enum(['pending', 'completed', 'failed']),
      }))
      .mutation(async ({ input }) => {
        await updateActivation(input.id, { status: input.status });
        return { success: true };
      }),
  }),
});

export type AppRouter = typeof appRouter;
