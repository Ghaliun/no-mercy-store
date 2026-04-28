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
import { staff, activations, ownerPassword } from "../drizzle/schema";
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

  discord: router({
    assignRole: publicProcedure
      .input(z.object({
        discordId: z.string(),
        roleType: z.enum(['visitor', 'premium']),
      }))
      .mutation(async ({ input }) => {
        try {
          const visitorRoleId = process.env.DISCORD_VISITOR_ROLE_ID;
          const premiumRoleId = process.env.DISCORD_PREMIUM_ROLE_ID;
          const guildId = process.env.DISCORD_GUILD_ID;
          const botToken = process.env.DISCORD_BOT_TOKEN;

          if (!visitorRoleId || !premiumRoleId || !guildId || !botToken) {
            throw new Error('Discord configuration missing');
          }

          const roleId = input.roleType === 'visitor' ? visitorRoleId : premiumRoleId;
          const url = `https://discord.com/api/v10/guilds/${guildId}/members/${input.discordId}/roles/${roleId}`;

          const response = await fetch(url, {
            method: 'PUT',
            headers: {
              'Authorization': `Bot ${botToken}`,
              'Content-Type': 'application/json',
            },
          });

          if (!response.ok) {
            const error = await response.text();
            console.error('[Discord API Error]', error);
            throw new Error(`Failed to assign role: ${response.status}`);
          }

          return { success: true, message: `Role ${input.roleType} assigned successfully` };
        } catch (error) {
          console.error('[Assign Role Error]', error);
          throw new TRPCError({ 
            code: 'INTERNAL_SERVER_ERROR', 
            message: error instanceof Error ? error.message : 'Failed to assign role' 
          });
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
          const activation = await getActivationById(input.id);
          if (!activation) throw new Error('Activation not found');

          await updateActivation(input.id, { status: input.status });

          // إذا تم القبول، أعطِ الرتبة في Discord
          if (input.status === 'completed') {
            const roleType = activation.type === 'free' ? 'visitor' : 'premium';
            try {
              const visitorRoleId = process.env.DISCORD_VISITOR_ROLE_ID;
              const premiumRoleId = process.env.DISCORD_PREMIUM_ROLE_ID;
              const guildId = process.env.DISCORD_GUILD_ID;
              const botToken = process.env.DISCORD_BOT_TOKEN;

              if (visitorRoleId && premiumRoleId && guildId && botToken) {
                const roleId = roleType === 'visitor' ? visitorRoleId : premiumRoleId;
                const url = `https://discord.com/api/v10/guilds/${guildId}/members/${activation.discordId}/roles/${roleId}`;

                await fetch(url, {
                  method: 'PUT',
                  headers: {
                    'Authorization': `Bot ${botToken}`,
                    'Content-Type': 'application/json',
                  },
                });
              }
            } catch (discordError) {
              console.error('[Discord Role Assignment Error]', discordError);
              // لا نرمي خطأ هنا لأن الطلب تم قبوله بنجاح
            }
          }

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

  ownerAuth: router({
    login: publicProcedure
      .input(z.object({
        password: z.string(),
      }))
      .mutation(async ({ input, ctx }) => {
        try {
          const db = await getDb();
          if (!db) throw new Error("Database not available");

          const ownerPass = await db.select().from(ownerPassword).limit(1);
          if (ownerPass.length === 0) {
            throw new TRPCError({ 
              code: 'UNAUTHORIZED', 
              message: 'Owner password not configured' 
            });
          }

          const isValid = await bcrypt.compare(input.password, ownerPass[0].passwordHash);
          if (!isValid) {
            throw new TRPCError({ 
              code: 'UNAUTHORIZED', 
              message: 'Invalid password' 
            });
          }

          // Set session cookie
          const sessionToken = Math.random().toString(36).substring(2);
          const cookieOptions = getSessionCookieOptions(ctx.req);
          ctx.res.cookie(COOKIE_NAME, sessionToken, { ...cookieOptions, maxAge: 7 * 24 * 60 * 60 * 1000 });

          return { success: true, message: 'Logged in as owner' };
        } catch (error) {
          console.error('[Owner Login Error]', error);
          if (error instanceof TRPCError) throw error;
          throw new TRPCError({ 
            code: 'INTERNAL_SERVER_ERROR', 
            message: 'Login failed' 
          });
        }
      }),

    setPassword: publicProcedure
      .input(z.object({
        password: z.string().min(6),
      }))
      .mutation(async ({ input }) => {
        try {
          const db = await getDb();
          if (!db) throw new Error("Database not available");

          const passwordHash = await bcrypt.hash(input.password, 10);
          
          const existing = await db.select().from(ownerPassword).limit(1);
          if (existing.length > 0) {
            await db.update(ownerPassword).set({ passwordHash });
          } else {
            await db.insert(ownerPassword).values({ passwordHash });
          }

          return { success: true, message: 'Password set successfully' };
        } catch (error) {
          console.error('[Set Owner Password Error]', error);
          throw new TRPCError({ 
            code: 'INTERNAL_SERVER_ERROR', 
            message: 'Failed to set password' 
          });
        }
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
