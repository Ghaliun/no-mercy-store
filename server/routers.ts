import { COOKIE_NAME } from "@shared/const";
import { eq } from "drizzle-orm";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router, protectedProcedure } from "./_core/trpc";
import { TRPCError } from "@trpc/server";
import { z } from "zod";
import { getOrderStats, getUserStats, getOrders, getProducts, createProduct, updateProduct, deleteProduct, updateOrderStatus, getActivations, updateActivationStatus, createActivation, createRank, getRanksByUserId } from "./db";

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  // Admin-only procedures
  admin: router({
    // Dashboard statistics
    stats: protectedProcedure.query(async ({ ctx }) => {
      if (ctx.user.role !== 'admin') {
        throw new TRPCError({ code: 'FORBIDDEN', message: 'Admin access required' });
      }
      const orderStats = await getOrderStats();
      const userStats = await getUserStats();
      return {
        totalOrders: orderStats.totalOrders,
        totalRevenue: orderStats.totalRevenue,
        completedOrders: orderStats.completedOrders,
        totalUsers: userStats.totalUsers,
      };
    }),

    // Get all orders
    orders: protectedProcedure.query(async ({ ctx }) => {
      if (ctx.user.role !== 'admin') {
        throw new TRPCError({ code: 'FORBIDDEN', message: 'Admin access required' });
      }
      return getOrders();
    }),

    // Update order status
    updateOrderStatus: protectedProcedure
      .input(z.object({ orderId: z.number(), status: z.enum(['pending', 'completed', 'cancelled']) }))
      .mutation(async ({ ctx, input }) => {
        if (ctx.user.role !== 'admin') {
          throw new TRPCError({ code: 'FORBIDDEN', message: 'Admin access required' });
        }
        return updateOrderStatus(input.orderId, input.status);
      }),

    // Get all activations
    activations: protectedProcedure.query(async ({ ctx }) => {
      if (ctx.user.role !== 'admin') {
        throw new TRPCError({ code: 'FORBIDDEN', message: 'Admin access required' });
      }
      return getActivations();
    }),

    // Update activation status
    updateActivationStatus: protectedProcedure
      .input(z.object({ activationId: z.number(), status: z.enum(['pending', 'approved', 'rejected']) }))
      .mutation(async ({ ctx, input }) => {
        if (ctx.user.role !== 'admin') {
          throw new TRPCError({ code: 'FORBIDDEN', message: 'Admin access required' });
        }
        return updateActivationStatus(input.activationId, input.status);
      }),

    // Get all products
    products: protectedProcedure.query(async ({ ctx }) => {
      if (ctx.user.role !== 'admin') {
        throw new TRPCError({ code: 'FORBIDDEN', message: 'Admin access required' });
      }
      return getProducts();
    }),

    // Create product
    createProduct: protectedProcedure
      .input(z.object({
        name: z.string(),
        description: z.string().optional(),
        price: z.number(),
        category: z.string(),
        image: z.string().optional(),
      }))
      .mutation(async ({ ctx, input }) => {
        if (ctx.user.role !== 'admin') {
          throw new TRPCError({ code: 'FORBIDDEN', message: 'Admin access required' });
        }
        return createProduct({
          name: input.name,
          description: input.description,
          price: input.price,
          category: input.category,
          image: input.image,
          active: 1,
        });
      }),

    // Update product
    updateProduct: protectedProcedure
      .input(z.object({
        id: z.number(),
        name: z.string().optional(),
        description: z.string().optional(),
        price: z.number().optional(),
        category: z.string().optional(),
        image: z.string().optional(),
      }))
      .mutation(async ({ ctx, input }) => {
        if (ctx.user.role !== 'admin') {
          throw new TRPCError({ code: 'FORBIDDEN', message: 'Admin access required' });
        }
        const { id, ...updateData } = input;
        return updateProduct(id, updateData);
      }),

    // Delete product
    deleteProduct: protectedProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ ctx, input }) => {
        if (ctx.user.role !== 'admin') {
          throw new TRPCError({ code: 'FORBIDDEN', message: 'Admin access required' });
        }
        return deleteProduct(input.id);
      }),

    // Assign rank to user
    assignRank: protectedProcedure
      .input(z.object({
        userId: z.number(),
        rankName: z.string(),
        reason: z.string().optional(),
      }))
      .mutation(async ({ ctx, input }) => {
        if (ctx.user.role !== 'admin') {
          throw new TRPCError({ code: 'FORBIDDEN', message: 'Admin access required' });
        }
        return createRank({
          userId: input.userId,
          rankName: input.rankName,
          assignedBy: ctx.user.id,
          reason: input.reason,
        });
      }),

    // Get user ranks
    getUserRanks: protectedProcedure
      .input(z.object({ userId: z.number() }))
      .query(async ({ ctx, input }) => {
        if (ctx.user.role !== 'admin') {
          throw new TRPCError({ code: 'FORBIDDEN', message: 'Admin access required' });
        }
        return getRanksByUserId(input.userId);
      }),
  }),

  // Public procedures
  products: router({
    list: publicProcedure.query(() => getProducts()),
  }),

  // Activation procedures
  activation: router({
    create: protectedProcedure
      .input(z.object({
        characterName: z.string(),
        email: z.string().email(),
        phone: z.string().optional(),
      }))
      .mutation(async ({ ctx, input }) => {
        if (!ctx.user) {
          throw new TRPCError({ code: 'UNAUTHORIZED', message: 'User must be logged in' });
        }
        return createActivation({
          userId: ctx.user.id,
          characterName: input.characterName,
          email: input.email,
          phone: input.phone,
          status: 'pending',
        });
      }),
  }),
});

export type AppRouter = typeof appRouter;
