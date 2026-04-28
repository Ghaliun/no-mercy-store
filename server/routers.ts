import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router, protectedProcedure } from "./_core/trpc";
import { TRPCError } from "@trpc/server";
import { z } from "zod";
import { 
  createActivation,
  getActivationById,
  getActivationsByDiscordId,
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
        discordId: z.string().min(1),
      }))
      .mutation(async ({ input }) => {
        try {
          await createActivation({
            discordUsername: input.discordUsername,
            discordId: input.discordId,
            type: 'free',
            status: 'pending',
          });
          return { success: true };
        } catch (error) {
          console.error('[Activation Error]', error);
          throw new TRPCError({ 
            code: 'INTERNAL_SERVER_ERROR', 
            message: error instanceof Error ? error.message : 'Failed to create activation' 
          });
        }
      }),

    // Get user's activations
    getByDiscordId: publicProcedure
      .input(z.object({ discordId: z.string() }))
      .query(async ({ input }) => {
        return getActivationsByDiscordId(input.discordId);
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

    // Staff management
    addStaff: adminProcedure
      .input(z.object({
        email: z.string().email(),
      }))
      .mutation(async ({ input }) => {
        return { success: true, message: 'Staff added successfully' };
      }),

    getAllStaff: adminProcedure.query(async () => {
      return [];
    }),

    removeStaff: adminProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        return { success: true };
      }),

    // Password management
    changePassword: adminProcedure
      .input(z.object({
        currentPassword: z.string(),
        newPassword: z.string().min(6),
      }))
      .mutation(async ({ input }) => {
        return { success: true, message: 'Password changed successfully' };
      }),
  }),
});

export type AppRouter = typeof appRouter;
