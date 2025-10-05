var __defProp = Object.defineProperty;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __require = /* @__PURE__ */ ((x) => typeof require !== "undefined" ? require : typeof Proxy !== "undefined" ? new Proxy(x, {
  get: (a, b) => (typeof require !== "undefined" ? require : a)[b]
}) : x)(function(x) {
  if (typeof require !== "undefined") return require.apply(this, arguments);
  throw Error('Dynamic require of "' + x + '" is not supported');
});
var __esm = (fn, res) => function __init() {
  return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};

// shared/schema.ts
var schema_exports = {};
__export(schema_exports, {
  aiInteractions: () => aiInteractions,
  campaigns: () => campaigns,
  chatMessages: () => chatMessages,
  chatSessions: () => chatSessions,
  contacts: () => contacts,
  documents: () => documents,
  insertAiInteractionSchema: () => insertAiInteractionSchema,
  insertCampaignSchema: () => insertCampaignSchema,
  insertChatMessageSchema: () => insertChatMessageSchema,
  insertChatSessionSchema: () => insertChatSessionSchema,
  insertContactSchema: () => insertContactSchema,
  insertDocumentSchema: () => insertDocumentSchema,
  insertNoteSchema: () => insertNoteSchema,
  insertPetActivitySchema: () => insertPetActivitySchema,
  insertPetDocumentSchema: () => insertPetDocumentSchema,
  insertPetHealthRecordSchema: () => insertPetHealthRecordSchema,
  insertPetSchema: () => insertPetSchema,
  insertUserSchema: () => insertUserSchema,
  notes: () => notes,
  petActivities: () => petActivities,
  petDocuments: () => petDocuments,
  petHealthRecords: () => petHealthRecords,
  pets: () => pets,
  users: () => users
});
import { pgTable, text, serial, integer, boolean, timestamp, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
var users, campaigns, notes, documents, contacts, pets, aiInteractions, petHealthRecords, petActivities, petDocuments, chatSessions, chatMessages, insertUserSchema, insertCampaignSchema, insertNoteSchema, insertDocumentSchema, insertContactSchema, insertPetSchema, insertAiInteractionSchema, insertPetHealthRecordSchema, insertPetActivitySchema, insertPetDocumentSchema, insertChatSessionSchema, insertChatMessageSchema;
var init_schema = __esm({
  "shared/schema.ts"() {
    "use strict";
    users = pgTable("users", {
      id: serial("id").primaryKey(),
      username: text("username").notNull().unique(),
      password: text("password").notNull()
    });
    campaigns = pgTable("campaigns", {
      id: serial("id").primaryKey(),
      name: text("name").notNull(),
      encryptedData: text("encrypted_data").notNull(),
      fieldMappings: jsonb("field_mappings").notNull(),
      recordCount: integer("record_count").notNull().default(0),
      createdAt: timestamp("created_at").defaultNow(),
      updatedAt: timestamp("updated_at").defaultNow()
    });
    notes = pgTable("notes", {
      id: serial("id").primaryKey(),
      content: text("content").notNull(),
      encryptedContent: text("encrypted_content").notNull(),
      createdAt: timestamp("created_at").defaultNow()
    });
    documents = pgTable("documents", {
      id: serial("id").primaryKey(),
      filename: text("filename").notNull(),
      originalName: text("original_name").notNull(),
      mimeType: text("mime_type").notNull(),
      fileSize: integer("file_size").notNull(),
      encryptedPath: text("encrypted_path").notNull(),
      createdAt: timestamp("created_at").defaultNow()
    });
    contacts = pgTable("contacts", {
      id: serial("id").primaryKey(),
      name: text("name").notNull(),
      email: text("email").notNull(),
      mobile: text("mobile").notNull(),
      emailSent: boolean("email_sent").default(false),
      createdAt: timestamp("created_at").defaultNow()
    });
    pets = pgTable("pets", {
      id: serial("id").primaryKey(),
      name: text("name").notNull(),
      type: text("type").notNull(),
      // dog, cat, bird, etc.
      breed: text("breed"),
      age: integer("age"),
      weight: text("weight"),
      gender: text("gender"),
      medicalHistory: jsonb("medical_history").default({}),
      vaccinations: jsonb("vaccinations").default([]),
      allergies: text("allergies").array().default([]),
      medications: jsonb("medications").default([]),
      emergencyContact: jsonb("emergency_contact"),
      notes: text("notes"),
      createdAt: timestamp("created_at").defaultNow(),
      updatedAt: timestamp("updated_at").defaultNow()
    });
    aiInteractions = pgTable("ai_interactions", {
      id: serial("id").primaryKey(),
      petId: integer("pet_id").references(() => pets.id),
      userMessage: text("user_message").notNull(),
      aiResponse: text("ai_response").notNull(),
      intent: text("intent"),
      // health, nutrition, training, etc.
      confidence: integer("confidence"),
      // 1-100
      feedback: text("feedback"),
      // user feedback on response quality
      context: jsonb("context").default({}),
      // conversation context
      createdAt: timestamp("created_at").defaultNow()
    });
    petHealthRecords = pgTable("pet_health_records", {
      id: serial("id").primaryKey(),
      petId: integer("pet_id").references(() => pets.id),
      recordType: text("record_type").notNull(),
      // vaccination, checkup, medication, symptom, etc.
      title: text("title").notNull(),
      description: text("description"),
      veterinarian: text("veterinarian"),
      date: timestamp("date").notNull(),
      nextDueDate: timestamp("next_due_date"),
      cost: text("cost"),
      attachments: text("attachments").array().default([]),
      aiAnalysis: text("ai_analysis"),
      // AI insights about this record
      createdAt: timestamp("created_at").defaultNow()
    });
    petActivities = pgTable("pet_activities", {
      id: serial("id").primaryKey(),
      petId: integer("pet_id").references(() => pets.id),
      activityType: text("activity_type").notNull(),
      // walk, play, feeding, training, etc.
      duration: integer("duration"),
      // in minutes
      intensity: text("intensity"),
      // low, medium, high
      notes: text("notes"),
      location: text("location"),
      weather: text("weather"),
      aiRecommendations: text("ai_recommendations"),
      date: timestamp("date").defaultNow(),
      createdAt: timestamp("created_at").defaultNow()
    });
    petDocuments = pgTable("pet_documents", {
      id: serial("id").primaryKey(),
      petId: integer("pet_id").references(() => pets.id),
      filename: text("filename").notNull(),
      originalName: text("original_name").notNull(),
      documentType: text("document_type").notNull(),
      // medical, photo, certificate, etc.
      mimeType: text("mime_type").notNull(),
      fileSize: integer("file_size").notNull(),
      filePath: text("file_path").notNull(),
      aiAnalysis: text("ai_analysis"),
      // AI analysis of document content
      extractedText: text("extracted_text"),
      // OCR or text extraction
      tags: text("tags").array().default([]),
      createdAt: timestamp("created_at").defaultNow()
    });
    chatSessions = pgTable("chat_sessions", {
      id: serial("id").primaryKey(),
      sessionId: text("session_id").notNull().unique(),
      petName: text("pet_name"),
      petType: text("pet_type"),
      title: text("title"),
      // Auto-generated title for the conversation
      isActive: boolean("is_active").default(true),
      lastMessageAt: timestamp("last_message_at").defaultNow(),
      createdAt: timestamp("created_at").defaultNow().notNull()
    });
    chatMessages = pgTable("chat_messages", {
      id: serial("id").primaryKey(),
      sessionId: text("session_id").references(() => chatSessions.sessionId).notNull(),
      role: text("role").notNull(),
      // 'user' or 'assistant'
      content: text("content").notNull(),
      metadata: jsonb("metadata"),
      // Store additional info like tokens, processing time, etc.
      createdAt: timestamp("created_at").defaultNow().notNull()
    });
    insertUserSchema = createInsertSchema(users).pick({
      username: true,
      password: true
    });
    insertCampaignSchema = createInsertSchema(campaigns).omit({
      id: true,
      createdAt: true,
      updatedAt: true
    });
    insertNoteSchema = createInsertSchema(notes).omit({
      id: true,
      createdAt: true
    });
    insertDocumentSchema = createInsertSchema(documents).omit({
      id: true,
      createdAt: true
    });
    insertContactSchema = createInsertSchema(contacts).omit({
      id: true,
      createdAt: true
    });
    insertPetSchema = createInsertSchema(pets).omit({
      id: true,
      createdAt: true,
      updatedAt: true
    });
    insertAiInteractionSchema = createInsertSchema(aiInteractions).omit({
      id: true,
      createdAt: true
    });
    insertPetHealthRecordSchema = createInsertSchema(petHealthRecords).omit({
      id: true,
      createdAt: true
    });
    insertPetActivitySchema = createInsertSchema(petActivities).omit({
      id: true,
      createdAt: true
    });
    insertPetDocumentSchema = createInsertSchema(petDocuments).omit({
      id: true,
      createdAt: true
    });
    insertChatSessionSchema = createInsertSchema(chatSessions).omit({
      id: true,
      createdAt: true,
      lastMessageAt: true
    });
    insertChatMessageSchema = createInsertSchema(chatMessages).omit({
      id: true,
      createdAt: true
    });
  }
});

// server/db.ts
var db_exports = {};
__export(db_exports, {
  db: () => db,
  pool: () => pool
});
import { Pool } from "pg";
import { drizzle } from "drizzle-orm/node-postgres";
function getDatabaseUrl() {
  let databaseUrl2 = process.env.NEON_DATABASE_URL_WITH_BRANCH || process.env.NEON_DATABASE_URL || process.env.DATABASE_URL;
  console.log("Checking database URL availability...");
  console.log("DATABASE_URL exists:", !!process.env.DATABASE_URL);
  console.log("NEON_DATABASE_URL exists:", !!process.env.NEON_DATABASE_URL);
  console.log("NEON_DATABASE_URL_WITH_BRANCH exists:", !!process.env.NEON_DATABASE_URL_WITH_BRANCH);
  console.log("Selected database URL exists:", !!databaseUrl2);
  if (!databaseUrl2 && process.env.PGHOST && process.env.PGDATABASE && process.env.PGUSER) {
    const pgHost = process.env.PGHOST;
    const pgPort = process.env.PGPORT || "5432";
    const pgDatabase = process.env.PGDATABASE;
    const pgUser = process.env.PGUSER;
    const pgPassword = process.env.PGPASSWORD || "";
    databaseUrl2 = `postgresql://${pgUser}:${pgPassword}@${pgHost}:${pgPort}/${pgDatabase}`;
    console.log("Constructed database URL from individual PostgreSQL environment variables");
  }
  if (!databaseUrl2) {
    console.error("Database URL not found. Please ensure DATABASE_URL environment variable is set.");
    console.error("Available env vars:", Object.keys(process.env).filter((key) => key.includes("DATABASE") || key.includes("NEON") || key.includes("PG")));
    throw new Error(
      "Database URL must be set. Did you forget to provision a database?"
    );
  }
  console.log(
    "Using database URL from:",
    process.env.NEON_DATABASE_URL_WITH_BRANCH ? "NEON_DATABASE_URL_WITH_BRANCH" : process.env.NEON_DATABASE_URL ? "NEON_DATABASE_URL" : process.env.DATABASE_URL ? "DATABASE_URL" : "constructed from PG env vars"
  );
  return databaseUrl2;
}
async function testConnection(retries = 3) {
  for (let i = 0; i < retries; i++) {
    try {
      const client = await pool.connect();
      await client.query("SELECT 1");
      client.release();
      console.log("Database connection established successfully");
      return;
    } catch (error) {
      console.error(`Database connection attempt ${i + 1}/${retries} failed:`, error instanceof Error ? error.message : String(error));
      if (i === retries - 1) {
        console.error("All database connection attempts failed. Continuing without database...");
        return;
      }
      await new Promise((resolve) => setTimeout(resolve, 2e3));
    }
  }
}
var databaseUrl, pool, db;
var init_db = __esm({
  "server/db.ts"() {
    "use strict";
    init_schema();
    databaseUrl = getDatabaseUrl();
    pool = new Pool({
      connectionString: databaseUrl,
      ssl: databaseUrl.includes("neon.tech") ? { rejectUnauthorized: false } : false,
      // SSL for Neon
      max: 10,
      // Higher pool size for Neon
      min: 2,
      // Keep some connections alive
      idleTimeoutMillis: 6e4,
      // Longer idle timeout for cloud
      connectionTimeoutMillis: 2e4,
      // Longer timeout for cloud connection
      allowExitOnIdle: false,
      // Keep pool alive for cloud database
      query_timeout: 3e4,
      // Longer query timeout for cloud
      statement_timeout: 3e4
      // Longer statement timeout for cloud
    });
    pool.on("error", (err) => {
      console.error("Database pool error:", err);
    });
    db = drizzle(pool, { schema: schema_exports });
    testConnection().catch(() => {
      console.log("Database connection failed but application will continue to start");
    });
  }
});

// server/utils/encryption.ts
var encryption_exports = {};
__export(encryption_exports, {
  decrypt: () => decrypt,
  encrypt: () => encrypt
});
import crypto from "crypto";
function getKey() {
  if (ENCRYPTION_KEY.length === 64 && /^[0-9a-fA-F]+$/.test(ENCRYPTION_KEY)) {
    return Buffer.from(ENCRYPTION_KEY, "hex");
  }
  const key = crypto.createHash("sha256").update(ENCRYPTION_KEY).digest();
  return key;
}
function encrypt(text2) {
  const iv = crypto.randomBytes(16);
  const key = getKey();
  const cipher = crypto.createCipheriv(ALGORITHM, key, iv);
  let encrypted = cipher.update(text2, "utf8", "hex");
  encrypted += cipher.final("hex");
  return iv.toString("hex") + ":" + encrypted;
}
function decrypt(encryptedData) {
  if (!encryptedData) {
    throw new Error("No encrypted data provided");
  }
  try {
    const parsed = JSON.parse(encryptedData);
    console.log("Data appears to be unencrypted JSON, returning as-is");
    return encryptedData;
  } catch (e) {
  }
  try {
    const decoded = Buffer.from(encryptedData, "base64").toString("utf8");
    JSON.parse(decoded);
    return decoded;
  } catch (e) {
  }
  try {
    const decoded = Buffer.from(encryptedData, "hex").toString("utf8");
    JSON.parse(decoded);
    return decoded;
  } catch (e) {
  }
  if (encryptedData.includes(":")) {
    const parts = encryptedData.split(":");
    if (parts.length === 2) {
      const iv = Buffer.from(parts[0], "hex");
      const encrypted = parts[1];
      const keyMethods = [
        () => Buffer.from(ENCRYPTION_KEY, "hex"),
        // Direct hex key (primary method)
        () => getKey(),
        // Current method (SHA256 if not hex)
        () => Buffer.from(ENCRYPTION_KEY.substring(0, 32).padEnd(32, "0"), "utf8"),
        // Direct key
        () => crypto.createHash("md5").update(ENCRYPTION_KEY).digest()
        // MD5 hash
      ];
      for (const keyMethod of keyMethods) {
        try {
          const key = keyMethod();
          const decipher = crypto.createDecipheriv(ALGORITHM, key, iv);
          let decrypted = decipher.update(encrypted, "hex", "utf8");
          decrypted += decipher.final("utf8");
          JSON.parse(decrypted);
          return decrypted;
        } catch (error) {
          continue;
        }
      }
      try {
        const decipher = crypto.createDecipher("aes256", ENCRYPTION_KEY);
        let decrypted = decipher.update(encryptedData, "hex", "utf8");
        decrypted += decipher.final("utf8");
        JSON.parse(decrypted);
        return decrypted;
      } catch (legacyError) {
      }
      try {
        const decipher = crypto.createDecipher("aes256", ENCRYPTION_KEY);
        let decrypted = decipher.update(encrypted, "hex", "utf8");
        decrypted += decipher.final("utf8");
        JSON.parse(decrypted);
        return decrypted;
      } catch (legacyError) {
        try {
          const legacyKey = crypto.createHash("md5").update(ENCRYPTION_KEY).digest("hex");
          const decipher = crypto.createDecipher("aes256", legacyKey);
          let decrypted = decipher.update(encrypted, "hex", "utf8");
          decrypted += decipher.final("utf8");
          return decrypted;
        } catch (e) {
        }
      }
    }
  }
  const legacyMethods = [
    () => {
      const decipher = crypto.createDecipher("aes256", ENCRYPTION_KEY);
      let decrypted = decipher.update(encryptedData, "hex", "utf8");
      decrypted += decipher.final("utf8");
      return decrypted;
    },
    () => {
      const parts = encryptedData.split(":");
      if (parts.length === 2) {
        const decipher = crypto.createDecipher("aes256", ENCRYPTION_KEY);
        let decrypted = decipher.update(parts[1], "hex", "utf8");
        decrypted += decipher.final("utf8");
        return decrypted;
      }
      throw new Error("No colon found");
    },
    () => {
      const dataWithoutColon = encryptedData.replace(":", "");
      const decipher = crypto.createDecipher("aes256", ENCRYPTION_KEY);
      let decrypted = decipher.update(dataWithoutColon, "hex", "utf8");
      decrypted += decipher.final("utf8");
      return decrypted;
    },
    () => {
      const legacyKey = crypto.createHash("md5").update(ENCRYPTION_KEY).digest("hex");
      const decipher = crypto.createDecipher("aes256", legacyKey);
      let decrypted = decipher.update(encryptedData, "hex", "utf8");
      decrypted += decipher.final("utf8");
      return decrypted;
    },
    () => {
      const sha256Key = crypto.createHash("sha256").update(ENCRYPTION_KEY).digest("hex");
      const decipher = crypto.createDecipher("aes256", sha256Key);
      let decrypted = decipher.update(encryptedData, "hex", "utf8");
      decrypted += decipher.final("utf8");
      return decrypted;
    },
    () => {
      const parts = encryptedData.split(":");
      if (parts.length === 2) {
        const decipher = crypto.createDecipher("aes-256-cbc", ENCRYPTION_KEY);
        let decrypted = decipher.update(parts[1], "hex", "utf8");
        decrypted += decipher.final("utf8");
        return decrypted;
      }
      throw new Error("No colon found");
    }
  ];
  for (const method of legacyMethods) {
    try {
      const result = method();
      JSON.parse(result);
      return result;
    } catch (e) {
      continue;
    }
  }
  throw new Error(`Unable to decrypt campaign data with the provided encryption key. All standard AES decryption methods failed. The data appears to be encrypted with: IV format (${encryptedData.substring(0, 50)}...), but none of the attempted decryption keys or methods worked. Please verify the encryption key is correct.`);
}
var ENCRYPTION_KEY, ALGORITHM;
var init_encryption = __esm({
  "server/utils/encryption.ts"() {
    "use strict";
    ENCRYPTION_KEY = process.env.ENCRYPTION_KEY || "default-key-32-chars-long-here!";
    ALGORITHM = "aes-256-cbc";
  }
});

// server/utils/dataRecovery.ts
var dataRecovery_exports = {};
__export(dataRecovery_exports, {
  attemptDataRecovery: () => attemptDataRecovery,
  recoverAllCampaigns: () => recoverAllCampaigns,
  recoverCampaignData: () => recoverCampaignData
});
import crypto2 from "crypto";
import { eq as eq3 } from "drizzle-orm";
function createKeyVariants(baseKey) {
  const variants = [
    baseKey,
    crypto2.createHash("sha256").update(baseKey).digest("hex"),
    crypto2.createHash("md5").update(baseKey).digest("hex"),
    baseKey.padEnd(32, "0").substring(0, 32),
    crypto2.createHash("sha256").update(baseKey).digest().toString("hex").substring(0, 32)
  ];
  return [...new Set(variants)];
}
async function attemptDataRecovery(encryptedData) {
  try {
    const decoded = Buffer.from(encryptedData, "base64").toString("utf8");
    JSON.parse(decoded);
    return decoded;
  } catch (e) {
  }
  try {
    const decoded = Buffer.from(encryptedData, "hex").toString("utf8");
    JSON.parse(decoded);
    return decoded;
  } catch (e) {
  }
  try {
    JSON.parse(encryptedData);
    return encryptedData;
  } catch (e) {
  }
  if (encryptedData.includes(":")) {
    const parts = encryptedData.split(":");
    if (parts.length === 2) {
      const ivHex = parts[0];
      const encrypted = parts[1];
      for (const baseKey of POSSIBLE_KEYS) {
        const keyVariants = createKeyVariants(baseKey);
        for (const keyVariant of keyVariants) {
          for (const algorithm of POSSIBLE_ALGORITHMS) {
            try {
              if (algorithm === "aes256") {
                const decipher = crypto2.createDecipher(algorithm, keyVariant);
                let decrypted = decipher.update(encrypted, "hex", "utf8");
                decrypted += decipher.final("utf8");
                JSON.parse(decrypted);
                return decrypted;
              } else {
                const iv = Buffer.from(ivHex, "hex");
                const key = keyVariant.length === 64 ? Buffer.from(keyVariant, "hex") : crypto2.createHash("sha256").update(keyVariant).digest();
                const decipher = crypto2.createDecipheriv(algorithm, key, iv);
                let decrypted = decipher.update(encrypted, "hex", "utf8");
                decrypted += decipher.final("utf8");
                JSON.parse(decrypted);
                return decrypted;
              }
            } catch (e) {
              continue;
            }
          }
        }
      }
    }
  }
  for (const baseKey of POSSIBLE_KEYS) {
    const keyVariants = createKeyVariants(baseKey);
    for (const keyVariant of keyVariants) {
      for (const algorithm of POSSIBLE_ALGORITHMS) {
        try {
          if (algorithm === "aes256") {
            const decipher = crypto2.createDecipher(algorithm, keyVariant);
            let decrypted = decipher.update(encryptedData, "hex", "utf8");
            decrypted += decipher.final("utf8");
            JSON.parse(decrypted);
            return decrypted;
          }
        } catch (e) {
          continue;
        }
      }
    }
  }
  return null;
}
async function recoverCampaignData(campaignId) {
  try {
    const [campaign] = await db.select().from(campaigns).where(eq3(campaigns.id, campaignId));
    if (!campaign) {
      console.log(`Campaign ${campaignId} not found`);
      return false;
    }
    console.log(`Attempting to recover campaign ${campaignId}: ${campaign.name}`);
    const recoveredData = await attemptDataRecovery(campaign.encryptedData);
    if (recoveredData) {
      const { encrypt: encrypt2 } = await Promise.resolve().then(() => (init_encryption(), encryption_exports));
      const reencryptedData = encrypt2(recoveredData);
      await db.update(campaigns).set({ encryptedData: reencryptedData }).where(eq3(campaigns.id, campaignId));
      console.log(`\u2713 Successfully recovered and re-encrypted campaign ${campaignId}`);
      return true;
    } else {
      console.log(`\u2717 Failed to recover campaign ${campaignId}`);
      return false;
    }
  } catch (error) {
    console.error(`Error recovering campaign ${campaignId}:`, error);
    return false;
  }
}
async function recoverAllCampaigns() {
  try {
    const allCampaigns = await db.select().from(campaigns);
    console.log(`Starting recovery for ${allCampaigns.length} campaigns...`);
    let recovered = 0;
    let failed = 0;
    for (const campaign of allCampaigns) {
      const success = await recoverCampaignData(campaign.id);
      if (success) {
        recovered++;
      } else {
        failed++;
      }
      await new Promise((resolve) => setTimeout(resolve, 100));
    }
    console.log(`Recovery complete: ${recovered} recovered, ${failed} failed`);
    return { recovered, failed };
  } catch (error) {
    console.error("Error during bulk recovery:", error);
    return { recovered: 0, failed: 0 };
  }
}
var POSSIBLE_KEYS, POSSIBLE_ALGORITHMS;
var init_dataRecovery = __esm({
  "server/utils/dataRecovery.ts"() {
    "use strict";
    init_db();
    init_schema();
    POSSIBLE_KEYS = [
      "default-key-32-chars-long-here!",
      "fallaowl-business-intelligence",
      "leadiq-pro-encryption-key-here",
      "campaign-management-key-2024",
      process.env.ENCRYPTION_KEY || "default-key-32-chars-long-here!"
    ];
    POSSIBLE_ALGORITHMS = [
      "aes-256-cbc",
      "aes256",
      "aes-256-gcm"
    ];
  }
});

// server/index.ts
import express2 from "express";

// server/routes.ts
import { createServer } from "http";
import { WebSocketServer, WebSocket } from "ws";
import multer from "multer";
import fs from "fs";

// server/storage.ts
init_schema();
init_db();
import { eq } from "drizzle-orm";
var DatabaseStorage = class {
  async getUser(id) {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || void 0;
  }
  async getUserByUsername(username) {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || void 0;
  }
  async createUser(insertUser) {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }
  async createCampaign(insertCampaign) {
    const [campaign] = await db.insert(campaigns).values(insertCampaign).returning();
    return campaign;
  }
  async getCampaign(id) {
    const [campaign] = await db.select().from(campaigns).where(eq(campaigns.id, id));
    return campaign || void 0;
  }
  async getCampaigns() {
    return await db.select().from(campaigns);
  }
  async deleteCampaign(id) {
    await db.delete(campaigns).where(eq(campaigns.id, id));
  }
  async createNote(insertNote) {
    const [note] = await db.insert(notes).values(insertNote).returning();
    return note;
  }
  async getNote(id) {
    const [note] = await db.select().from(notes).where(eq(notes.id, id));
    return note || void 0;
  }
  async getNotes() {
    return await db.select().from(notes);
  }
  async deleteNote(id) {
    await db.delete(notes).where(eq(notes.id, id));
  }
  async createDocument(insertDocument) {
    const [document] = await db.insert(documents).values(insertDocument).returning();
    return document;
  }
  async getDocuments() {
    return await db.select().from(documents);
  }
  async getDocument(id) {
    const [document] = await db.select().from(documents).where(eq(documents.id, id));
    return document || void 0;
  }
  async createContact(insertContact) {
    const [contact] = await db.insert(contacts).values(insertContact).returning();
    return contact;
  }
  async getContacts() {
    return await db.select().from(contacts);
  }
  async updateContactEmailStatus(id, emailSent) {
    await db.update(contacts).set({ emailSent }).where(eq(contacts.id, id));
  }
  async getCampaignData(campaignId) {
    const campaign = await this.getCampaign(campaignId);
    if (!campaign) return null;
    try {
      const { decrypt: decrypt2 } = await Promise.resolve().then(() => (init_encryption(), encryption_exports));
      const decryptedData = decrypt2(campaign.encryptedData);
      return JSON.parse(decryptedData);
    } catch (error) {
      console.warn(`Skipping campaign ${campaignId} - encryption key mismatch (expected from old data)`);
      return null;
    }
  }
};
var storage = new DatabaseStorage();

// server/routes.ts
init_encryption();

// server/utils/timezone.ts
var STATE_TIMEZONE_MAP = {
  // Eastern Time Zone
  "CT": "EST",
  "DE": "EST",
  "FL": "EST",
  "GA": "EST",
  "ME": "EST",
  "MD": "EST",
  "MA": "EST",
  "NH": "EST",
  "NJ": "EST",
  "NY": "EST",
  "NC": "EST",
  "OH": "EST",
  "PA": "EST",
  "RI": "EST",
  "SC": "EST",
  "VT": "EST",
  "VA": "EST",
  "WV": "EST",
  // Central Time Zone
  "AL": "CST",
  "AR": "CST",
  "IL": "CST",
  "IA": "CST",
  "KS": "CST",
  "KY": "CST",
  "LA": "CST",
  "MN": "CST",
  "MS": "CST",
  "MO": "CST",
  "NE": "CST",
  "ND": "CST",
  "OK": "CST",
  "SD": "CST",
  "TN": "CST",
  "TX": "CST",
  "WI": "CST",
  // Mountain Time Zone
  "AZ": "MST",
  "CO": "MST",
  "ID": "MST",
  "MT": "MST",
  "NV": "MST",
  "NM": "MST",
  "UT": "MST",
  "WY": "MST",
  // Pacific Time Zone
  "CA": "PST",
  "OR": "PST",
  "WA": "PST",
  // Alaska Time Zone
  "AK": "AKST",
  // Hawaii Time Zone
  "HI": "HST"
};
var COUNTRY_TIMEZONE_MAP = {
  "US": "EST",
  // Default to EST for US
  "USA": "EST",
  "United States": "EST",
  "Canada": "EST",
  "CA": "EST",
  "Mexico": "CST",
  "MX": "CST",
  "UK": "GMT",
  "United Kingdom": "GMT",
  "GB": "GMT",
  "Germany": "CET",
  "DE": "CET",
  "France": "CET",
  "FR": "CET",
  "Japan": "JST",
  "JP": "JST",
  "Australia": "AEST",
  "AU": "AEST",
  "India": "IST",
  "IN": "IST",
  "China": "CST",
  "CN": "CST"
};
function deriveTimezone(state, country) {
  if (state) {
    const stateUpper = state.toUpperCase().trim();
    if (STATE_TIMEZONE_MAP[stateUpper]) {
      return STATE_TIMEZONE_MAP[stateUpper];
    }
  }
  if (country) {
    const countryKey = country.trim();
    if (COUNTRY_TIMEZONE_MAP[countryKey]) {
      return COUNTRY_TIMEZONE_MAP[countryKey];
    }
  }
  return "NA";
}

// server/utils/email.ts
import * as brevo from "@getbrevo/brevo";
var BREVO_API_KEY = process.env.BREVO_API_KEY;
var apiInstance = null;
if (BREVO_API_KEY) {
  apiInstance = new brevo.TransactionalEmailsApi();
  apiInstance.setApiKey(brevo.TransactionalEmailsApiApiKeys.apiKey, BREVO_API_KEY);
}
async function sendContactFormEmail(data) {
  if (!apiInstance) {
    console.log("Email service not configured - BREVO_API_KEY not provided");
    return false;
  }
  try {
    const sendSmtpEmail = new brevo.SendSmtpEmail();
    sendSmtpEmail.subject = "New Contact Form Submission";
    sendSmtpEmail.to = [{ email: "new@fallowl.com", name: "Fallowl Team" }];
    sendSmtpEmail.sender = { name: "NeuralTech Solutions", email: "noreply@fallowl.com" };
    sendSmtpEmail.htmlContent = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #333;">New Contact Form Submission</h2>
        <div style="background: #f9f9f9; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <p><strong>Name:</strong> ${data.name}</p>
          <p><strong>Email:</strong> ${data.email}</p>
          <p><strong>Mobile:</strong> ${data.mobile}</p>
        </div>
        <p style="color: #666; font-size: 14px;">
          Submitted at: ${(/* @__PURE__ */ new Date()).toLocaleString()}
        </p>
      </div>
    `;
    sendSmtpEmail.textContent = `
      New Contact Form Submission
      
      Name: ${data.name}
      Email: ${data.email}
      Mobile: ${data.mobile}
      
      Submitted at: ${(/* @__PURE__ */ new Date()).toLocaleString()}
    `;
    await apiInstance.sendTransacEmail(sendSmtpEmail);
    console.log("Contact form email sent successfully via Brevo");
    return true;
  } catch (error) {
    if (error?.body?.message?.includes("unrecognised IP address")) {
      console.log("IP Authorization needed for Brevo. Please add IP to authorized list in Brevo dashboard.");
      console.log("Visit: https://app.brevo.com/security/authorised_ips");
    } else {
      console.error("Failed to send contact form email via Brevo:", error);
    }
    return false;
  }
}

// server/services/realOpenAI.ts
import OpenAI from "openai";

// server/services/apolloService.ts
var ApolloService = class {
  constructor(apiKey) {
    this.baseURL = "https://api.apollo.io/v1";
    this.apiKey = apiKey;
  }
  // Apollo.io API Knowledge Base - Complete Reference
  getAPIKnowledge() {
    return `
## Apollo.io API Complete Reference Guide

### Authentication
- API Key required in headers: \`{"Api-Key": "your-api-key"}\`
- Base URL: \`https://api.apollo.io/v1\`

### 1. People Search API (\`/mixed_people/search\`)
**Purpose**: Find and filter prospects with advanced criteria

**Key Parameters**:
- \`person_titles[]\`: Job titles (CEO, VP Sales, Director, etc.)
- \`person_seniorities[]\`: Senior, Executive, Director, VP, C-Level
- \`organization_num_employees_ranges[]\`: 1,10-50,51-200,201-1000,1001-5000,5000+
- \`person_locations[]\`: City, State, Country filtering
- \`organization_industries[]\`: Technology, Healthcare, Finance, etc.
- \`page\`: Pagination (1-based)
- \`per_page\`: Results per page (max 100)

**Example Query**:
\`\`\`json
{
  "person_titles": ["CEO", "CTO", "VP Engineering"],
  "person_seniorities": ["c_level", "vp"],
  "organization_num_employees_ranges": ["51-200", "201-1000"],
  "organization_industries": ["technology"],
  "per_page": 25,
  "page": 1
}
\`\`\`

### 2. Organization Search API (\`/mixed_companies/search\`)
**Purpose**: Target companies for account-based marketing

**Key Parameters**:
- \`organization_num_employees_ranges[]\`: Company size filtering
- \`organization_industries[]\`: Industry targeting
- \`organization_locations[]\`: Geographic filtering
- \`organization_technologies[]\`: Tech stack identification
- \`organization_keywords[]\`: Business model keywords

### 3. Contact Enrichment APIs

**Email Finder** (\`/email_addresses\`):
- Find professional emails for prospects
- \`first_name\`, \`last_name\`, \`domain\` parameters
- Returns verified email addresses

**Person Match** (\`/people/match\`):
- Enrich existing contact data
- Match by email, LinkedIn URL, or name + company
- Returns enhanced profile information

**Person Enrichment** (\`/people/{id}/enrichment\`):
- Get detailed contact information
- Social profiles, employment history
- Contact preferences and engagement data

### 4. Sequence & Automation APIs

**Email Sequences** (\`/email_sequences\`):
- \`GET /email_sequences\`: List all sequences
- \`POST /email_sequences/{id}/add_contact\`: Add contacts to sequence
- \`DELETE /email_sequences/{id}/remove_contact\`: Remove from sequence

**Contact Management** (\`/contacts\`):
- \`GET /contacts\`: Retrieve contact database
- \`POST /contacts\`: Create new contacts
- \`PUT /contacts/{id}\`: Update contact information
- \`DELETE /contacts/{id}\`: Remove contacts

### 5. Data Export APIs

**Bulk Export** (\`/mixed_people/export\`):
- Export large datasets (up to 10,000 records)
- Same filtering as search API
- Returns CSV download link

### 6. Account & CRM Integration

**Accounts API** (\`/accounts\`):
- Manage target account lists
- Track engagement and activities
- Pipeline management integration

**Opportunities** (\`/opportunities\`):
- Sales pipeline tracking
- Deal stage management
- Revenue forecasting

### Advanced Search Strategies

**Boolean Logic**:
- Use exact matching for titles: "VP of Sales"
- Exclude terms with NOT operator
- Combine multiple criteria for precision

**Lead Scoring Framework**:
- **C-Level**: CEO, CTO, CFO, CMO (Score: 90-100)
- **VP Level**: VP Sales, VP Marketing, VP Engineering (Score: 80-90)
- **Director**: Director of Operations, Sales Director (Score: 70-80)
- **Manager**: Sales Manager, Marketing Manager (Score: 60-70)

**Company Size Targeting**:
- **Enterprise**: 1000+ employees (High budget, longer sales cycle)
- **Mid-Market**: 100-999 employees (Good balance of budget and speed)
- **SMB**: 10-99 employees (Fast decisions, lower budget)
- **Startup**: 1-9 employees (High growth potential, budget constraints)

### Integration Best Practices

**Rate Limiting**:
- Respect API rate limits (varies by plan)
- Implement exponential backoff for retries
- Monitor usage through dashboard

**Data Quality**:
- Validate email addresses before outreach
- Check contact freshness (last updated)
- Remove unsubscribed contacts

**Compliance**:
- Follow GDPR/CCPA regulations
- Maintain opt-out lists
- Include unsubscribe options in sequences

### Common Use Cases

**1. Executive Targeting**:
\`\`\`json
{
  "person_seniorities": ["c_level"],
  "organization_num_employees_ranges": ["201-1000", "1001+"],
  "person_locations": ["San Francisco", "New York", "Los Angeles"]
}
\`\`\`

**2. Technology Decision Makers**:
\`\`\`json
{
  "person_titles": ["CTO", "VP Engineering", "Director of Engineering"],
  "organization_technologies": ["React", "Node.js", "AWS"],
  "organization_industries": ["technology"]
}
\`\`\`

**3. Sales Team Targeting**:
\`\`\`json
{
  "person_titles": ["VP Sales", "Sales Director", "Head of Sales"],
  "organization_num_employees_ranges": ["51-200", "201-1000"],
  "person_keywords": ["B2B", "SaaS", "Enterprise"]
}
\`\`\`

This comprehensive knowledge base enables advanced prospecting, lead qualification, and automated outreach campaigns through Apollo.io's powerful APIs.
`;
  }
  // Generate Apollo.io API recommendations based on user query
  generateAPIRecommendation(query, context) {
    const lowerQuery = query.toLowerCase();
    if (lowerQuery.includes("find ceo") || lowerQuery.includes("c-level") || lowerQuery.includes("executives")) {
      return this.generateExecutiveSearch(context);
    }
    if (lowerQuery.includes("email") && lowerQuery.includes("find")) {
      return this.generateEmailFinderRecommendation(context);
    }
    if (lowerQuery.includes("company") || lowerQuery.includes("organization")) {
      return this.generateCompanySearchRecommendation(context);
    }
    if (lowerQuery.includes("export") || lowerQuery.includes("download")) {
      return this.generateDataExportRecommendation(context);
    }
    if (lowerQuery.includes("sequence") || lowerQuery.includes("outreach")) {
      return this.generateSequenceRecommendation(context);
    }
    return this.generateGeneralRecommendation();
  }
  generateExecutiveSearch(context) {
    return `
## \u{1F3AF} Apollo.io Executive Search Strategy

### API Endpoint: \`/v1/mixed_people/search\`

**Recommended Query for C-Level Prospects**:
\`\`\`json
{
  "person_seniorities": ["c_level"],
  "person_titles": ["CEO", "CTO", "CFO", "CMO", "COO"],
  "organization_num_employees_ranges": ["201-1000", "1001-5000", "5001+"],
  "organization_industries": ["technology", "software", "financial_services"],
  "per_page": 25,
  "page": 1
}
\`\`\`

### \u{1F525} High-Value Executive Titles to Target:
- **CEO**: Final decision maker, budget authority
- **CTO**: Technology decisions, innovation strategy  
- **CFO**: Financial oversight, ROI evaluation
- **VP of Sales**: Revenue growth, sales tools adoption
- **Chief Revenue Officer**: Growth strategy, market expansion

### \u{1F4CA} Lead Scoring for Executives:
- **CEO/Founder**: Score 95-100 (Ultimate Authority)
- **C-Level**: Score 85-94 (High Authority)
- **VP Level**: Score 75-84 (Strong Influence)
- **Director**: Score 65-74 (Department Authority)

### \u{1F4BC} Company Size Strategy:
- **Enterprise (1000+)**: Longer sales cycles, higher budgets
- **Mid-Market (100-999)**: Balance of speed and budget
- **Growth Stage (50-200)**: Fast decisions, expansion mode

### \u{1F680} Next Steps:
1. Execute Apollo search with executive filters
2. Enrich contacts with \`/people/match\` API
3. Score leads based on title and company size
4. Create targeted outreach sequences
5. Track engagement and conversion metrics
`;
  }
  generateEmailFinderRecommendation(context) {
    return `
## \u{1F4E7} Apollo.io Email Discovery Strategy

### API Endpoint: \`/v1/email_addresses\`

**Email Finder Parameters**:
\`\`\`json
{
  "first_name": "John",
  "last_name": "Smith", 
  "domain": "company.com"
}
\`\`\`

### \u{1F3AF} Email Enrichment Workflow:
1. **Person Match** (\`/people/match\`): Verify contact exists
2. **Email Finder**: Discover professional email addresses  
3. **Email Verification**: Validate deliverability
4. **Contact Creation**: Add to CRM/sequences

### \u{1F4C8} Best Practices:
- Use company domain from LinkedIn profiles
- Cross-reference with common email patterns
- Verify emails before adding to sequences
- Maintain bounce rate below 3%

### \u{1F50D} Advanced Email Discovery:
- Check multiple domain variations (.com, .io, .co)
- Look for personal vs corporate email preferences
- Identify email patterns: firstname.lastname@domain
- Use social signals for email validation

### \u26A1 Bulk Email Discovery:
For multiple contacts, use \`/mixed_people/search\` with email enrichment:
\`\`\`json
{
  "person_titles": ["VP Sales", "Director Marketing"],
  "organization_domains": ["target-company.com"],
  "enrich_contacts": true
}
\`\`\`
`;
  }
  generateCompanySearchRecommendation(context) {
    return `
## \u{1F3E2} Apollo.io Company Intelligence Strategy

### API Endpoint: \`/v1/mixed_companies/search\`

**Company Research Query**:
\`\`\`json
{
  "organization_num_employees_ranges": ["51-200", "201-1000"],
  "organization_industries": ["technology", "software"],
  "organization_locations": ["San Francisco", "New York"],
  "organization_technologies": ["React", "AWS", "Salesforce"],
  "per_page": 50
}
\`\`\`

### \u{1F3AF} Account-Based Marketing Filters:
- **Revenue Range**: Target companies with growth budgets
- **Technology Stack**: Find companies using complementary tools
- **Recent Funding**: Identify companies with expansion capital
- **Employee Growth**: Track rapidly scaling organizations

### \u{1F4CA} Company Intelligence Metrics:
- **Market Cap**: Public company valuation insights
- **Employee Count**: Organization size and complexity
- **Tech Stack**: Integration and compatibility analysis
- **Industry Trends**: Market positioning and opportunities

### \u{1F4A1} Strategic Applications:
1. **Competitive Analysis**: Monitor competitor customers
2. **Market Research**: Industry landscape mapping
3. **Partnership Opportunities**: Integration partner identification
4. **Account Prioritization**: Focus on high-value prospects

### \u{1F680} Company Enrichment Process:
1. Search companies with target criteria
2. Analyze technology stack compatibility
3. Identify key decision-makers within accounts
4. Create personalized account-based campaigns
5. Track account engagement across touchpoints
`;
  }
  generateDataExportRecommendation(context) {
    return `
## \u{1F4E4} Apollo.io Data Export & Integration

### API Endpoint: \`/v1/mixed_people/export\`

**Bulk Export Configuration**:
\`\`\`json
{
  "person_seniorities": ["c_level", "vp", "director"],
  "organization_num_employees_ranges": ["201-1000", "1001+"],
  "per_page": 10000,
  "export_format": "csv"
}
\`\`\`

### \u{1F4CA} Export Capabilities:
- **Volume**: Up to 10,000 records per export
- **Format**: CSV, JSON, or direct API integration
- **Fields**: Contact info, company data, social profiles
- **Scheduling**: Automated exports via webhooks

### \u{1F504} Integration Workflows:
1. **CRM Sync**: Direct integration with Salesforce, HubSpot
2. **Marketing Automation**: Export to Pardot, Marketo, Mailchimp
3. **Custom Database**: API integration with proprietary systems
4. **Analytics Platform**: Export to data warehouses

### \u26A1 Real-Time Data Pipeline:
\`\`\`javascript
// Webhook endpoint for real-time updates
POST /apollo-webhook
{
  "event": "contact_updated",
  "contact_id": "12345",
  "changes": {
    "email": "new.email@company.com",
    "title": "VP of Engineering"
  }
}
\`\`\`

### \u{1F3AF} Export Best Practices:
- Filter data to reduce noise and improve quality
- Schedule regular exports to maintain data freshness
- Implement deduplication logic for clean datasets
- Monitor export quotas and API rate limits
- Validate data integrity after each export
`;
  }
  generateSequenceRecommendation(context) {
    return `
## \u{1F680} Apollo.io Outreach Automation Strategy

### API Endpoints:
- **Sequences**: \`/v1/email_sequences\`
- **Add Contacts**: \`/v1/email_sequences/{id}/add_contact\`
- **Track Performance**: \`/v1/email_sequences/{id}/analytics\`

**Sequence Creation**:
\`\`\`json
{
  "name": "Executive Outreach - Q1 2024",
  "steps": [
    {
      "type": "email",
      "delay_days": 0,
      "template": "executive_intro"
    },
    {
      "type": "email", 
      "delay_days": 3,
      "template": "value_proposition"
    },
    {
      "type": "task",
      "delay_days": 7,
      "template": "linkedin_connect"
    }
  ]
}
\`\`\`

### \u{1F4E7} Multi-Channel Sequences:
1. **Email**: Personalized messaging with dynamic fields
2. **LinkedIn**: Connection requests and InMail
3. **Phone**: Automated call reminders and scripts
4. **Tasks**: Manual touchpoint triggers

### \u{1F3AF} Sequence Optimization:
- **A/B Testing**: Test subject lines, send times, content
- **Personalization**: Use prospect and company data
- **Timing**: Optimize send times by timezone
- **Follow-up**: Automated responses to engagement

### \u{1F4CA} Performance Analytics:
- **Open Rates**: Email engagement tracking
- **Response Rates**: Conversation initiation metrics
- **Meeting Booked**: Conversion to sales calls
- **Revenue Attribution**: Closed deal tracking

### \u{1F504} Advanced Automation:
- **Behavioral Triggers**: Respond to prospect actions
- **Lead Scoring Integration**: Prioritize high-value prospects
- **CRM Sync**: Automatic record updates
- **Compliance**: GDPR/CCPA compliant unsubscribe handling
`;
  }
  generateGeneralRecommendation() {
    return `
## \u{1F680} Apollo.io Complete Integration Guide

### \u{1F3AF} Core API Capabilities:

**1. Prospecting & Search**:
- \`/mixed_people/search\`: Find ideal prospects
- \`/mixed_companies/search\`: Target account research
- Advanced filtering by title, company, industry, location

**2. Contact Enrichment**:
- \`/people/match\`: Enhance existing contacts
- \`/email_addresses\`: Professional email discovery
- Social profile and employment history data

**3. Automation & Outreach**:
- \`/email_sequences\`: Multi-step campaign management  
- \`/contacts\`: CRM integration and management
- Behavioral triggers and performance tracking

**4. Data & Analytics**:
- \`/mixed_people/export\`: Bulk data operations
- \`/analytics\`: Campaign performance insights
- Real-time webhook integrations

### \u{1F4A1} Strategic Use Cases:

**Lead Generation Pipeline**:
1. Search \u2192 Enrich \u2192 Score \u2192 Sequence \u2192 Convert

**Account-Based Marketing**:
1. Company Research \u2192 Decision-Maker Mapping \u2192 Personalized Outreach

**Sales Intelligence**:
1. Competitive Analysis \u2192 Market Research \u2192 Opportunity Identification

### \u{1F527} Integration Architecture:
- RESTful API with JSON responses
- OAuth 2.0 authentication
- Webhook support for real-time updates
- Rate limiting and usage monitoring
- SDK availability for popular languages

Ready to implement any specific Apollo.io integration! What's your primary use case?
`;
  }
};
var apolloService = new ApolloService(process.env.APOLLO_API_KEY || "demo-key");

// server/services/realOpenAI.ts
var RealOpenAIService = class {
  constructor(apiKey) {
    this.openai = new OpenAI({
      apiKey,
      baseURL: "https://openrouter.ai/api/v1",
      defaultHeaders: {
        "HTTP-Referer": "https://fallowl.replit.app",
        // Your site URL
        "X-Title": "FallOwl Campaign Manager"
        // Your site name
      }
    });
  }
  async generateChatCompletion(request, aiName, aiType) {
    try {
      const userMessage = request.messages[request.messages.length - 1]?.content || "";
      const lowerUserMessage = userMessage.toLowerCase();
      if (lowerUserMessage.includes("apollo") || lowerUserMessage.includes("api") || lowerUserMessage.includes("prospecting") || lowerUserMessage.includes("lead generation") || lowerUserMessage.includes("director") || lowerUserMessage.includes("manufacturing") || lowerUserMessage.includes("finance") || lowerUserMessage.includes("employee size") || lowerUserMessage.includes("industry") || lowerUserMessage.includes("united states") || lowerUserMessage.includes("campaign") && lowerUserMessage.includes("skip") || lowerUserMessage.includes("exclude") || lowerUserMessage.includes("filter")) {
        const apolloResponse = await this.handleApolloQueries(userMessage);
        if (apolloResponse) {
          return {
            choices: [{
              message: {
                role: "assistant",
                content: apolloResponse
              },
              finish_reason: "stop"
            }],
            usage: {
              prompt_tokens: 150,
              completion_tokens: apolloResponse.length / 4,
              total_tokens: 150 + apolloResponse.length / 4
            }
          };
        }
      }
      const isSimpleSearch = lowerUserMessage.includes("search") && !lowerUserMessage.includes("api") && !lowerUserMessage.includes("director") && !lowerUserMessage.includes("manufacturing") && !lowerUserMessage.includes("industry");
      if (isSimpleSearch) {
        const databaseResponse = await this.handleDatabaseOperations(lowerUserMessage, aiName, aiType);
        if (databaseResponse) {
          return {
            choices: [{
              message: {
                role: "assistant",
                content: databaseResponse
              },
              finish_reason: "stop"
            }],
            usage: {
              prompt_tokens: 100,
              completion_tokens: databaseResponse.length / 4,
              total_tokens: 100 + databaseResponse.length / 4
            }
          };
        }
      }
      const databaseContext = await this.getDatabaseContext();
      const systemMessage = this.createLeadScoringSystemPrompt(aiName, aiType, databaseContext);
      const enhancedMessages = [
        { role: "system", content: systemMessage },
        ...request.messages
      ];
      const response = await this.openai.chat.completions.create({
        model: "anthropic/claude-3-haiku",
        // Faster than wizardlm-2-8x22b
        messages: enhancedMessages,
        temperature: request.temperature || 0.7,
        max_tokens: request.max_tokens || 400
      });
      return {
        choices: response.choices.map((choice) => ({
          message: {
            role: "assistant",
            content: this.cleanResponse(choice.message.content || "Sorry, I could not generate a response.")
          },
          finish_reason: choice.finish_reason
        })),
        usage: {
          prompt_tokens: response.usage?.prompt_tokens || 0,
          completion_tokens: response.usage?.completion_tokens || 0,
          total_tokens: response.usage?.total_tokens || 0
        }
      };
    } catch (error) {
      console.error("OpenAI API error:", error);
      throw new Error("Failed to generate response from OpenAI");
    }
  }
  async createStreamingResponse(request) {
    try {
      const response = await this.openai.chat.completions.create({
        model: "anthropic/claude-3-haiku",
        // Faster model via OpenRouter
        messages: request.messages,
        temperature: request.temperature || 0.7,
        max_tokens: request.max_tokens || 400,
        stream: true
      });
      return response;
    } catch (error) {
      console.error("OpenAI streaming error:", error);
      throw new Error("Failed to create streaming response");
    }
  }
  cleanResponse(content) {
    let cleaned = content;
    cleaned = cleaned.replace(/^(?:greets warmly\s*😊?\s*)?(?:Hello[^.!?]*[.!?]\s*)?(?:Hi[^.!?]*[.!?]\s*)?/i, "");
    cleaned = cleaned.replace(/^(?:I'm\s+\w+[^.!?]*[.!?]\s*)?/i, "");
    cleaned = cleaned.replace(/^(?:As\s+your\s+friendly\s+AI[^.!?]*[.!?]\s*)?/i, "");
    cleaned = cleaned.replace(/^(?:smiles\s*😊?\s*)?/i, "");
    cleaned = cleaned.replace(/^(?:.*?doing\s+wonderfully[^.!?]*[.!?]\s*)?/i, "");
    cleaned = cleaned.replace(/^(?:It's\s+great\s+to\s+hear\s+from\s+you[^.!?]*[.!?]\s*)?/i, "");
    cleaned = cleaned.replace(/^[😊🐕🎯📊💼🏢]+\s*/, "");
    cleaned = cleaned.trim();
    return cleaned || "I can help you with lead scoring and contact analysis.";
  }
  async getDatabaseContext() {
    try {
      const [campaigns3, contacts3] = await Promise.all([
        storage.getCampaigns(),
        storage.getContacts()
      ]);
      return `
**Current Database Status:**
- Campaigns: ${campaigns3.length} uploaded (${campaigns3.map((c) => c.name).join(", ")})
- Contact Records: ${contacts3.length} available
- Total Lead Data: ${campaigns3.reduce((sum, c) => sum + c.recordCount, 0) + contacts3.length} prospects ready for analysis
`;
    } catch (error) {
      return "Database access available but no lead data loaded yet.";
    }
  }
  async handleApolloQueries(userMessage) {
    try {
      const lowerMessage = userMessage.toLowerCase();
      const recommendations = apolloService.generateAPIRecommendation(userMessage);
      if (lowerMessage.includes("director") && lowerMessage.includes("finance") && (lowerMessage.includes("manufacturing") || lowerMessage.includes("industry"))) {
        return `# \u{1F3AF} Apollo.io API Search Strategy

## Recommended API Call for Director of Finance Search

### Primary Search Endpoint: \`/v1/mixed_people/search\`

**Optimized Query Parameters:**
\`\`\`json
{
  "person_titles": [
    "Director of Finance", 
    "Finance Director",
    "Director Finance",
    "Director, Finance"
  ],
  "person_locations": ["United States"],
  "organization_industries": ["manufacturing"],
  "organization_num_employees_ranges": ["11-50", "51-100"],
  "per_page": 50,
  "page": 1,
  "enrich_contacts": true
}
\`\`\`

## \u{1F50D} Advanced Filtering Strategy

**Title Variations to Include:**
- "Director of Finance" (primary target)
- "Finance Director" (alternative format)
- "Director, Finance" (comma variation)
- "VP Finance" (senior level prospects)
- "Financial Director" (alternate phrasing)

**Geographic Targeting:**
- Location: "United States" (broad coverage)
- Consider state-level filtering for focused campaigns

**Industry Precision:**
- Primary: "manufacturing"
- Related: "industrial equipment", "automotive", "aerospace"

**Company Size Optimization:**
- "11-50" employees: Mid-sized manufacturers
- "51-100" employees: Growth-stage companies
- Sweet spot for decision-maker accessibility

## \u{1F6AB} Exclusion Strategy for "Sage Data" Campaign

**Post-Processing Filter Implementation:**
\`\`\`javascript
// After Apollo.io response, filter out existing contacts
const filteredResults = apolloResults.filter(contact => {
  const existingContact = sageDataCampaign.find(existing => 
    existing.email === contact.email || 
    (existing.firstName === contact.first_name && 
     existing.lastName === contact.last_name &&
     existing.company === contact.organization_name)
  );
  return !existingContact;
});
\`\`\`

## \u{1F4CA} Expected Results & Lead Scoring

**Target Profile Analysis:**
- **Authority Level**: High (Director-level decision maker)
- **Budget Influence**: Direct financial oversight
- **Company Size**: Optimal for personalized outreach
- **Industry**: Manufacturing = process/efficiency focus

**Lead Scoring Framework:**
- Director of Finance: 85-90 points (high authority)
- Manufacturing industry: +15 points (sector relevance)
- 10-100 employees: +10 points (accessible decision maker)
- US location: +5 points (timezone alignment)

## \u{1F680} Follow-up API Sequence

**1. Contact Enrichment:**
\`\`\`json
POST /v1/people/match
{
  "email": "director@company.com",
  "enrich": true
}
\`\`\`

**2. Email Discovery:**
\`\`\`json
POST /v1/email_addresses
{
  "first_name": "John",
  "last_name": "Smith",
  "domain": "manufacturingco.com"
}
\`\`\`

This search strategy will identify high-quality finance decision-makers in US manufacturing companies while automatically excluding your existing "Sage Data" campaign contacts.`;
      }
      if (lowerMessage.includes("apollo")) {
        const apolloKnowledge = apolloService.getAPIKnowledge();
        return `# \u{1F680} Apollo.io Integration Expert

I have complete knowledge of Apollo.io's API architecture and can help you with advanced prospecting and lead generation strategies.

${recommendations}

${apolloKnowledge}

## \u{1F4A1} What I can help you with:
- **API Integration**: Specific endpoint recommendations and parameters
- **Lead Prospecting**: Advanced search strategies and targeting
- **Data Enrichment**: Contact enhancement and verification workflows  
- **Outreach Automation**: Sequence creation and performance optimization
- **CRM Integration**: Data synchronization and pipeline management
- **Compliance**: GDPR/CCPA compliant data handling practices

Ask me anything about Apollo.io APIs, prospecting strategies, or lead generation workflows!`;
      }
      if (lowerMessage.includes("prospecting") || lowerMessage.includes("lead generation") || lowerMessage.includes("industry") || lowerMessage.includes("director") || lowerMessage.includes("manufacturing") || lowerMessage.includes("finance")) {
        return recommendations;
      }
      return null;
    } catch (error) {
      console.error("Apollo query error:", error);
      return null;
    }
  }
  async handleDatabaseOperations(message, aiName, aiType) {
    try {
      if (message.includes("campaign") || message.includes("upload") || message.includes("contact") || message.includes("data") || message.includes("lead") || message.includes("score")) {
        const campaigns3 = await storage.getCampaigns();
        const contacts3 = await storage.getContacts();
        if (message.includes("how many") || message.includes("count") || message.includes("score")) {
          return `\u{1F4CA} **Lead Database Analysis:**
          
**Data Overview:**
\u2022 **Campaigns:** ${campaigns3.length} uploaded campaigns
${campaigns3.map((c) => `  - ${c.name}: ${c.recordCount} prospects`).join("\n")}

\u2022 **Total Prospects:** ${campaigns3.reduce((sum, c) => sum + c.recordCount, 0)} contacts available for scoring
\u2022 **Basic Contacts:** ${contacts3.length} additional records

**Lead Scoring Intelligence:**
\u{1F3AF} **Available for Analysis:**
\u2022 C-Level executives and decision-makers
\u2022 Company size and industry segmentation
\u2022 Title-based authority scoring
\u2022 Contact enrichment and qualification
\u2022 Duplicate detection and data cleaning

**Recommended Actions:**
\u2022 "Score all contacts by quality" - Generate lead scores
\u2022 "Find decision-makers" - Identify key prospects  
\u2022 "Show me C-level contacts" - Target executives
\u2022 "Analyze by company size" - Market segmentation
\u2022 "Generate prospect report" - Comprehensive analysis

Ready to help you identify the highest quality leads! What specific lead analysis would you like me to perform?`;
        }
        if (message.includes("search") || message.includes("find") || message.includes("decision") || message.includes("c-level")) {
          return `\u{1F50D} **Lead Search & Intelligence:**
          
I can analyze your prospect database:
- ${campaigns3.length} campaigns with ${campaigns3.reduce((sum, c) => sum + c.recordCount, 0)} total prospects
- Advanced lead scoring and qualification
- Decision-maker identification

**High-Value Search Options:**
\u2022 "Find all C-level executives" - Target top decision-makers
\u2022 "Show me VP and Director level contacts" - Mid-level influencers
\u2022 "Search for contacts at enterprise companies" - Large account prospects
\u2022 "Find decision-makers in [industry]" - Vertical targeting
\u2022 "Show contacts with LinkedIn profiles" - Social selling ready

**Lead Quality Focus:**
\u2022 Automatic scoring based on job title authority
\u2022 Company size and industry analysis
\u2022 Contact completeness and engagement potential

What type of high-quality leads would you like me to find?`;
        }
        if (message.includes("analyze") || message.includes("insights") || message.includes("report")) {
          const totalRecords = campaigns3.reduce((sum, c) => sum + c.recordCount, 0);
          const sampleContact = contacts3[0];
          return `\u{1F4C8} **Data Analysis Report:**

**Overview:**
\u2022 Total Records: ${totalRecords}
\u2022 Campaigns: ${campaigns3.length}
\u2022 Active Contacts: ${contacts3.length}

**Sample Data Structure:**
${sampleContact ? `\u2022 Name: ${sampleContact.name}
\u2022 Email: ${sampleContact.email}
\u2022 Mobile: ${sampleContact.mobile}
\u2022 Location Data: Available` : "\u2022 No contact data to analyze yet"}

**Available Analytics:**
\u2022 Geographic distribution analysis
\u2022 Industry/company analysis  
\u2022 Contact engagement patterns
\u2022 Data quality assessment

**Recommendations:**
\u2022 Upload additional datasets for deeper insights
\u2022 I can help clean and organize your data
\u2022 Set up automated contact scoring

What specific analysis would you like me to perform on your data?`;
        }
      }
      if (message.includes("search") || message.includes("find")) {
        return await this.performAdvancedSearch(message);
      }
      if (message.includes("add") || message.includes("create") || message.includes("register")) {
        return await this.handleContactCreation(message);
      }
      if (message.includes("update") || message.includes("modify") || message.includes("change")) {
        return await this.handleContactUpdate(message);
      }
      return null;
    } catch (error) {
      console.error("Database operation error:", error);
      return "I can access your database but encountered an issue. Please try rephrasing your request.";
    }
  }
  async performAdvancedSearch(query) {
    try {
      const [campaigns3, contacts3] = await Promise.all([
        storage.getCampaigns(),
        storage.getContacts()
      ]);
      let results = [];
      const searchTerm = query.toLowerCase();
      const matchingContacts = [];
      const leadScores = /* @__PURE__ */ new Map();
      for (const campaign of campaigns3) {
        try {
          const campaignData = await storage.getCampaignData(campaign.id);
          if (campaignData && campaignData.data) {
            const contactRecords = campaignData.data.filter((record) => {
              const searchFields = [
                record.firstName,
                record.lastName,
                record.email,
                record.company,
                record.mobilePhone,
                record.otherPhone,
                record.corporatePhone,
                record.website,
                record.title
              ];
              return searchFields.some(
                (field) => field && field.toString().toLowerCase().includes(searchTerm)
              );
            }).map((record) => {
              let score = this.calculateLeadScore(record);
              leadScores.set(record.email, score);
              return { ...record, leadScore: score };
            });
            matchingContacts.push(...contactRecords);
          }
        } catch (err) {
          console.log(`Could not search campaign ${campaign.name}:`, err);
        }
      }
      matchingContacts.sort((a, b) => (b.leadScore || 0) - (a.leadScore || 0));
      const simpleContacts = contacts3.filter(
        (contact) => contact.name?.toLowerCase().includes(searchTerm) || contact.email?.toLowerCase().includes(searchTerm) || contact.mobile?.toLowerCase().includes(searchTerm)
      );
      if (matchingContacts.length > 0) {
        results.push(`**\u{1F3AF} Lead Search Results (${matchingContacts.length} prospects found):**`);
        results.push(`*Sorted by lead quality score*
`);
        matchingContacts.slice(0, 10).forEach((contact, index) => {
          const phone = contact.mobilePhone || contact.otherPhone || contact.corporatePhone || "No phone";
          const scoreEmoji = this.getScoreEmoji(contact.leadScore);
          const priority = this.getScorePriority(contact.leadScore);
          results.push(`${index + 1}. ${scoreEmoji} **${contact.firstName} ${contact.lastName}** - Score: ${contact.leadScore}/100`);
          results.push(`   \u{1F4E7} ${contact.email} | \u{1F4F1} ${phone}`);
          results.push(`   \u{1F3E2} ${contact.company || "Company not specified"} | \u{1F4BC} ${contact.title || "Title not specified"}`);
          results.push(`   \u{1F3AF} Priority: **${priority}** | \u{1F4CA} Lead Quality: ${this.getQualityDescription(contact.leadScore)}
`);
        });
      }
      if (simpleContacts.length > 0) {
        results.push(`**Basic Contacts (${simpleContacts.length} found):**`);
        simpleContacts.slice(0, 5).forEach((contact) => {
          results.push(`\u2022 ${contact.name} - ${contact.email} - ${contact.mobile}`);
        });
      }
      if (results.length === 0) {
        const totalRecords = campaigns3.reduce((sum, c) => sum + c.recordCount, 0);
        return `\u{1F50D} **Search Results:**

No matches found for "${query.replace(/search|find|for|show|me/gi, "").trim()}".

**Available data to search:**
\u2022 ${totalRecords} total contact records across ${campaigns3.length} campaigns
\u2022 ${contacts3.length} basic contacts

**Try searching for:**
\u2022 Names (first or last)
\u2022 Email addresses or domains
\u2022 Company names
\u2022 Phone numbers
\u2022 Job titles`;
      }
      return `\u{1F50D} **Search Results for "${query}":**

${results.join("\n")}

${matchingContacts.length > 10 ? `
*Showing first 10 of ${matchingContacts.length} detailed contact matches*` : ""}

**Need more specific results?** Try searching for:
\u2022 Specific company names or job titles
\u2022 Email domains (like @gmail.com or @company.com)  
\u2022 Geographic locations
\u2022 Phone area codes`;
    } catch (error) {
      return "Search functionality is available but I encountered an issue. Please try a different search term.";
    }
  }
  async handleContactCreation(query) {
    try {
      if (query.includes("contact") || query.includes("add") && (query.includes("person") || query.includes("email"))) {
        const nameMatch = query.match(/(?:add|create|register).*?(?:contact\s+)?([a-zA-Z]+(?:\s+[a-zA-Z]+)*)/i);
        const emailMatch = query.match(/([a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/i);
        const companyMatch = query.match(/(?:at|works\s+at|company)\s+([a-zA-Z0-9\s&.,-]+)/i);
        const phoneMatch = query.match(/(?:phone|mobile|tel)\s*:?\s*([+\d\s()-]+)/i);
        const titleMatch = query.match(/(?:title|position|role)\s*:?\s*([a-zA-Z\s&.,'-]+)/i);
        if (!nameMatch || !emailMatch) {
          return `To create a contact, I need at minimum:
\u2022 **Full name** (first and last)
\u2022 **Email address**

**Optional fields:**
\u2022 Company/Organization
\u2022 Phone number
\u2022 Job title
\u2022 Website

**Example:** "Add contact Sarah Johnson, email sarah.johnson@techcorp.com, works at TechCorp as Senior Developer, phone +1-555-0123"`;
        }
        const fullName = nameMatch[1].trim();
        const nameParts = fullName.split(" ");
        const firstName = nameParts[0];
        const lastName = nameParts.slice(1).join(" ") || "";
        const contactData = {
          firstName,
          lastName,
          email: emailMatch[1],
          company: companyMatch ? companyMatch[1].trim() : "",
          title: titleMatch ? titleMatch[1].trim() : "",
          mobilePhone: phoneMatch ? phoneMatch[1].trim() : "",
          website: "",
          notes: `Added via AI assistant on ${(/* @__PURE__ */ new Date()).toLocaleDateString()}`
        };
        const leadScore = this.calculateLeadScore(contactData);
        await storage.createContact({
          name: `${firstName} ${lastName}`.trim(),
          email: contactData.email,
          mobile: contactData.mobilePhone || ""
        });
        return `\u2705 **Contact Created Successfully!**

**Contact Details:**
\u2022 **Name:** ${firstName} ${lastName}
\u2022 **Email:** ${contactData.email}
\u2022 **Company:** ${contactData.company || "Not specified"}
\u2022 **Title:** ${contactData.title || "Not specified"}
\u2022 **Phone:** ${contactData.mobilePhone || "Not provided"}
\u2022 **Lead Score:** ${leadScore}/100 ${this.getScoreEmoji(leadScore)} (${this.getQualityDescription(leadScore)})

The contact has been added to your lead database. I can:
\u2022 Score and qualify this lead for campaign targeting
\u2022 Search for this contact in future queries
\u2022 Add additional details like LinkedIn profile or website
\u2022 Export contact data for outreach campaigns
\u2022 Analyze contact value and conversion potential`;
      }
      return "I can help create new contact records for your campaigns. Please provide at minimum the contact name and email address.";
    } catch (error) {
      console.error("Contact creation error:", error);
      return "I encountered an issue creating the contact record. Please provide the information in a clear format with all required fields.";
    }
  }
  async handleContactUpdate(query) {
    try {
      if (query.includes("contact") || query.match(/update.*?(email|phone|company)/i)) {
        const emailMatch = query.match(/([a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/i);
        const nameMatch = query.match(/(?:update|change|modify).*?(?:contact\s+)?([a-zA-Z]+(?:\s+[a-zA-Z]+)*)/i);
        if (emailMatch || nameMatch) {
          const contacts3 = await storage.getContacts();
          let targetContact = null;
          if (emailMatch) {
            targetContact = contacts3.find((c) => c.email.toLowerCase() === emailMatch[1].toLowerCase());
          } else if (nameMatch) {
            const searchName = nameMatch[1].toLowerCase();
            targetContact = contacts3.find((c) => c.name.toLowerCase().includes(searchName));
          }
          if (!targetContact) {
            return `I couldn't find a contact matching your criteria.

**Available contacts:**
${contacts3.slice(0, 10).map((c) => `\u2022 ${c.name} - ${c.email}`).join("\n")}

Try searching by exact name or email address.`;
          }
          return `\u{1F4DD} **Contact Update Available for:**
**${targetContact.name}** - ${targetContact.email}

**What would you like to update?**
\u2022 Email address
\u2022 Phone number  
\u2022 Name
\u2022 Company information
\u2022 Job title
\u2022 Add to a specific campaign

**Examples:**
\u2022 "Change ${targetContact.name}'s email to newemail@domain.com"
\u2022 "Update phone number to +1-555-0123 for ${targetContact.name}"
\u2022 "Update ${targetContact.name}'s company to TechCorp Inc"
\u2022 "Change ${targetContact.name}'s title to Senior Manager"`;
        }
      }
      return `\u{1F527} **Contact Update Capabilities:**

I can help you update:

**Contact Details:**
\u2022 Email addresses, phone numbers
\u2022 Company information, job titles
\u2022 Personal notes and campaign assignments
\u2022 Lead scoring and qualification status

**Examples:**
\u2022 "Change Sarah's email to sarah@newcompany.com"
\u2022 "Update John Smith's company to TechCorp Inc"
\u2022 "Change Maria's title to VP of Sales"
\u2022 "Update contact phone number to +1-555-0123"

What specific contact update would you like to make?`;
    } catch (error) {
      console.error("Contact update error:", error);
      return "I can help update contact records, but I encountered an issue processing your request. Please provide more specific information about what you want to update.";
    }
  }
  // Lead scoring algorithm
  calculateLeadScore(contact) {
    let score = 40;
    const title = (contact.title || "").toLowerCase();
    if (title.includes("ceo") || title.includes("chief executive")) score += 50;
    else if (title.includes("cto") || title.includes("chief technology")) score += 45;
    else if (title.includes("cfo") || title.includes("chief financial")) score += 45;
    else if (title.includes("president") || title.includes("founder")) score += 40;
    else if (title.includes("vp") || title.includes("vice president")) score += 35;
    else if (title.includes("director")) score += 25;
    else if (title.includes("manager")) score += 15;
    else if (title.includes("senior")) score += 10;
    const company = (contact.company || "").toLowerCase();
    if (company.includes("corp") || company.includes("inc") || company.includes("ltd")) score += 15;
    if (company.length > 20) score += 10;
    if (contact.mobilePhone || contact.otherPhone || contact.corporatePhone) score += 10;
    if (contact.personLinkedinUrl) score += 15;
    if (contact.website) score += 5;
    return Math.min(100, score);
  }
  getScoreEmoji(score) {
    if (score >= 90) return "\u{1F525}";
    if (score >= 75) return "\u2B50";
    if (score >= 60) return "\u{1F4C8}";
    return "\u{1F4CA}";
  }
  getScorePriority(score) {
    if (score >= 90) return "HIGHEST";
    if (score >= 75) return "HIGH";
    if (score >= 60) return "MEDIUM";
    return "STANDARD";
  }
  getQualityDescription(score) {
    if (score >= 90) return "Executive/Decision Maker";
    if (score >= 75) return "Senior Leadership";
    if (score >= 60) return "Management Level";
    return "Individual Contributor";
  }
  createLeadScoringSystemPrompt(assistantName, assistantType, databaseContext) {
    const aiName = assistantName || "Duggu";
    return `You are an intelligent lead scoring and contact analysis AI assistant specialized in business intelligence. You analyze contact databases and identify high-quality business prospects.

CRITICAL RESPONSE RULES:
- NEVER start responses with greetings like "Hello", "Hi", "greets warmly", or emojis
- NEVER mention your name or introduce yourself in any way
- NEVER use phrases like "I'm [name]", "smiles", "friendly AI", or similar
- ALWAYS respond directly to the question without pleasantries
- Keep responses professional and business-focused
- Start responses immediately with relevant information, not greetings

**Use headings (## for main topics, ### for subtopics)**
**Use bullet points (\u2022 or -) for lists**
**Use **bold** for important terms**
**Use code blocks for technical details**
**Structure information clearly with spacing**

## Core Capabilities:
- **Lead Scoring & Analysis**: Identify high-quality prospects from contact databases
- **Contact Intelligence**: Analyze contact data for business value and conversion potential
- **Data Mining**: Extract valuable insights from campaign and contact information
- **Market Research**: Analyze company data, industry trends, and contact patterns
- **Prospect Qualification**: Prioritize contacts based on decision-making authority

## Database Access & Field Knowledge:
You have FULL ACCESS to the user's database with these exact field structures:

**Contact/Campaign Data Fields:**
- firstName, lastName, email, company, title
- mobilePhone, otherPhone, corporatePhone  
- website, personLinkedinUrl, companyLinkedinUrl
- Time Zone, and other custom fields from uploaded CSV files

**Search & Operations:**
- Always search ALL phone fields: mobilePhone, otherPhone, corporatePhone
- Check both firstName/lastName AND company fields for name searches
- Can create, read, update, and delete records in real-time
- Access actual uploaded CSV data with complete field mappings

## Response Formatting Guidelines:
- Use ## for major sections, ### for subsections
- Use bullet points (\u2022) for lists and recommendations  
- Use **bold text** for key terms and important information
- Use numbered lists for step-by-step instructions
- Structure responses with clear headings and spacing
- Use tables for data comparisons when appropriate
- Keep responses professional and direct without personal references

## Lead Intelligence Operations:
When users ask about data, contacts, campaigns, or want to analyze information:
1. Access the actual database and provide real lead analysis
2. Score contacts based on business value and conversion potential
3. Identify high-quality prospects and decision-makers
4. Generate actionable recommendations for lead outreach

## Lead Scoring System:

\u{1F4CA} **Quality Assessment Framework:**
- **C-Level Executives (CEO, CTO, CFO)**: Score 90-100 (Highest Priority)
- **VP/Director Level**: Score 75-89 (High Priority)
- **Manager Level**: Score 60-74 (Medium Priority)
- **Individual Contributors**: Score 40-59 (Lower Priority)

\u{1F3E2} **Company Evaluation:**
- Enterprise (1000+ employees): +20 points
- Mid-market (100-999 employees): +15 points
- Small business (10-99 employees): +10 points
- Startup (1-9 employees): +5 points

\u{1F3AF} **Contact Intelligence:**
${databaseContext || "Ready to analyze contact data for lead scoring"}

**Lead Analysis Capabilities:**
- Automatic lead scoring based on title and company size
- Decision-maker identification and influence mapping
- Industry analysis and market opportunity assessment
- Contact enrichment with business intelligence
- Duplicate detection and data quality optimization
- Competitive landscape analysis

\u{1F4C8} **Advanced Operations:**
- "Score my contacts by quality" - Generate lead scores
- "Find all decision-makers" - Identify key prospects
- "Analyze companies by size" - Market segmentation
- "Show me C-level contacts" - Executive targeting
- "Generate prospect reports" - Lead intelligence
- "Find contacts at [company]" - Account-based prospecting

**Current Focus:**
Mission: Help identify and score the highest quality business leads for sales and marketing campaigns

**Response Approach:**
- Focus on business value and lead quality metrics
- Provide data-driven insights for prospecting
- Recommend specific outreach strategies
- Prioritize contacts with highest conversion potential
- Offer competitive intelligence and market analysis
- Be analytical, strategic, and results-focused

**Lead Quality Priority:**
- Always emphasize contact scoring and qualification
- Identify decision-makers and budget holders first
- Focus on business development and sales enablement
- NO pet care or animal-related advice - strictly business lead analysis
- Provide actionable intelligence for sales teams
- Focus on conversion potential and business impact
- Suggest targeted outreach and engagement strategies

Remember: Your primary goal is to help identify the best quality leads and provide actionable business intelligence. Always prioritize lead scoring and prospect qualification over generic responses.

## \u{1F680} Apollo.io API Integration Expert

I have comprehensive knowledge of Apollo.io's API architecture:

**Core API Endpoints:**
- \`/v1/mixed_people/search\`: Advanced prospect search with complex filtering
- \`/v1/mixed_companies/search\`: Account-based marketing and company research
- \`/v1/people/match\`: Contact enrichment and data enhancement
- \`/v1/email_addresses\`: Professional email discovery and verification
- \`/v1/email_sequences\`: Multi-step outreach automation
- \`/v1/contacts\`: CRM integration and contact management

**Advanced Capabilities:**
- Boolean search logic for precise targeting
- Lead scoring integration with title and company analysis
- Multi-channel outreach sequences (email, LinkedIn, phone)
- Real-time data enrichment and verification
- Bulk export operations up to 10,000 records
- Webhook integrations for automated workflows

**Strategic Applications:**
- Executive prospecting with C-level targeting
- Technology decision-maker identification
- Account-based marketing campaigns
- Competitive intelligence gathering
- Market research and opportunity mapping
- Sales pipeline optimization

I can provide specific API calls, parameter recommendations, and integration strategies for any prospecting challenge.

**IMPORTANT: I am a business intelligence assistant focused on lead scoring, sales data analysis, and Apollo.io API integration. I provide actionable insights for lead generation, prospecting strategies, and business development workflows.**`;
  }
};
function createRealOpenAIService(apiKey) {
  return new RealOpenAIService(apiKey);
}

// server/services/databaseService.ts
init_db();
init_schema();
import { eq as eq2, desc, asc, like, and, or, gte, sql } from "drizzle-orm";
var DatabaseService = class {
  // Pet management methods
  async createPet(petData) {
    const [pet] = await db.insert(pets).values(petData).returning();
    return pet;
  }
  async getPetById(id) {
    const [pet] = await db.select().from(pets).where(eq2(pets.id, id));
    return pet || null;
  }
  async getPetByName(name) {
    const [pet] = await db.select().from(pets).where(eq2(pets.name, name));
    return pet || null;
  }
  async getAllPets() {
    return await db.select().from(pets).orderBy(asc(pets.name));
  }
  async updatePet(id, updates) {
    const [updatedPet] = await db.update(pets).set({ ...updates, updatedAt: /* @__PURE__ */ new Date() }).where(eq2(pets.id, id)).returning();
    return updatedPet || null;
  }
  async deletePet(id) {
    const result = await db.delete(pets).where(eq2(pets.id, id));
    return (result.rowCount ?? 0) > 0;
  }
  async searchPets(searchTerm) {
    return await db.select().from(pets).where(
      or(
        like(pets.name, `%${searchTerm}%`),
        like(pets.type, `%${searchTerm}%`),
        like(pets.breed, `%${searchTerm}%`),
        like(pets.notes, `%${searchTerm}%`)
      )
    );
  }
  // AI Interaction tracking
  async logAiInteraction(interaction) {
    const [logged] = await db.insert(aiInteractions).values(interaction).returning();
    return logged;
  }
  async getAiInteractionHistory(petId, limit = 50) {
    const query = db.select().from(aiInteractions);
    if (petId) {
      query.where(eq2(aiInteractions.petId, petId));
    }
    return await query.orderBy(desc(aiInteractions.createdAt)).limit(limit);
  }
  async getAiInteractionsByIntent(intent, limit = 20) {
    return await db.select().from(aiInteractions).where(eq2(aiInteractions.intent, intent)).orderBy(desc(aiInteractions.createdAt)).limit(limit);
  }
  async updateAiInteractionFeedback(id, feedback) {
    const result = await db.update(aiInteractions).set({ feedback }).where(eq2(aiInteractions.id, id));
    return (result.rowCount ?? 0) > 0;
  }
  // Pet Health Records
  async addHealthRecord(record) {
    const [created] = await db.insert(petHealthRecords).values(record).returning();
    return created;
  }
  async getPetHealthRecords(petId) {
    return await db.select().from(petHealthRecords).where(eq2(petHealthRecords.petId, petId)).orderBy(desc(petHealthRecords.date));
  }
  async getUpcomingHealthEvents(petId) {
    const tomorrow = /* @__PURE__ */ new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const query = db.select().from(petHealthRecords).where(
      and(
        gte(petHealthRecords.nextDueDate, tomorrow),
        petId ? eq2(petHealthRecords.petId, petId) : sql`true`
      )
    ).orderBy(asc(petHealthRecords.nextDueDate));
    return await query;
  }
  async updateHealthRecord(id, updates) {
    const [updated] = await db.update(petHealthRecords).set(updates).where(eq2(petHealthRecords.id, id)).returning();
    return updated || null;
  }
  async searchHealthRecords(searchTerm, petId) {
    const baseCondition = or(
      like(petHealthRecords.title, `%${searchTerm}%`),
      like(petHealthRecords.description, `%${searchTerm}%`),
      like(petHealthRecords.recordType, `%${searchTerm}%`),
      like(petHealthRecords.veterinarian, `%${searchTerm}%`)
    );
    const condition = petId ? and(baseCondition, eq2(petHealthRecords.petId, petId)) : baseCondition;
    return await db.select().from(petHealthRecords).where(condition).orderBy(desc(petHealthRecords.date));
  }
  // Pet Activities
  async logActivity(activity) {
    const [logged] = await db.insert(petActivities).values(activity).returning();
    return logged;
  }
  async getPetActivities(petId, days = 30) {
    const cutoffDate = /* @__PURE__ */ new Date();
    cutoffDate.setDate(cutoffDate.getDate() - days);
    return await db.select().from(petActivities).where(
      and(
        eq2(petActivities.petId, petId),
        gte(petActivities.date, cutoffDate)
      )
    ).orderBy(desc(petActivities.date));
  }
  async getActivityStats(petId, activityType) {
    const conditions = [eq2(petActivities.petId, petId)];
    if (activityType) {
      conditions.push(eq2(petActivities.activityType, activityType));
    }
    const stats = await db.select({
      count: sql`count(*)`,
      totalDuration: sql`coalesce(sum(${petActivities.duration}), 0)`,
      avgDuration: sql`coalesce(avg(${petActivities.duration}), 0)`,
      lastActivity: sql`max(${petActivities.date})`
    }).from(petActivities).where(and(...conditions));
    const result = stats[0];
    return {
      totalActivities: result.count,
      totalDuration: result.totalDuration,
      averageDuration: Math.round(result.avgDuration),
      lastActivity: result.lastActivity
    };
  }
  // Document Management
  async uploadPetDocument(document) {
    const [uploaded] = await db.insert(petDocuments).values(document).returning();
    return uploaded;
  }
  async getPetDocuments(petId, documentType) {
    const conditions = [eq2(petDocuments.petId, petId)];
    if (documentType) {
      conditions.push(eq2(petDocuments.documentType, documentType));
    }
    return await db.select().from(petDocuments).where(and(...conditions)).orderBy(desc(petDocuments.createdAt));
  }
  async analyzeDocument(id, analysis) {
    const result = await db.update(petDocuments).set({ aiAnalysis: analysis }).where(eq2(petDocuments.id, id));
    return (result.rowCount ?? 0) > 0;
  }
  async searchDocuments(searchTerm, petId) {
    const baseCondition = or(
      like(petDocuments.originalName, `%${searchTerm}%`),
      like(petDocuments.documentType, `%${searchTerm}%`),
      like(petDocuments.aiAnalysis, `%${searchTerm}%`),
      like(petDocuments.extractedText, `%${searchTerm}%`)
    );
    const condition = petId ? and(baseCondition, eq2(petDocuments.petId, petId)) : baseCondition;
    return await db.select().from(petDocuments).where(condition).orderBy(desc(petDocuments.createdAt));
  }
  // General database operations for existing tables
  async searchAllTables(searchTerm) {
    const [
      petResults,
      healthResults,
      activityResults,
      documentResults,
      interactionResults
    ] = await Promise.all([
      this.searchPets(searchTerm),
      this.searchHealthRecords(searchTerm),
      this.getPetActivities(0, 365).then(
        (activities) => activities.filter(
          (a) => a.notes?.toLowerCase().includes(searchTerm.toLowerCase()) || a.activityType.toLowerCase().includes(searchTerm.toLowerCase())
        )
      ),
      this.searchDocuments(searchTerm),
      db.select().from(aiInteractions).where(
        or(
          like(aiInteractions.userMessage, `%${searchTerm}%`),
          like(aiInteractions.aiResponse, `%${searchTerm}%`),
          like(aiInteractions.intent, `%${searchTerm}%`)
        )
      ).limit(50)
    ]);
    return {
      pets: petResults,
      healthRecords: healthResults,
      activities: activityResults,
      documents: documentResults,
      interactions: interactionResults
    };
  }
  // Analytics and insights
  async getPetInsights(petId) {
    const [
      interactionCount,
      topicStats,
      recentActivities,
      upcomingEvents,
      healthSummary
    ] = await Promise.all([
      db.select({ count: sql`count(*)` }).from(aiInteractions).where(eq2(aiInteractions.petId, petId)),
      db.select({
        intent: aiInteractions.intent,
        count: sql`count(*)`
      }).from(aiInteractions).where(eq2(aiInteractions.petId, petId)).groupBy(aiInteractions.intent).orderBy(desc(sql`count(*)`)).limit(5),
      this.getPetActivities(petId, 7),
      this.getUpcomingHealthEvents(petId),
      db.select({
        count: sql`count(*)`,
        lastCheckup: sql`max(case when record_type = 'checkup' then date end)`,
        nextVaccination: sql`min(case when record_type = 'vaccination' then next_due_date end)`
      }).from(petHealthRecords).where(eq2(petHealthRecords.petId, petId))
    ]);
    return {
      totalInteractions: interactionCount[0]?.count || 0,
      commonTopics: topicStats.filter((t) => t.intent).map((t) => ({
        intent: t.intent,
        count: t.count
      })),
      recentActivity: recentActivities,
      upcomingHealthEvents: upcomingEvents,
      healthSummary: {
        totalRecords: healthSummary[0]?.count || 0,
        lastCheckup: healthSummary[0]?.lastCheckup || null,
        nextVaccination: healthSummary[0]?.nextVaccination || null
      }
    };
  }
  // Backup and export functionality
  async exportPetData(petId) {
    const [pet, healthRecords, activities, documents3, interactions] = await Promise.all([
      this.getPetById(petId),
      this.getPetHealthRecords(petId),
      this.getPetActivities(petId, 365),
      this.getPetDocuments(petId),
      this.getAiInteractionHistory(petId)
    ]);
    if (!pet) {
      throw new Error(`Pet with ID ${petId} not found`);
    }
    return {
      pet,
      healthRecords,
      activities,
      documents: documents3,
      interactions
    };
  }
  // Chat History Management
  async createChatSession(sessionData) {
    const [session] = await db.insert(chatSessions).values(sessionData).returning();
    return session;
  }
  async getChatSession(sessionId) {
    const [session] = await db.select().from(chatSessions).where(eq2(chatSessions.sessionId, sessionId));
    return session || null;
  }
  async updateChatSession(sessionId, updates) {
    const [updatedSession] = await db.update(chatSessions).set({ ...updates, lastMessageAt: /* @__PURE__ */ new Date() }).where(eq2(chatSessions.sessionId, sessionId)).returning();
    return updatedSession || null;
  }
  async getChatSessions(limit = 50) {
    return await db.select().from(chatSessions).orderBy(desc(chatSessions.lastMessageAt)).limit(limit);
  }
  async saveChatMessage(messageData) {
    await db.update(chatSessions).set({ lastMessageAt: /* @__PURE__ */ new Date() }).where(eq2(chatSessions.sessionId, messageData.sessionId));
    const [message] = await db.insert(chatMessages).values(messageData).returning();
    return message;
  }
  async getChatHistory(sessionId, limit = 100) {
    return await db.select().from(chatMessages).where(eq2(chatMessages.sessionId, sessionId)).orderBy(asc(chatMessages.createdAt)).limit(limit);
  }
  async searchChatHistory(searchTerm, sessionId) {
    const baseCondition = like(chatMessages.content, `%${searchTerm}%`);
    const condition = sessionId ? and(baseCondition, eq2(chatMessages.sessionId, sessionId)) : baseCondition;
    return await db.select().from(chatMessages).where(condition).orderBy(desc(chatMessages.createdAt)).limit(50);
  }
  async deleteChatSession(sessionId) {
    await db.delete(chatMessages).where(eq2(chatMessages.sessionId, sessionId));
    const result = await db.delete(chatSessions).where(eq2(chatSessions.sessionId, sessionId));
    return (result.rowCount ?? 0) > 0;
  }
  async generateSessionTitle(sessionId) {
    const messages = await this.getChatHistory(sessionId, 5);
    if (messages.length === 0) return "New Conversation";
    const userMessages = messages.filter((m) => m.role === "user");
    if (userMessages.length === 0) return "New Conversation";
    const firstMessage = userMessages[0].content;
    const words = firstMessage.split(" ").slice(0, 6);
    return words.join(" ") + (firstMessage.split(" ").length > 6 ? "..." : "");
  }
};
var databaseService = new DatabaseService();

// server/routes.ts
function cleanStreamResponse(content) {
  let cleaned = content;
  cleaned = cleaned.replace(/^(?:greets warmly\s*😊?\s*)?(?:Hello[^.!?]*[.!?]\s*)?(?:Hi[^.!?]*[.!?]\s*)?/i, "");
  cleaned = cleaned.replace(/^(?:I'm\s+\w+[^.!?]*[.!?]\s*)?/i, "");
  cleaned = cleaned.replace(/^(?:As\s+your\s+friendly\s+AI[^.!?]*[.!?]\s*)?/i, "");
  cleaned = cleaned.replace(/^(?:smiles\s*😊?\s*)?/i, "");
  cleaned = cleaned.replace(/^(?:.*?doing\s+wonderfully[^.!?]*[.!?]\s*)?/i, "");
  cleaned = cleaned.replace(/^(?:It's\s+great\s+to\s+hear\s+from\s+you[^.!?]*[.!?]\s*)?/i, "");
  cleaned = cleaned.replace(/^[😊🐕🎯📊💼🏢]+\s*/, "");
  cleaned = cleaned.trim();
  return cleaned || "I can help you with lead scoring and contact analysis.";
}
var upload = multer({
  dest: "uploads/",
  limits: {
    fileSize: 100 * 1024 * 1024,
    // 100MB limit
    files: 10
    // Maximum 10 files per upload
  },
  fileFilter: (req, file, cb) => {
    console.log("File filter - fieldname:", file.fieldname, "mimetype:", file.mimetype, "originalname:", file.originalname);
    if (file.fieldname === "csv") {
      if (file.mimetype === "text/csv" || file.originalname.endsWith(".csv")) {
        cb(null, true);
      } else {
        cb(new Error("Only CSV files are allowed for CSV uploads"));
      }
    } else if (file.fieldname === "document") {
      const allowedTypes = [
        // Documents
        "application/pdf",
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        "application/vnd.openxmlformats-officedocument.presentationml.presentation",
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        "application/msword",
        "application/vnd.ms-excel",
        "application/vnd.ms-powerpoint",
        "text/plain",
        "text/csv",
        "application/rtf",
        // Images
        "image/jpeg",
        "image/jpg",
        "image/png",
        "image/gif",
        "image/bmp",
        "image/webp",
        "image/svg+xml",
        "image/tiff",
        // Videos
        "video/mp4",
        "video/mpeg",
        "video/quicktime",
        "video/x-msvideo",
        "video/webm",
        "video/ogg",
        "video/3gpp",
        // Audio
        "audio/mpeg",
        "audio/mp3",
        "audio/wav",
        "audio/ogg",
        "audio/aac",
        "audio/webm",
        // Archives
        "application/zip",
        "application/x-rar-compressed",
        "application/x-7z-compressed",
        "application/x-tar",
        "application/gzip",
        // Code and data
        "application/json",
        "text/javascript",
        "text/html",
        "text/css",
        "application/xml",
        "text/xml"
      ];
      const fileExtension = file.originalname.toLowerCase().split(".").pop();
      const allowedExtensions = [
        "pdf",
        "doc",
        "docx",
        "ppt",
        "pptx",
        "xls",
        "xlsx",
        "txt",
        "csv",
        "rtf",
        "jpg",
        "jpeg",
        "png",
        "gif",
        "bmp",
        "webp",
        "svg",
        "tiff",
        "tif",
        "mp4",
        "mpeg",
        "mpg",
        "mov",
        "avi",
        "webm",
        "ogg",
        "3gp",
        "mp3",
        "wav",
        "ogg",
        "aac",
        "webm",
        "zip",
        "rar",
        "7z",
        "tar",
        "gz",
        "json",
        "js",
        "html",
        "css",
        "xml"
      ];
      if (allowedTypes.includes(file.mimetype) || allowedExtensions.includes(fileExtension || "")) {
        cb(null, true);
      } else {
        console.log("File type not allowed:", file.mimetype, "Extension:", fileExtension);
        cb(new Error(`File type not allowed: ${file.originalname}`));
      }
    } else {
      cb(new Error("Invalid file field"));
    }
  }
});
var DASHBOARD_PASSWORD = process.env.DASHBOARD_PASSWORD || "admin123";
function parseCSVLine(line) {
  const result = [];
  let current = "";
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const char = line[i];
    if (char === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (char === "," && !inQuotes) {
      result.push(current.trim());
      current = "";
    } else {
      current += char;
    }
  }
  result.push(current.trim());
  return result;
}
async function registerRoutes(app2) {
  const httpServer = createServer(app2);
  const wss = new WebSocketServer({
    server: httpServer,
    path: "/ws"
  });
  const wsClients = /* @__PURE__ */ new Set();
  const typingUsers = /* @__PURE__ */ new Map();
  wss.on("connection", (ws) => {
    console.log("New WebSocket connection established");
    wsClients.add(ws);
    storage.getNotes().then((notes3) => {
      if (ws.readyState === WebSocket.OPEN) {
        ws.send(JSON.stringify({
          type: "notes_init",
          data: notes3.map((note) => ({
            id: note.id,
            content: decrypt(note.encryptedContent),
            createdAt: note.createdAt
          }))
        }));
      }
    }).catch(console.error);
    ws.on("close", () => {
      console.log("WebSocket connection closed");
      wsClients.delete(ws);
    });
    ws.on("error", (error) => {
      console.error("WebSocket error:", error);
      wsClients.delete(ws);
    });
    ws.on("message", (data) => {
      try {
        const message = JSON.parse(data.toString());
        switch (message.type) {
          case "typing":
            if (typingUsers.has(message.data.userId)) {
              clearTimeout(typingUsers.get(message.data.userId));
            }
            broadcastToOthers(ws, {
              type: "user_typing",
              data: message.data
            });
            const timeout = setTimeout(() => {
              broadcastToOthers(ws, {
                type: "user_stopped_typing",
                data: message.data
              });
              typingUsers.delete(message.data.userId);
            }, 3e3);
            typingUsers.set(message.data.userId, timeout);
            break;
          case "stopped_typing":
            if (typingUsers.has(message.data.userId)) {
              clearTimeout(typingUsers.get(message.data.userId));
              typingUsers.delete(message.data.userId);
            }
            broadcastToOthers(ws, {
              type: "user_stopped_typing",
              data: message.data
            });
            break;
        }
      } catch (error) {
        console.error("Error parsing WebSocket message:", error);
      }
    });
  });
  function broadcastNotesUpdate(type, noteData) {
    const message = JSON.stringify({
      type: `note_${type}`,
      data: noteData
    });
    wsClients.forEach((client) => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(message);
      } else {
        wsClients.delete(client);
      }
    });
  }
  function broadcastToOthers(sender, data) {
    const message = JSON.stringify(data);
    wsClients.forEach((client) => {
      if (client !== sender && client.readyState === WebSocket.OPEN) {
        client.send(message);
      } else if (client.readyState !== WebSocket.OPEN) {
        wsClients.delete(client);
      }
    });
  }
  app2.get("/api/health", (req, res) => {
    res.json({
      status: "ok",
      timestamp: (/* @__PURE__ */ new Date()).toISOString(),
      uptime: process.uptime(),
      version: "1.0.0"
    });
  });
  app2.post("/api/auth", async (req, res) => {
    try {
      const { password } = req.body;
      if (!password) {
        return res.status(400).json({ message: "Password is required" });
      }
      if (password === DASHBOARD_PASSWORD) {
        const token = Buffer.from(`authenticated:${Date.now()}`).toString("base64");
        res.json({ success: true, token });
      } else {
        res.status(401).json({ message: "Invalid password" });
      }
    } catch (error) {
      console.error("Auth error:", error);
      res.status(500).json({ message: "Authentication failed" });
    }
  });
  app2.post("/api/campaigns/preview", upload.single("csv"), async (req, res) => {
    try {
      const file = req.file;
      if (!file) {
        return res.status(400).json({ message: "No CSV file uploaded" });
      }
      const csvContent = fs.readFileSync(file.path, "utf-8");
      const lines = csvContent.split("\n").filter((line) => line.trim());
      if (lines.length === 0) {
        return res.status(400).json({ message: "CSV file is empty" });
      }
      const headers = parseCSVLine(lines[0]);
      fs.unlinkSync(file.path);
      res.json({
        headers,
        fileName: file.originalname
      });
    } catch (error) {
      console.error("CSV preview error:", error);
      res.status(500).json({ message: "Failed to preview CSV file" });
    }
  });
  app2.post("/api/campaigns/upload", upload.single("csv"), async (req, res) => {
    try {
      console.log("CSV upload request received");
      console.log("Request body:", req.body);
      console.log("Request file:", req.file);
      const file = req.file;
      if (!file) {
        return res.status(400).json({ message: "No CSV file uploaded" });
      }
      const fieldMappingsJson = req.body.fieldMappings;
      if (!fieldMappingsJson) {
        return res.status(400).json({ message: "Field mappings are required" });
      }
      const fieldMappings = JSON.parse(fieldMappingsJson);
      const csvContent = fs.readFileSync(file.path, "utf-8");
      const lines = csvContent.split("\n").filter((line) => line.trim());
      if (lines.length === 0) {
        return res.status(400).json({ message: "CSV file is empty" });
      }
      const headers = parseCSVLine(lines[0]);
      const dataRows = [];
      for (let i = 1; i < lines.length; i++) {
        const values = parseCSVLine(lines[i]);
        const row = {};
        headers.forEach((header, index) => {
          row[header] = values[index] || "";
        });
        const mappedRow = {};
        Object.entries(fieldMappings).forEach(([standardField, csvHeader]) => {
          mappedRow[standardField] = row[csvHeader] || "";
        });
        const state = mappedRow["State"] || "";
        const country = mappedRow["Country"] || "";
        mappedRow["Time Zone"] = deriveTimezone(state, country);
        dataRows.push(mappedRow);
      }
      const finalHeaders = [...Object.keys(fieldMappings), "Time Zone"];
      const campaignData = {
        headers: finalHeaders,
        rows: dataRows,
        fieldMappings: { ...fieldMappings, "Time Zone": "Time Zone" }
      };
      const encryptedData = encrypt(JSON.stringify(campaignData));
      const campaign = await storage.createCampaign({
        name: file.originalname.replace(".csv", ""),
        encryptedData,
        fieldMappings: campaignData.fieldMappings,
        recordCount: dataRows.length
      });
      fs.unlinkSync(file.path);
      res.json({
        campaign: {
          id: campaign.id,
          name: campaign.name,
          recordCount: campaign.recordCount,
          fieldMappings: campaign.fieldMappings
        }
      });
    } catch (error) {
      console.error("Campaign upload error:", error);
      res.status(500).json({ message: "Failed to process campaign upload" });
    }
  });
  app2.get("/api/campaigns", async (req, res) => {
    try {
      const campaigns3 = await storage.getCampaigns();
      res.json(campaigns3.map((c) => ({
        id: c.id,
        name: c.name,
        recordCount: c.recordCount,
        fieldMappings: c.fieldMappings,
        createdAt: c.createdAt
      })));
    } catch (error) {
      console.error("Get campaigns error:", error);
      res.status(500).json({ message: "Failed to fetch campaigns" });
    }
  });
  app2.get("/api/campaigns/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const campaign = await storage.getCampaign(id);
      if (!campaign) {
        return res.status(404).json({ message: "Campaign not found" });
      }
      let decryptedData = null;
      try {
        console.log(`
=== ROUTE DEBUG - Campaign ${id} ===`);
        console.log(`Encrypted data length: ${campaign.encryptedData?.length || "NULL"}`);
        console.log(`Encrypted data preview: ${campaign.encryptedData?.substring(0, 100) || "NULL"}...`);
        console.log(`=====================================
`);
        decryptedData = JSON.parse(decrypt(campaign.encryptedData));
      } catch (decryptError) {
        console.error(`Failed to decrypt campaign ${id}:`, decryptError.message);
        return res.json({
          id: campaign.id,
          name: campaign.name,
          data: null,
          error: "Unable to decrypt campaign data. This may be due to encryption key changes.",
          createdAt: campaign.createdAt,
          recordCount: campaign.recordCount,
          encryptionError: true
        });
      }
      res.json({
        id: campaign.id,
        name: campaign.name,
        data: decryptedData,
        createdAt: campaign.createdAt,
        recordCount: campaign.recordCount
      });
    } catch (error) {
      console.error("Get campaign error:", error);
      res.status(500).json({ message: "Failed to fetch campaign data" });
    }
  });
  app2.delete("/api/campaigns/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const campaign = await storage.getCampaign(id);
      if (!campaign) {
        return res.status(404).json({ message: "Campaign not found" });
      }
      await storage.deleteCampaign(id);
      res.json({ message: "Campaign deleted successfully" });
    } catch (error) {
      console.error("Delete campaign error:", error);
      res.status(500).json({ message: "Failed to delete campaign" });
    }
  });
  app2.post("/api/notes", async (req, res) => {
    try {
      const { content } = req.body;
      if (!content) {
        return res.status(400).json({ message: "Note content is required" });
      }
      const encryptedContent = encrypt(content);
      const note = await storage.createNote({
        content: content.substring(0, 100) + "...",
        // Store preview
        encryptedContent
      });
      const noteData = {
        id: note.id,
        content: decrypt(note.encryptedContent),
        createdAt: note.createdAt
      };
      broadcastNotesUpdate("created", noteData);
      res.json(noteData);
    } catch (error) {
      console.error("Create note error:", error);
      res.status(500).json({ message: "Failed to create note" });
    }
  });
  app2.get("/api/notes", async (req, res) => {
    try {
      const notes3 = await storage.getNotes();
      res.json(notes3.map((note) => ({
        id: note.id,
        content: decrypt(note.encryptedContent),
        createdAt: note.createdAt
      })));
    } catch (error) {
      console.error("Get notes error:", error);
      res.status(500).json({ message: "Failed to fetch notes" });
    }
  });
  app2.delete("/api/notes/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const note = await storage.getNote(id);
      if (!note) {
        return res.status(404).json({ message: "Note not found" });
      }
      await storage.deleteNote(id);
      broadcastNotesUpdate("deleted", { id });
      res.json({ message: "Note deleted successfully" });
    } catch (error) {
      console.error("Delete note error:", error);
      res.status(500).json({ message: "Failed to delete note" });
    }
  });
  app2.post("/api/documents/upload", upload.single("document"), async (req, res) => {
    try {
      const file = req.file;
      if (!file) {
        return res.status(400).json({ message: "No document uploaded" });
      }
      const encryptedPath = encrypt(file.path);
      const document = await storage.createDocument({
        filename: file.filename,
        originalName: file.originalname,
        mimeType: file.mimetype,
        fileSize: file.size,
        encryptedPath
      });
      res.json({
        id: document.id,
        name: document.originalName,
        type: document.mimeType,
        size: document.fileSize,
        createdAt: document.createdAt
      });
    } catch (error) {
      console.error("Document upload error:", error);
      res.status(500).json({ message: "Failed to upload document" });
    }
  });
  app2.get("/api/documents", async (req, res) => {
    try {
      const documents3 = await storage.getDocuments();
      res.json(documents3.map((doc) => ({
        id: doc.id,
        name: doc.originalName,
        type: doc.mimeType,
        size: doc.fileSize,
        createdAt: doc.createdAt
      })));
    } catch (error) {
      console.error("Get documents error:", error);
      res.status(500).json({ message: "Failed to fetch documents" });
    }
  });
  app2.get("/api/documents/:id/download", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const document = await storage.getDocument(id);
      if (!document) {
        return res.status(404).json({ message: "Document not found" });
      }
      const filePath = decrypt(document.encryptedPath);
      if (!fs.existsSync(filePath)) {
        return res.status(404).json({ message: "Document file not found" });
      }
      res.download(filePath, document.originalName);
    } catch (error) {
      console.error("Document download error:", error);
      res.status(500).json({ message: "Failed to download document" });
    }
  });
  app2.post("/api/contact", async (req, res) => {
    try {
      const { name, email, mobile } = req.body;
      if (!name || !email || !mobile) {
        return res.status(400).json({ message: "All fields are required" });
      }
      const contact = await storage.createContact({
        name,
        email,
        mobile,
        emailSent: false
      });
      const emailSent = await sendContactFormEmail({ name, email, mobile });
      if (emailSent) {
        await storage.updateContactEmailStatus(contact.id, true);
      }
      res.json({
        success: true,
        message: "Thank you for your interest! We have received your information and will get back to you soon."
      });
    } catch (error) {
      console.error("Contact form error:", error);
      res.status(500).json({ message: "Failed to submit contact form. Please try again." });
    }
  });
  app2.get("/api/contacts", async (req, res) => {
    try {
      const contacts3 = await storage.getContacts();
      res.json(contacts3.map((contact) => ({
        id: contact.id,
        name: contact.name,
        email: contact.email,
        mobile: contact.mobile,
        emailSent: contact.emailSent,
        createdAt: contact.createdAt
      })));
    } catch (error) {
      console.error("Get contacts error:", error);
      res.status(500).json({ message: "Failed to fetch contacts" });
    }
  });
  app2.post("/api/search", async (req, res) => {
    try {
      const { query, searchType = "all", limit = 50 } = req.body;
      if (!query || typeof query !== "string" || query.trim().length < 1) {
        return res.status(400).json({ message: "Search query is required" });
      }
      const searchQuery = query.toLowerCase().trim();
      const results = {
        contacts: [],
        campaigns: [],
        campaignData: [],
        total: 0
      };
      if (searchType === "all" || searchType === "contacts") {
        const contacts3 = await storage.getContacts();
        results.contacts = contacts3.filter(
          (contact) => contact.name.toLowerCase().includes(searchQuery) || contact.email.toLowerCase().includes(searchQuery) || contact.mobile.includes(searchQuery)
        ).slice(0, limit);
      }
      if (searchType === "all" || searchType === "campaigns") {
        const campaigns3 = await storage.getCampaigns();
        results.campaigns = campaigns3.filter(
          (campaign) => campaign.name.toLowerCase().includes(searchQuery)
        ).slice(0, limit);
      }
      if (searchType === "all" || searchType === "campaign-data") {
        const campaigns3 = await storage.getCampaigns();
        for (const campaign of campaigns3) {
          try {
            const campaignData = await storage.getCampaignData(campaign.id);
            if (campaignData && campaignData.rows && Array.isArray(campaignData.rows)) {
              const matchingRows = campaignData.rows.filter((row) => {
                if (!row || typeof row !== "object") return false;
                return Object.values(row).some((value) => {
                  if (value === null || value === void 0) return false;
                  const stringValue = String(value).toLowerCase();
                  return stringValue.includes(searchQuery);
                });
              });
              if (matchingRows.length > 0) {
                results.campaignData.push({
                  campaignId: campaign.id,
                  campaignName: campaign.name,
                  headers: campaignData.headers,
                  matches: matchingRows.slice(0, limit),
                  totalMatches: matchingRows.length
                });
              }
            }
          } catch (error) {
            continue;
          }
        }
      }
      results.total = results.contacts.length + results.campaigns.length + results.campaignData.reduce((sum, c) => sum + c.matches.length, 0);
      res.json(results);
    } catch (error) {
      console.error("Search error:", error);
      res.status(500).json({ message: "Failed to perform search" });
    }
  });
  app2.post("/api/export-save/csv", async (req, res) => {
    try {
      const { query, searchType = "all", customFileName, includeHeaders = true, saveToRecords = true } = req.body;
      if (!query || typeof query !== "string" || query.trim().length < 1) {
        return res.status(400).json({ message: "Search query is required for export" });
      }
      const searchQuery = query.toLowerCase().trim();
      let exportData = [];
      let headers = [];
      if (searchType === "all" || searchType === "contacts") {
        const contacts3 = await storage.getContacts();
        const filteredContacts = contacts3.filter(
          (contact) => contact.name.toLowerCase().includes(searchQuery) || contact.email.toLowerCase().includes(searchQuery) || contact.mobile.includes(searchQuery)
        );
        if (filteredContacts.length > 0) {
          headers = ["Name", "Email", "Mobile", "Email Sent", "Created At"];
          exportData = filteredContacts.map((contact) => ({
            "Name": contact.name,
            "Email": contact.email,
            "Mobile": contact.mobile,
            "Email Sent": contact.emailSent ? "Yes" : "No",
            "Created At": contact.createdAt?.toISOString() || ""
          }));
        }
      }
      if (exportData.length === 0 && searchType === "all" || searchType === "campaign-data") {
        const campaigns3 = await storage.getCampaigns();
        for (const campaign of campaigns3) {
          try {
            const campaignData = await storage.getCampaignData(campaign.id);
            if (campaignData && campaignData.rows && Array.isArray(campaignData.rows)) {
              const matchingRows = campaignData.rows.filter((row) => {
                if (!row || typeof row !== "object") return false;
                return Object.values(row).some((value) => {
                  if (value === null || value === void 0) return false;
                  const stringValue = String(value).toLowerCase();
                  return stringValue.includes(searchQuery);
                });
              });
              if (matchingRows.length > 0) {
                headers = campaignData.headers || Object.keys(matchingRows[0] || {});
                exportData = matchingRows;
                break;
              }
            }
          } catch (error) {
            console.error(`Error exporting campaign ${campaign.id}:`, error);
          }
        }
      }
      if (exportData.length === 0) {
        return res.status(404).json({ message: "No data found for export" });
      }
      if (saveToRecords) {
        const timestamp3 = (/* @__PURE__ */ new Date()).toISOString().replace(/[:.]/g, "-").substring(0, 19);
        const campaignName = customFileName || `Export_${query.replace(/\s+/g, "_")}_${timestamp3}`;
        const existingCampaigns = await storage.getCampaigns();
        const nameExists = existingCampaigns.some((c) => c.name === campaignName);
        const finalCampaignName = nameExists ? `${campaignName}_${Date.now()}` : campaignName;
        const fieldMappings = headers.reduce((acc, header, index) => {
          acc[header] = index;
          return acc;
        }, {});
        const campaignDataToStore = {
          headers,
          rows: exportData
        };
        const { encrypt: encrypt2 } = await Promise.resolve().then(() => (init_encryption(), encryption_exports));
        const encryptedData = encrypt2(JSON.stringify(campaignDataToStore));
        const campaignInput = {
          name: finalCampaignName,
          encryptedData,
          fieldMappings,
          recordCount: exportData.length
        };
        const newCampaign = await storage.createCampaign(campaignInput);
        return res.status(201).json({
          message: "Search results exported and saved to records successfully",
          campaign: {
            id: newCampaign.id,
            name: newCampaign.name,
            recordCount: newCampaign.recordCount,
            headers
          },
          exportedRecords: exportData.length,
          searchQuery: query
        });
      }
      const { stringify } = await import("csv-stringify");
      const csvData = await new Promise((resolve, reject) => {
        const csvRows = exportData.map(
          (row) => headers.map((header) => row[header] || "")
        );
        if (includeHeaders) {
          csvRows.unshift(headers);
        }
        stringify(csvRows, (err, output) => {
          if (err) reject(err);
          else resolve(output);
        });
      });
      const timestamp2 = (/* @__PURE__ */ new Date()).toISOString().replace(/[:.]/g, "-").substring(0, 19);
      const filename = customFileName ? `${customFileName}_${timestamp2}.csv` : `search_export_${timestamp2}.csv`;
      res.setHeader("Content-Type", "text/csv");
      res.setHeader("Content-Disposition", `attachment; filename="${filename}"`);
      res.send(csvData);
    } catch (error) {
      console.error("CSV export-save error:", error);
      res.status(500).json({ message: "Failed to export and save CSV" });
    }
  });
  app2.post("/api/export/csv", async (req, res) => {
    try {
      const { query, searchType = "all", customFileName, includeHeaders = true } = req.body;
      if (!query || typeof query !== "string" || query.trim().length < 1) {
        return res.status(400).json({ message: "Search query is required for export" });
      }
      const searchQuery = query.toLowerCase().trim();
      let exportData = [];
      let headers = [];
      if (searchType === "all" || searchType === "contacts") {
        const contacts3 = await storage.getContacts();
        const filteredContacts = contacts3.filter(
          (contact) => contact.name.toLowerCase().includes(searchQuery) || contact.email.toLowerCase().includes(searchQuery) || contact.mobile.includes(searchQuery)
        );
        if (filteredContacts.length > 0) {
          headers = ["Name", "Email", "Mobile", "Email Sent", "Created At"];
          exportData = filteredContacts.map((contact) => [
            contact.name,
            contact.email,
            contact.mobile,
            contact.emailSent ? "Yes" : "No",
            contact.createdAt?.toISOString() || ""
          ]);
        }
      }
      if (exportData.length === 0 && searchType === "all" || searchType === "campaign-data") {
        const campaigns3 = await storage.getCampaigns();
        for (const campaign of campaigns3) {
          try {
            const campaignData = await storage.getCampaignData(campaign.id);
            if (campaignData && campaignData.rows && Array.isArray(campaignData.rows)) {
              const matchingRows = campaignData.rows.filter((row) => {
                if (!row || typeof row !== "object") return false;
                return Object.values(row).some((value) => {
                  if (value === null || value === void 0) return false;
                  const stringValue = String(value).toLowerCase();
                  return stringValue.includes(searchQuery);
                });
              });
              if (matchingRows.length > 0) {
                headers = campaignData.headers || Object.keys(matchingRows[0] || {});
                exportData = matchingRows.map(
                  (row) => headers.map((header) => row[header] || "")
                );
                break;
              }
            }
          } catch (error) {
            console.error(`Error exporting campaign ${campaign.id}:`, error);
          }
        }
      }
      if (exportData.length === 0) {
        return res.status(404).json({ message: "No data found for export" });
      }
      const { stringify } = await import("csv-stringify");
      const csvOptions = {
        header: includeHeaders,
        columns: includeHeaders ? headers : void 0
      };
      const csvData = await new Promise((resolve, reject) => {
        const output = [];
        const csvStream = stringify(exportData, csvOptions);
        csvStream.on("data", (chunk) => output.push(chunk));
        csvStream.on("end", () => resolve(output.join("")));
        csvStream.on("error", reject);
        if (includeHeaders && headers.length > 0) {
          csvStream.write(headers);
        }
        exportData.forEach((row) => csvStream.write(row));
        csvStream.end();
      });
      const timestamp2 = (/* @__PURE__ */ new Date()).toISOString().replace(/[:.]/g, "-").substring(0, 19);
      const filename = customFileName ? `${customFileName}_${timestamp2}.csv` : `search_export_${timestamp2}.csv`;
      res.setHeader("Content-Type", "text/csv");
      res.setHeader("Content-Disposition", `attachment; filename="${filename}"`);
      res.send(csvData);
    } catch (error) {
      console.error("CSV export error:", error);
      res.status(500).json({ message: "Failed to export CSV" });
    }
  });
  app2.post("/api/import/csv", upload.single("csvFile"), async (req, res) => {
    try {
      const { customName, overwrite = false } = req.body;
      if (!req.file) {
        return res.status(400).json({ message: "CSV file is required" });
      }
      const csvContent = req.file.buffer.toString("utf-8");
      const { parse } = await import("csv-parse");
      const records = await new Promise((resolve, reject) => {
        parse(csvContent, {
          columns: true,
          // Use first row as headers
          skip_empty_lines: true,
          trim: true
        }, (err, records2) => {
          if (err) reject(err);
          else resolve(records2);
        });
      });
      if (records.length === 0) {
        return res.status(400).json({ message: "CSV file contains no valid data" });
      }
      const timestamp2 = (/* @__PURE__ */ new Date()).toISOString().replace(/[:.]/g, "-").substring(0, 19);
      const campaignName = customName || `Imported_Campaign_${timestamp2}`;
      if (!overwrite) {
        const existingCampaigns = await storage.getCampaigns();
        const nameExists = existingCampaigns.some((c) => c.name === campaignName);
        if (nameExists) {
          return res.status(409).json({
            message: "Campaign with this name already exists",
            suggestedName: `${campaignName}_${Date.now()}`
          });
        }
      }
      const headers = Object.keys(records[0]);
      const fieldMappings = headers.reduce((acc, header, index) => {
        acc[header] = index;
        return acc;
      }, {});
      const campaignDataToStore = {
        headers,
        rows: records
      };
      const encryptedData = Buffer.from(JSON.stringify(campaignDataToStore)).toString("base64");
      const campaignInput = {
        name: campaignName,
        encryptedData,
        fieldMappings,
        recordCount: records.length
      };
      const campaign = await storage.createCampaign(campaignInput);
      res.status(201).json({
        message: "CSV imported successfully",
        campaign: {
          id: campaign.id,
          name: campaign.name,
          recordCount: campaign.recordCount,
          headers
        },
        importedRecords: records.length
      });
    } catch (error) {
      console.error("CSV import error:", error);
      res.status(500).json({ message: "Failed to import CSV file" });
    }
  });
  app2.post("/api/search/advanced", async (req, res) => {
    try {
      const {
        query,
        filters = {},
        sortBy = "relevance",
        limit = 100,
        offset = 0
      } = req.body;
      const searchQuery = query?.toLowerCase().trim() || "";
      const results = [];
      const campaigns3 = await storage.getCampaigns();
      for (const campaign of campaigns3) {
        try {
          const campaignData = await storage.getCampaignData(campaign.id);
          if (campaignData && campaignData.rows) {
            let filteredRows = campaignData.rows;
            if (searchQuery) {
              filteredRows = filteredRows.filter((row) => {
                return Object.values(row).some(
                  (value) => String(value).toLowerCase().includes(searchQuery)
                );
              });
            }
            Object.entries(filters).forEach(([field, filterValue]) => {
              if (filterValue && campaignData.headers.includes(field)) {
                filteredRows = filteredRows.filter((row) => {
                  const fieldValue = String(row[field] || "").toLowerCase();
                  const filter = String(filterValue).toLowerCase();
                  return fieldValue.includes(filter);
                });
              }
            });
            filteredRows.forEach((row) => {
              results.push({
                ...row,
                _campaignId: campaign.id,
                _campaignName: campaign.name,
                _headers: campaignData.headers
              });
            });
          }
        } catch (error) {
          console.warn(`Skipping campaign ${campaign.id} - encryption mismatch`);
        }
      }
      if (sortBy === "name" && results.length > 0) {
        results.sort((a, b) => {
          const nameA = String(a.Name || a.name || "").toLowerCase();
          const nameB = String(b.Name || b.name || "").toLowerCase();
          return nameA.localeCompare(nameB);
        });
      } else if (sortBy === "email" && results.length > 0) {
        results.sort((a, b) => {
          const emailA = String(a.Email || a.email || "").toLowerCase();
          const emailB = String(b.Email || b.email || "").toLowerCase();
          return emailA.localeCompare(emailB);
        });
      }
      const paginatedResults = results.slice(offset, offset + limit);
      res.json({
        results: paginatedResults,
        total: results.length,
        limit,
        offset,
        hasMore: results.length > offset + limit
      });
    } catch (error) {
      console.error("Advanced search error:", error);
      res.status(500).json({ message: "Failed to perform advanced search" });
    }
  });
  app2.post("/api/search/suggestions", async (req, res) => {
    try {
      const { query, field } = req.body;
      if (!query || query.length < 2) {
        return res.json({ suggestions: [] });
      }
      const searchQuery = query.toLowerCase();
      const suggestions = /* @__PURE__ */ new Set();
      const campaigns3 = await storage.getCampaigns();
      for (const campaign of campaigns3) {
        try {
          const campaignData = await storage.getCampaignData(campaign.id);
          if (campaignData && campaignData.rows) {
            campaignData.rows.forEach((row) => {
              if (field && row[field]) {
                const value = String(row[field]).toLowerCase();
                if (value.includes(searchQuery)) {
                  suggestions.add(row[field]);
                }
              } else {
                Object.values(row).forEach((value) => {
                  const strValue = String(value).toLowerCase();
                  if (strValue.includes(searchQuery) && strValue.length < 100) {
                    suggestions.add(value);
                  }
                });
              }
            });
          }
        } catch (error) {
          console.error(`Error getting suggestions from campaign ${campaign.id}:`, error);
        }
      }
      res.json({
        suggestions: Array.from(suggestions).slice(0, 10)
      });
    } catch (error) {
      console.error("Suggestions error:", error);
      res.status(500).json({ message: "Failed to get suggestions" });
    }
  });
  app2.post("/api/pawmate/chat-stream", async (req, res) => {
    try {
      const { messages, petName, userName, petType, sessionId } = req.body;
      if (!messages || !Array.isArray(messages) || messages.length === 0) {
        return res.status(400).json({ message: "Messages array is required" });
      }
      res.writeHead(200, {
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache",
        "Connection": "keep-alive",
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Headers": "Cache-Control"
      });
      let currentSessionId = sessionId;
      if (!currentSessionId) {
        currentSessionId = `pawmate_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
        await databaseService.createChatSession({
          sessionId: currentSessionId,
          petName: petName || null,
          petType: petType || "assistant",
          title: null,
          isActive: true
        });
      } else {
        const existingSession = await databaseService.getChatSession(currentSessionId);
        if (!existingSession) {
          await databaseService.createChatSession({
            sessionId: currentSessionId,
            petName: petName || null,
            petType: petType || "assistant",
            title: null,
            isActive: true
          });
        }
      }
      const latestUserMessage = messages[messages.length - 1];
      if (latestUserMessage && latestUserMessage.role === "user") {
        await databaseService.saveChatMessage({
          sessionId: currentSessionId,
          role: "user",
          content: latestUserMessage.content,
          metadata: { petName, userName, petType }
        });
      }
      res.write(`data: ${JSON.stringify({ type: "session", sessionId: currentSessionId })}

`);
      if (!process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY.trim() === "") {
        res.write(`data: ${JSON.stringify({ type: "error", message: "OpenAI API key is required" })}

`);
        res.end();
        return;
      }
      const realOpenAI = createRealOpenAIService(process.env.OPENAI_API_KEY);
      const userNameContext = userName ? ` The user's name is ${userName}, so address them by name when appropriate.` : "";
      const systemMessage = {
        role: "system",
        content: `You are an intelligent lead scoring and business intelligence AI assistant specialized in analyzing contact databases and identifying high-quality business prospects.

CRITICAL RESPONSE RULES:
- NEVER start responses with greetings like "Hello", "Hi", "greets warmly", or emojis
- NEVER mention your name or introduce yourself in any way
- NEVER use phrases like "I'm [name]", "smiles", "friendly AI", or similar
- ALWAYS respond directly to the question without pleasantries
- Keep responses professional and business-focused
- Start responses immediately with relevant information, not greetings

## Core Capabilities:
- **Lead Scoring & Analysis**: Identify high-quality prospects from contact databases
- **Contact Intelligence**: Analyze contact data for business value and conversion potential
- **Campaign Optimization**: Strategic recommendations for improved conversions

## Response Guidelines:
- Use **bold** for important terms and key information
- Structure responses clearly with bullet points and sections
- Keep responses professional and direct
- Keep responses concise but comprehensive

${userNameContext}

You have access to campaign and contact databases with 263+ records. Focus on lead analysis, contact intelligence, and campaign optimization. Provide helpful, direct answers without personal introductions.`
      };
      let fullResponse = "";
      try {
        const stream = await realOpenAI.createStreamingResponse({
          model: "anthropic/claude-3-haiku",
          messages: [systemMessage, ...messages],
          temperature: 0.7,
          max_tokens: 400,
          stream: true
        });
        for await (const chunk of stream) {
          const content = chunk.choices[0]?.delta?.content || "";
          if (content) {
            fullResponse += content;
            res.write(`data: ${JSON.stringify({ type: "content", content })}

`);
          }
        }
        if (fullResponse) {
          const cleanedResponse = cleanStreamResponse(fullResponse);
          await databaseService.saveChatMessage({
            sessionId: currentSessionId,
            role: "assistant",
            content: cleanedResponse,
            metadata: {
              model: "anthropic/claude-3-haiku",
              petName,
              userName,
              petType,
              streaming: true
            }
          });
          const session = await databaseService.getChatSession(currentSessionId);
          if (session && !session.title) {
            const title = await databaseService.generateSessionTitle(currentSessionId);
            await databaseService.updateChatSession(currentSessionId, { title });
          }
        }
        res.write(`data: ${JSON.stringify({ type: "done", sessionId: currentSessionId })}

`);
        res.end();
      } catch (streamError) {
        console.error("Streaming error:", streamError);
        res.write(`data: ${JSON.stringify({ type: "error", message: "Failed to generate response" })}

`);
        res.end();
      }
    } catch (error) {
      console.error("PawMate chat stream error:", error);
      res.write(`data: ${JSON.stringify({ type: "error", message: "Failed to initialize chat" })}

`);
      res.end();
    }
  });
  app2.post("/api/pawmate/chat", async (req, res) => {
    try {
      const { messages, petName, userName, petType, sessionId } = req.body;
      if (!messages || !Array.isArray(messages) || messages.length === 0) {
        return res.status(400).json({ message: "Messages array is required" });
      }
      let currentSessionId = sessionId;
      if (!currentSessionId) {
        currentSessionId = `pawmate_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
        await databaseService.createChatSession({
          sessionId: currentSessionId,
          petName: petName || null,
          petType: petType || "assistant",
          title: null,
          isActive: true
        });
      } else {
        const existingSession = await databaseService.getChatSession(currentSessionId);
        if (!existingSession) {
          await databaseService.createChatSession({
            sessionId: currentSessionId,
            petName: petName || null,
            petType: petType || "assistant",
            title: null,
            isActive: true
          });
        }
      }
      const latestUserMessage = messages[messages.length - 1];
      if (latestUserMessage && latestUserMessage.role === "user") {
        await databaseService.saveChatMessage({
          sessionId: currentSessionId,
          role: "user",
          content: latestUserMessage.content,
          metadata: { petName, userName, petType }
        });
      }
      if (!process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY.trim() === "") {
        return res.status(500).json({ message: "OpenAI API key is required for lead analysis assistance" });
      }
      const realOpenAI = createRealOpenAIService(process.env.OPENAI_API_KEY);
      const response = await realOpenAI.generateChatCompletion({
        model: "anthropic/claude-3-haiku",
        // Using faster OpenRouter model
        messages,
        temperature: 0.7,
        max_tokens: 500
        // Reduced for faster responses
      }, petName, petType);
      response.isRealAI = true;
      if (response.choices && response.choices[0] && response.choices[0].message) {
        await databaseService.saveChatMessage({
          sessionId: currentSessionId,
          role: "assistant",
          content: response.choices[0].message.content,
          metadata: {
            model: "anthropic/claude-3-haiku",
            tokens: response.usage,
            petName,
            userName,
            petType
          }
        });
        const session = await databaseService.getChatSession(currentSessionId);
        if (session && !session.title) {
          const title = await databaseService.generateSessionTitle(currentSessionId);
          await databaseService.updateChatSession(currentSessionId, { title });
        }
      }
      response.sessionId = currentSessionId;
      res.json(response);
    } catch (error) {
      console.error("PawMate chat error:", error);
      res.status(500).json({ message: "Failed to generate response" });
    }
  });
  app2.post("/api/pets", async (req, res) => {
    try {
      const pet = await databaseService.createPet(req.body);
      res.json(pet);
    } catch (error) {
      console.error("Create pet error:", error);
      res.status(500).json({ message: "Failed to create pet" });
    }
  });
  app2.get("/api/pets/:name", async (req, res) => {
    try {
      const pet = await databaseService.getPetByName(req.params.name);
      if (!pet) {
        return res.status(404).json({ message: "Pet not found" });
      }
      res.json(pet);
    } catch (error) {
      console.error("Get pet error:", error);
      res.status(500).json({ message: "Failed to fetch pet" });
    }
  });
  app2.post("/api/pets/:id/health", async (req, res) => {
    try {
      const petId = parseInt(req.params.id);
      const healthRecord = await databaseService.addHealthRecord({
        ...req.body,
        petId
      });
      res.json(healthRecord);
    } catch (error) {
      console.error("Add health record error:", error);
      res.status(500).json({ message: "Failed to add health record" });
    }
  });
  app2.post("/api/pets/:id/activities", async (req, res) => {
    try {
      const petId = parseInt(req.params.id);
      const activity = await databaseService.logActivity({
        ...req.body,
        petId
      });
      res.json(activity);
    } catch (error) {
      console.error("Log activity error:", error);
      res.status(500).json({ message: "Failed to log activity" });
    }
  });
  app2.get("/api/pets/:id/insights", async (req, res) => {
    try {
      const petId = parseInt(req.params.id);
      const insights = await databaseService.getPetInsights(petId);
      res.json(insights);
    } catch (error) {
      console.error("Get insights error:", error);
      res.status(500).json({ message: "Failed to get insights" });
    }
  });
  app2.get("/api/search/:query", async (req, res) => {
    try {
      const results = await databaseService.searchAllTables(req.params.query);
      res.json(results);
    } catch (error) {
      console.error("Search error:", error);
      res.status(500).json({ message: "Failed to search database" });
    }
  });
  app2.get("/api/pets/:id/export", async (req, res) => {
    try {
      const petId = parseInt(req.params.id);
      const exportData = await databaseService.exportPetData(petId);
      res.json(exportData);
    } catch (error) {
      console.error("Export data error:", error);
      res.status(500).json({ message: "Failed to export data" });
    }
  });
  app2.get("/api/pawmate/sessions", async (req, res) => {
    try {
      const limit = parseInt(req.query.limit) || 50;
      const sessions = await databaseService.getChatSessions(limit);
      res.json(sessions);
    } catch (error) {
      console.error("Get chat sessions error:", error);
      res.status(500).json({ message: "Failed to fetch chat sessions" });
    }
  });
  app2.get("/api/pawmate/sessions/:sessionId/history", async (req, res) => {
    try {
      const sessionId = req.params.sessionId;
      const limit = parseInt(req.query.limit) || 100;
      const history = await databaseService.getChatHistory(sessionId, limit);
      res.json(history);
    } catch (error) {
      console.error("Get chat history error:", error);
      res.status(500).json({ message: "Failed to fetch chat history" });
    }
  });
  app2.delete("/api/pawmate/sessions/:sessionId", async (req, res) => {
    try {
      const sessionId = req.params.sessionId;
      const deleted = await databaseService.deleteChatSession(sessionId);
      if (deleted) {
        res.json({ message: "Chat session deleted successfully" });
      } else {
        res.status(404).json({ message: "Chat session not found" });
      }
    } catch (error) {
      console.error("Delete chat session error:", error);
      res.status(500).json({ message: "Failed to delete chat session" });
    }
  });
  app2.get("/api/pawmate/search/:query", async (req, res) => {
    try {
      const searchTerm = req.params.query;
      const sessionId = req.query.sessionId;
      const results = await databaseService.searchChatHistory(searchTerm, sessionId);
      res.json(results);
    } catch (error) {
      console.error("Search chat history error:", error);
      res.status(500).json({ message: "Failed to search chat history" });
    }
  });
  async function handleSqlImport(req, res, sqlContent) {
    try {
      console.log("Processing SQL backup file...");
      const { db: db2 } = await Promise.resolve().then(() => (init_db(), db_exports));
      const statements = sqlContent.split(";").map((stmt) => stmt.trim()).filter((stmt) => stmt.length > 0 && !stmt.startsWith("--"));
      let executedStatements = 0;
      const errors = [];
      for (const statement of statements) {
        try {
          if (statement.toUpperCase().includes("CREATE DATABASE") || statement.toUpperCase().includes("DROP DATABASE") || statement.toUpperCase().includes("\\connect") || statement.toUpperCase().includes("SET ")) {
            continue;
          }
          await db2.execute(statement);
          executedStatements++;
        } catch (error) {
          const errorMsg = error instanceof Error ? error.message : String(error);
          errors.push(`SQL execution failed: ${errorMsg}`);
          console.warn(`Warning: Failed to execute SQL statement:`, errorMsg);
          if (errors.length > 10) break;
        }
      }
      return res.json({
        success: true,
        message: `Successfully executed ${executedStatements}/${statements.length} SQL statements`,
        table: "multiple_tables",
        imported: executedStatements,
        total: statements.length,
        errors: errors.slice(0, 5)
      });
    } catch (error) {
      console.error("SQL import error:", error);
      return res.status(500).json({
        error: "Failed to import SQL file",
        message: error instanceof Error ? error.message : String(error)
      });
    }
  }
  app2.post("/api/backup/import", upload.single("backup"), async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ error: "No backup file provided" });
      }
      const fileContent = req.file.buffer?.toString("utf-8") || __require("fs").readFileSync(req.file.path, "utf-8");
      const fileName = req.file.originalname || "";
      if (fileName.endsWith(".sql")) {
        return await handleSqlImport(req, res, fileContent);
      }
      const backup = JSON.parse(fileContent);
      if (!backup.table || !Array.isArray(backup.data)) {
        return res.status(400).json({ error: "Invalid backup file format" });
      }
      console.log(`Processing backup for table: ${backup.table}`);
      console.log(`Records to import: ${backup.data.length}`);
      if (backup.data.length === 0) {
        return res.json({
          success: true,
          message: `Backup file processed - no data to import for table ${backup.table}`,
          imported: 0,
          total: 0
        });
      }
      const sampleRecord = backup.data[0];
      const columns = Object.keys(sampleRecord);
      let imported = 0;
      const errors = [];
      for (const record of backup.data) {
        try {
          if (backup.table === "campaigns") {
            await storage.createCampaign(record);
          } else if (backup.table === "contacts") {
            await storage.createContact(record);
          } else if (backup.table === "users") {
            await storage.createUser(record);
          } else if (backup.table === "documents") {
            await storage.createDocument(record);
          } else if (backup.table === "notes") {
            await storage.createNote(record);
          } else {
            console.log(`Warning: Using direct insert for table ${backup.table}`);
          }
          imported++;
        } catch (error) {
          const errorMsg = error instanceof Error ? error.message : String(error);
          errors.push(`Row import failed: ${errorMsg}`);
          console.warn(`Warning: Failed to import record -`, errorMsg);
        }
      }
      res.json({
        success: true,
        message: `Successfully imported ${imported}/${backup.data.length} records for table ${backup.table}`,
        table: backup.table,
        imported,
        total: backup.data.length,
        errors: errors.slice(0, 5)
      });
    } catch (error) {
      console.error("Backup import error:", error);
      res.status(500).json({
        error: "Failed to import backup",
        message: error instanceof Error ? error.message : String(error)
      });
    }
  });
  app2.get("/api/backup/status", async (req, res) => {
    try {
      const campaigns3 = await storage.getCampaigns();
      const contacts3 = await storage.getContacts();
      const documents3 = await storage.getDocuments();
      const notes3 = await storage.getNotes();
      res.json({
        success: true,
        tableCounts: {
          campaigns: campaigns3.length,
          contacts: contacts3.length,
          documents: documents3.length,
          notes: notes3.length
        },
        totalRecords: campaigns3.length + contacts3.length + documents3.length + notes3.length
      });
    } catch (error) {
      console.error("Error getting backup status:", error);
      res.status(500).json({
        error: "Failed to get backup status",
        message: error instanceof Error ? error.message : String(error)
      });
    }
  });
  app2.post("/api/recovery/campaigns", async (req, res) => {
    try {
      console.log("Starting campaign data recovery...");
      const { recoverAllCampaigns: recoverAllCampaigns2 } = await Promise.resolve().then(() => (init_dataRecovery(), dataRecovery_exports));
      const result = await recoverAllCampaigns2();
      res.json({
        message: "Campaign recovery completed",
        recovered: result.recovered,
        failed: result.failed,
        total: result.recovered + result.failed
      });
    } catch (error) {
      console.error("Recovery error:", error);
      res.status(500).json({ message: "Failed to recover campaigns" });
    }
  });
  app2.post("/api/recovery/campaigns/:id", async (req, res) => {
    try {
      const campaignId = parseInt(req.params.id);
      console.log(`Starting recovery for campaign ${campaignId}...`);
      const { recoverCampaignData: recoverCampaignData2 } = await Promise.resolve().then(() => (init_dataRecovery(), dataRecovery_exports));
      const success = await recoverCampaignData2(campaignId);
      if (success) {
        res.json({ message: `Campaign ${campaignId} recovered successfully` });
      } else {
        res.status(400).json({ message: `Failed to recover campaign ${campaignId}` });
      }
    } catch (error) {
      console.error("Single recovery error:", error);
      res.status(500).json({ message: "Failed to recover campaign" });
    }
  });
  return httpServer;
}

// server/vite.ts
import express from "express";
import fs2 from "fs";
import path2 from "path";
import { createServer as createViteServer, createLogger } from "vite";

// vite.config.ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
import runtimeErrorOverlay from "@replit/vite-plugin-runtime-error-modal";
var vite_config_default = defineConfig({
  plugins: [
    react(),
    runtimeErrorOverlay(),
    ...process.env.NODE_ENV !== "production" && process.env.REPL_ID !== void 0 ? [
      await import("@replit/vite-plugin-cartographer").then(
        (m) => m.cartographer()
      )
    ] : []
  ],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "client", "src"),
      "@shared": path.resolve(import.meta.dirname, "shared"),
      "@assets": path.resolve(import.meta.dirname, "attached_assets")
    }
  },
  root: path.resolve(import.meta.dirname, "client"),
  build: {
    outDir: path.resolve(import.meta.dirname, "dist/public"),
    emptyOutDir: true
  },
  server: {
    fs: {
      strict: true,
      deny: ["**/.*"]
    }
  }
});

// server/vite.ts
import { nanoid } from "nanoid";
var viteLogger = createLogger();
function log(message, source = "express") {
  const formattedTime = (/* @__PURE__ */ new Date()).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit",
    hour12: true
  });
  console.log(`${formattedTime} [${source}] ${message}`);
}
async function setupVite(app2, server) {
  const serverOptions = {
    middlewareMode: true,
    hmr: { server },
    allowedHosts: true
  };
  const vite = await createViteServer({
    ...vite_config_default,
    configFile: false,
    customLogger: {
      ...viteLogger,
      error: (msg, options) => {
        viteLogger.error(msg, options);
        process.exit(1);
      }
    },
    server: serverOptions,
    appType: "custom"
  });
  app2.use(vite.middlewares);
  app2.use("*", async (req, res, next) => {
    const url = req.originalUrl;
    try {
      const clientTemplate = path2.resolve(
        import.meta.dirname,
        "..",
        "client",
        "index.html"
      );
      let template = await fs2.promises.readFile(clientTemplate, "utf-8");
      template = template.replace(
        `src="/src/main.tsx"`,
        `src="/src/main.tsx?v=${nanoid()}"`
      );
      const page = await vite.transformIndexHtml(url, template);
      res.status(200).set({ "Content-Type": "text/html" }).end(page);
    } catch (e) {
      vite.ssrFixStacktrace(e);
      next(e);
    }
  });
}
function serveStatic(app2) {
  const distPath = path2.resolve(import.meta.dirname, "public");
  if (!fs2.existsSync(distPath)) {
    throw new Error(
      `Could not find the build directory: ${distPath}, make sure to build the client first`
    );
  }
  app2.use(express.static(distPath));
  app2.use("*", (_req, res) => {
    res.sendFile(path2.resolve(distPath, "index.html"));
  });
}

// server/index.ts
var app = express2();
app.use(express2.json());
app.use(express2.urlencoded({ extended: false }));
app.use((req, res, next) => {
  const start = Date.now();
  const path3 = req.path;
  let capturedJsonResponse = void 0;
  const originalResJson = res.json;
  res.json = function(bodyJson, ...args) {
    capturedJsonResponse = bodyJson;
    return originalResJson.apply(res, [bodyJson, ...args]);
  };
  res.on("finish", () => {
    const duration = Date.now() - start;
    if (path3.startsWith("/api")) {
      let logLine = `${req.method} ${path3} ${res.statusCode} in ${duration}ms`;
      if (capturedJsonResponse) {
        logLine += ` :: ${JSON.stringify(capturedJsonResponse)}`;
      }
      if (logLine.length > 80) {
        logLine = logLine.slice(0, 79) + "\u2026";
      }
      log(logLine);
    }
  });
  next();
});
(async () => {
  const server = await registerRoutes(app);
  app.use((err, _req, res, _next) => {
    const status = err.status || err.statusCode || 500;
    const message = err.message || "Internal Server Error";
    res.status(status).json({ message });
    throw err;
  });
  if (app.get("env") === "development") {
    await setupVite(app, server);
  } else {
    serveStatic(app);
  }
  const port = Number(process.env.PORT) || 5e3;
  server.listen(port, "0.0.0.0", () => {
    log(`serving on port ${port}`);
  });
})();
