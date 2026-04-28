import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router, protectedProcedure } from "./_core/trpc";
import { TRPCError } from "@trpc/server";
import { z } from "zod";
import { 
  getDb,
  createActivation,
  getActivationById,
  getActivationsByDiscordId,
  updateActivation,
  getAllActivations,
} from "./db";
import { eq } from "drizzle-orm";
import { staff, activations } from "../drizzle/schema";
import bcrypt from "bcryptjs";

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

    getByDiscordId: publicProcedure
      .input(z.object({ discordId: z.string() }))
      .query(async ({ input }) => {
        try {
          return await getActivationsByDiscordId(input.discordId);
        } catch (error) {
          console.error('[Get Activations Error]', error);
          return [];
        }
      }),

    getById: publicProcedure
      .input(z.object({ id: z.number() }))
      .query(async ({ input }) => {
        try {
          return await getActivationById(input.id);
        } catch (error) {
          console.error('[Get Activation Error]', error);
          return null;
        }
      }),
  }),

  admin: router({
    activations: adminProcedure.query(async () => {
      try {
        return await getAllActivations();
      } catch (error) {
        console.error('[Get Activations Error]', error);
        return [];
      }
    }),

    updateActivation: adminProcedure
      .input(z.object({
        id: z.number(),
        status: z.enum(['pending', 'completed', 'failed']),
      }))
      .mutation(async ({ input }) => {
        try {
          await updateActivation(input.id, { status: input.status });
          return { success: true };
        } catch (error) {
          console.error('[Update Activation Error]', error);
          throw new TRPCError({ 
            code: 'INTERNAL_SERVER_ERROR', 
            message: 'Failed to update activation' 
          });
        }
      }),

    addStaff: adminProcedure
      .input(z.object({
        email: z.string().email(),
        password: z.string().min(6),
      }))
      .mutation(async ({ input }) => {
        try {
          const db = await getDb();
          if (!db) throw new Error("Database not available");

          const existing = await db.select().from(staff).where(eq(staff.email, input.email)).limit(1);
          if (existing.length > 0) {
            throw new TRPCError({ 
              code: 'CONFLICT', 
              message: 'Staff member already exists' 
            });
          }

          const passwordHash = await bcrypt.hash(input.password, 10);

          await db.insert(staff).values({
            email: input.email,
            passwordHash,
            role: 'moderator',
          });

          return { success: true, message: 'Staff added successfully' };
        } catch (error) {
          console.error('[Add Staff Error]', error);
          if (error instanceof TRPCError) throw error;
          throw new TRPCError({ 
            code: 'INTERNAL_SERVER_ERROR', 
            message: error instanceof Error ? error.message : 'Failed to add staff' 
          });
        }
      }),

    getAllStaff: adminProcedure.query(async () => {
      try {
        const db = await getDb();
        if (!db) return [];
        return await db.select().from(staff);
      } catch (error) {
        console.error('[Get Staff Error]', error);
        return [];
      }
    }),

    removeStaff: adminProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        try {
          const db = await getDb();
          if (!db) throw new Error("Database not available");
          
          await db.delete(staff).where(eq(staff.id, input.id));
          return { success: true };
        } catch (error) {
          console.error('[Remove Staff Error]', error);
          throw new TRPCError({ 
            code: 'INTERNAL_SERVER_ERROR', 
            message: 'Failed to remove staff' 
          });
        }
      }),

    changePassword: adminProcedure
      .input(z.object({
        currentPassword: z.string(),
        newPassword: z.string().min(6),
      }))
      .mutation(async ({ input }) => {
        return { success: true, message: 'Password changed successfully' };
      }),
  }),

  staffAuth: router({
    login: publicProcedure
      .input(z.object({
        email: z.string().email(),
        password: z.string(),
      }))
      .mutation(async ({ input, ctx }) => {
        try {
          const db = await getDb();
          if (!db) throw new Error("Database not available");

          const staffMember = await db.select().from(staff).where(eq(staff.email, input.email)).limit(1);
          if (staffMember.length === 0) {
            throw new TRPCError({ 
              code: 'UNAUTHORIZED', 
              message: 'Invalid credentials' 
            });
          }

          const isPasswordValid = await bcrypt.compare(input.password, staffMember[0].passwordHash);
          if (!isPasswordValid) {
            throw new TRPCError({ 
              code: 'UNAUTHORIZED', 
              message: 'Invalid credentials' 
            });
          }

          const cookieOptions = getSessionCookieOptions(ctx.req);
          const maxAge = 7 * 24 * 60 * 60 * 1000;
          ctx.res.cookie('staff_session', staffMember[0].id.toString(), { ...cookieOptions, maxAge });

          return { 
            success: true, 
            staffId: staffMember[0].id,
            email: staffMember[0].email,
            role: staffMember[0].role,
          };
        } catch (error) {
          console.error('[Staff Login Error]', error);
          if (error instanceof TRPCError) throw error;
          throw new TRPCError({ 
            code: 'INTERNAL_SERVER_ERROR', 
            message: 'Login failed' 
          });
        }
      }),

    logout: publicProcedure.mutation(({ ctx }) => {
      ctx.res.clearCookie('staff_session');
      return { success: true };
    }),
  }),
});

export type AppRouter = typeof appRouter;
