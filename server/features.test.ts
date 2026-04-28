import { describe, it, expect, beforeEach, vi } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

// Mock database functions
vi.mock("./db", () => ({
  getDb: vi.fn(),
  getOrderStats: vi.fn().mockResolvedValue({
    totalOrders: 5,
    totalRevenue: 50000,
    completedOrders: 3,
  }),
  getUserStats: vi.fn().mockResolvedValue({
    totalUsers: 10,
  }),
  getProducts: vi.fn().mockResolvedValue([
    { id: 1, name: "Premium Pass", price: 9999, category: "passes", active: 1 },
  ]),
  getOrders: vi.fn().mockResolvedValue([
    { id: 1, userId: 1, totalPrice: 10000, status: "completed" },
  ]),
  getActivations: vi.fn().mockResolvedValue([
    { id: 1, userId: 1, characterName: "Player1", status: "pending" },
  ]),
  createActivation: vi.fn().mockResolvedValue({ id: 1 }),
  createProduct: vi.fn().mockResolvedValue({ id: 1 }),
  updateProduct: vi.fn().mockResolvedValue({}),
  deleteProduct: vi.fn().mockResolvedValue({}),
  updateOrderStatus: vi.fn().mockResolvedValue({}),
  updateActivationStatus: vi.fn().mockResolvedValue({}),
  createRank: vi.fn().mockResolvedValue({ id: 1 }),
  getRanksByUserId: vi.fn().mockResolvedValue([]),
}));

type AdminUser = NonNullable<TrpcContext["user"]>;
type RegularUser = NonNullable<TrpcContext["user"]>;

function createAdminContext(): TrpcContext {
  const adminUser: AdminUser = {
    id: 1,
    openId: "admin-user",
    email: "admin@example.com",
    name: "Admin User",
    loginMethod: "manus",
    role: "admin",
    createdAt: new Date(),
    updatedAt: new Date(),
    lastSignedIn: new Date(),
  };

  return {
    user: adminUser,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {} as TrpcContext["res"],
  };
}

function createUserContext(): TrpcContext {
  const regularUser: RegularUser = {
    id: 2,
    openId: "regular-user",
    email: "user@example.com",
    name: "Regular User",
    loginMethod: "manus",
    role: "user",
    createdAt: new Date(),
    updatedAt: new Date(),
    lastSignedIn: new Date(),
  };

  return {
    user: regularUser,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {} as TrpcContext["res"],
  };
}

