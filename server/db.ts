import { eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { InsertUser, users, activations, Activation, InsertActivation } from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

// Activation functions
export async function createActivation(activation: InsertActivation) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return db.insert(activations).values(activation);
}

export async function getActivationById(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const result = await db.select().from(activations).where(eq(activations.id, id)).limit(1);
  return result.length > 0 ? result[0] : null;
}

export async function getActivationsByDiscordId(discordId: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return db.select().from(activations).where(eq(activations.discordId, discordId));
}

export async function getActivationByStripePaymentId(paymentId: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const result = await db.select().from(activations).where(eq(activations.stripePaymentId, paymentId)).limit(1);
  return result.length > 0 ? result[0] : null;
}

export async function updateActivation(id: number, data: Partial<Activation>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return db.update(activations).set(data).where(eq(activations.id, id));
}

export async function getAllActivations() {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return db.select().from(activations);
}

// Staff functions
export async function addStaff(staffData: any) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return db.insert(activations).values(staffData);
}

export async function getStaffByEmail(email: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return null;
}

export async function getAllStaff() {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return [];
}

export async function removeStaff(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return { success: true };
}

// Owner password functions
export async function setOwnerPassword(passwordHash: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return { success: true };
}

export async function getOwnerPassword() {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return null;
}