describe("Admin Dashboard Features", () => {
  describe("Statistics", () => {
    it("should return dashboard statistics for admin", async () => {
      const ctx = createAdminContext();
      const caller = appRouter.createCaller(ctx);

      const stats = await caller.admin.stats();

      expect(stats).toHaveProperty("totalOrders");
      expect(stats).toHaveProperty("totalRevenue");
      expect(stats).toHaveProperty("completedOrders");
      expect(stats).toHaveProperty("totalUsers");
      expect(stats.totalOrders).toBe(5);
      expect(stats.totalUsers).toBe(10);
    });

    it("should deny statistics access to non-admin users", async () => {
      const ctx = createUserContext();
      const caller = appRouter.createCaller(ctx);

      try {
        await caller.admin.stats();
        expect.fail("Should have thrown FORBIDDEN error");
      } catch (error: any) {
        expect(error.code).toBe("FORBIDDEN");
      }
    });
  });

  describe("Product Management", () => {
    it("should allow admin to create products", async () => {
      const ctx = createAdminContext();
      const caller = appRouter.createCaller(ctx);

      const result = await caller.admin.createProduct({
        name: "New Product",
        description: "A new product",
        price: 5000,
        category: "items",
        image: "https://example.com/image.jpg",
      });

      expect(result).toBeDefined();
    });

    it("should deny product creation to non-admin users", async () => {
      const ctx = createUserContext();
      const caller = appRouter.createCaller(ctx);

      try {
        await caller.admin.createProduct({
          name: "New Product",
          description: "A new product",
          price: 5000,
          category: "items",
        });
        expect.fail("Should have thrown FORBIDDEN error");
      } catch (error: any) {
        expect(error.code).toBe("FORBIDDEN");
      }
    });

    it("should allow admin to get all products", async () => {
      const ctx = createAdminContext();
      const caller = appRouter.createCaller(ctx);

      const products = await caller.admin.products();

      expect(Array.isArray(products)).toBe(true);
      expect(products.length).toBeGreaterThan(0);
    });

    it("should allow admin to update products", async () => {
      const ctx = createAdminContext();
      const caller = appRouter.createCaller(ctx);

      const result = await caller.admin.updateProduct({
        id: 1,
        name: "Updated Product",
        price: 7000,
      });

      expect(result).toBeDefined();
    });

    it("should allow admin to delete products", async () => {
      const ctx = createAdminContext();
      const caller = appRouter.createCaller(ctx);

      const result = await caller.admin.deleteProduct({ id: 1 });

      expect(result).toBeDefined();
    });
  });

  describe("Order Management", () => {
    it("should allow admin to view all orders", async () => {
      const ctx = createAdminContext();
      const caller = appRouter.createCaller(ctx);

      const orders = await caller.admin.orders();

      expect(Array.isArray(orders)).toBe(true);
    });

    it("should allow admin to update order status", async () => {
      const ctx = createAdminContext();
      const caller = appRouter.createCaller(ctx);

      const result = await caller.admin.updateOrderStatus({
        orderId: 1,
        status: "completed",
      });

      expect(result).toBeDefined();
    });

    it("should deny order management to non-admin users", async () => {
      const ctx = createUserContext();
      const caller = appRouter.createCaller(ctx);

      try {
        await caller.admin.orders();
        expect.fail("Should have thrown FORBIDDEN error");
      } catch (error: any) {
        expect(error.code).toBe("FORBIDDEN");
      }
    });
  });

  describe("Activation Management", () => {
    it("should allow admin to view all activations", async () => {
      const ctx = createAdminContext();
      const caller = appRouter.createCaller(ctx);

      const activations = await caller.admin.activations();

      expect(Array.isArray(activations)).toBe(true);
    });

    it("should allow admin to update activation status", async () => {
      const ctx = createAdminContext();
      const caller = appRouter.createCaller(ctx);

      const result = await caller.admin.updateActivationStatus({
        activationId: 1,
        status: "approved",
      });

      expect(result).toBeDefined();
    });

    it("should allow authenticated users to create activation requests", async () => {
      const ctx = createUserContext();
      const caller = appRouter.createCaller(ctx);

      const result = await caller.activation.create({
        characterName: "TestPlayer",
        email: "test@example.com",
        phone: "+1234567890",
      });

      expect(result).toBeDefined();
    });
  });

  describe("Rank Management", () => {
    it("should allow admin to assign ranks", async () => {
      const ctx = createAdminContext();
      const caller = appRouter.createCaller(ctx);

      const result = await caller.admin.assignRank({
        userId: 2,
        rankName: "VIP",
        reason: "Premium member",
      });

      expect(result).toBeDefined();
    });

    it("should allow admin to get user ranks", async () => {
      const ctx = createAdminContext();
      const caller = appRouter.createCaller(ctx);

      const ranks = await caller.admin.getUserRanks({ userId: 2 });

      expect(Array.isArray(ranks)).toBe(true);
    });

    it("should deny rank management to non-admin users", async () => {
      const ctx = createUserContext();
      const caller = appRouter.createCaller(ctx);

      try {
        await caller.admin.assignRank({
          userId: 1,
          rankName: "VIP",
        });
        expect.fail("Should have thrown FORBIDDEN error");
      } catch (error: any) {
        expect(error.code).toBe("FORBIDDEN");
      }
    });
  });

  describe("Role-Based Access Control", () => {
    it("should prevent non-admin users from accessing admin procedures", async () => {
      const ctx = createUserContext();
      const caller = appRouter.createCaller(ctx);

      const adminProcedures = [
        () => caller.admin.stats(),
        () => caller.admin.products(),
        () => caller.admin.orders(),
        () => caller.admin.activations(),
      ];

      for (const procedure of adminProcedures) {
        try {
          await procedure();
          expect.fail("Should have thrown FORBIDDEN error");
        } catch (error: any) {
          expect(error.code).toBe("FORBIDDEN");
        }
      }
    });

    it("should allow admin users to access all admin procedures", async () => {
      const ctx = createAdminContext();
      const caller = appRouter.createCaller(ctx);

      const stats = await caller.admin.stats();
      const products = await caller.admin.products();
      const orders = await caller.admin.orders();
      const activations = await caller.admin.activations();

      expect(stats).toBeDefined();
      expect(Array.isArray(products)).toBe(true);
      expect(Array.isArray(orders)).toBe(true);
      expect(Array.isArray(activations)).toBe(true);
    });
  });
});
