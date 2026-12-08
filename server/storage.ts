import dns from "node:dns";
import { MongoClient, type Collection, type Db, ObjectId } from "mongodb";
import session from "express-session";
import MongoStore from "connect-mongo";
import type { InsertUser, User } from "@shared/schema";

/*
 * Node.js is currently using 127.0.0.1 as its DNS server.
 * That DNS server is refusing Node.js DNS queries.
 *
 * We verified that Google DNS (8.8.8.8) successfully resolves:
 * - google.com
 * - MongoDB Atlas SRV records
 *
 * Set the DNS servers before MongoClient performs the mongodb+srv lookup.
 */
dns.setServers(["8.8.8.8", "1.1.1.1"]);

export type QuestionStatus = "pending" | "answered";

export type AppointmentStatus =
  | "pending"
  | "accepted"
  | "rejected"
  | "rescheduled";

export type LegalQuestion = {
  id: string;
  userId: number;
  userName: string;
  lawyerId: number | null;
  lawyerName: string | null;
  question: string;
  response: string | null;
  status: QuestionStatus;
  createdAt: string;
  answeredAt: string | null;
};

export type Appointment = {
  id: string;
  userId: number;
  userName: string;
  lawyerId: number;
  lawyerName: string;
  date: string;
  time: string;
  notes: string;
  status: AppointmentStatus;
  updatedAt: string;
};

export type UserSettings = Record<string, unknown>;

export type LoginHistoryEntry = {
  userId: number;
  timestamp: string;
  action: "login";
  userAgent: string;
};

export type LawyerProfile = {
  name: string;
  specialization: string;
  expertise: string[];
  experience: number;
  location: string;
  fee: number | null;
  languages: string[];
  availability: string[];
};

export type LawyerListing = LawyerProfile & {
  id: string;
  image: string;
};

type MongoUser = Omit<User, "id"> & {
  _id: ObjectId;
  publicId: number;
  name?: string;
  specialization?: string;
  experience?: number;
  location?: string;
  fee?: number | null;
  image?: string;
  expertise?: string[];
  languages?: string[];
  availability?: string[];
};

type Counter = {
  _id: string;
  value: number;
};

export interface IStorage {
  connect(): Promise<void>;

  getUser(id: number): Promise<User | undefined>;

  getUserByUsername(username: string): Promise<User | undefined>;

  createUser(
    user: InsertUser & Record<string, unknown>,
  ): Promise<User>;

  getLawyers(): Promise<LawyerListing[]>;

  getLawyerProfile(userId: number): Promise<LawyerProfile | undefined>;

  saveLawyerProfile(userId: number, profile: LawyerProfile): Promise<LawyerProfile | undefined>;

  createQuestion(
    input: Omit<
      LegalQuestion,
      "id" | "createdAt" | "response" | "status" | "answeredAt"
    >,
  ): Promise<LegalQuestion>;

  getQuestionsForLawyer(
    lawyerId: number,
  ): Promise<LegalQuestion[]>;

  getQuestionsForUser(
    userId: number,
  ): Promise<LegalQuestion[]>;

  getChatQuestionsForUser(
    userId: number,
  ): Promise<LegalQuestion[]>;

  deleteChatQuestion(
    userId: number,
    questionId: string,
  ): Promise<boolean>;

  answerQuestion(
    id: string,
    lawyerId: number,
    response: string,
  ): Promise<LegalQuestion | undefined>;

  createAppointment(
    input: Omit<
      Appointment,
      "id" | "status" | "updatedAt"
    >,
  ): Promise<Appointment>;

  getAppointmentsForUser(
    userId: number,
  ): Promise<Appointment[]>;

  getAppointmentsForLawyer(
    lawyerId: number,
  ): Promise<Appointment[]>;

  updateAppointment(
    id: string,
    lawyerId: number,
    update: {
      status: AppointmentStatus;
      date?: string;
      time?: string;
    },
  ): Promise<Appointment | undefined>;

  getSettings(
    userId: number,
  ): Promise<UserSettings>;

  saveSettings(
    userId: number,
    settings: UserSettings,
  ): Promise<UserSettings>;

  addLoginHistory(entry: LoginHistoryEntry): Promise<void>;

  getLoginHistory(userId: number): Promise<LoginHistoryEntry[]>;

  sessionStore: session.Store;

  mongoUri: string;
}

export class MongoStorage implements IStorage {
  private client: MongoClient;

  private db!: Db;

  private users!: Collection<MongoUser>;

  private questions!: Collection<LegalQuestion>;

  private appointments!: Collection<Appointment>;

  private settings!: Collection<{
    userId: number;
    values: UserSettings;
    updatedAt?: string;
  }>;

  private loginHistory!: Collection<LoginHistoryEntry>;

  private counters!: Collection<Counter>;

  sessionStore!: session.Store;

  readonly mongoUri: string;

  constructor() {
    this.mongoUri = (process.env.MONGODB_URI || "")
      .trim()
      .replace(/^["']|["']$/g, "");

    if (!this.mongoUri) {
      throw new Error(
        "MONGODB_URI must be configured on the backend.",
      );
    }

    this.client = new MongoClient(this.mongoUri, {
      serverSelectionTimeoutMS: 10000,
      connectTimeoutMS: 10000,
    });
  }

  async connect(): Promise<void> {
    try {
      console.log("Connecting to MongoDB Atlas...");

      await this.client.connect();

      await this.client.db("admin").command({
        ping: 1,
      });

      console.log("MongoDB Atlas connected successfully.");
    } catch (error) {
      const mongoError = error as {
        code?: number | string;
        message?: string;
      };

      const message =
        error instanceof Error
          ? error.message
          : String(error);

      console.error("MongoDB connection error:");
      console.error(message);

      if (
        mongoError.code === 8000 ||
        message.toLowerCase().includes("authentication failed")
      ) {
        throw new Error(
          "MongoDB Atlas authentication failed. Check the database username and password in MONGODB_URI.",
        );
      }

      if (
        message.includes("querySrv") ||
        message.includes("ECONNREFUSED") ||
        message.includes("ENOTFOUND")
      ) {
        throw new Error(
          "MongoDB Atlas DNS/SRV lookup failed. Node.js could not resolve the Atlas SRV record. The application is configured to use Google/Cloudflare DNS.",
        );
      }

      if (
        message.toLowerCase().includes("tls") ||
        message.toLowerCase().includes("ssl")
      ) {
        throw new Error(
          "MongoDB Atlas TLS/SSL connection failed. Check your MongoDB URI and Node.js environment.",
        );
      }

      throw error;
    }

    this.sessionStore = MongoStore.create({
      client: this.client,
      collectionName: "sessions",
    });

    this.db = this.client.db(
      process.env.MONGODB_DB_NAME || "legaleaseAi",
    );

    this.users =
      this.db.collection<MongoUser>("users");

    this.questions =
      this.db.collection<LegalQuestion>("questions");

    this.appointments =
      this.db.collection<Appointment>("appointments");

    this.settings =
      this.db.collection("settings");

    this.loginHistory =
      this.db.collection<LoginHistoryEntry>("login_history");

    this.counters =
      this.db.collection<Counter>("counters");

    await Promise.all([
      this.users.createIndex(
        { username: 1 },
        { unique: true },
      ),

      this.users.createIndex({
        role: 1,
      }),

      this.questions.createIndex({
        lawyerId: 1,
        createdAt: -1,
      }),

      this.questions.createIndex({
        userId: 1,
        lawyerId: 1,
        createdAt: -1,
      }),

      this.appointments.createIndex({
        lawyerId: 1,
        date: 1,
        time: 1,
      }),

      this.settings.createIndex(
        { userId: 1 },
        { unique: true },
      ),

      this.loginHistory.createIndex({ userId: 1, timestamp: -1 }),
    ]);

    console.log(
      `MongoDB database "${process.env.MONGODB_DB_NAME || "legaleaseAi"}" is ready.`,
    );
  }

  private async nextId(name: string): Promise<number> {
    const result =
      await this.counters.findOneAndUpdate(
        { _id: name },
        {
          $inc: {
            value: 1,
          },
        },
        {
          upsert: true,
          returnDocument: "after",
        },
      );

    return (result as unknown as Counter).value;
  }

  private toUser(document: MongoUser): User {
    const {
      _id,
      publicId,
      ...user
    } = document;

    return {
      ...user,
      id: publicId,
    };
  }

  async getUser(
    id: number,
  ): Promise<User | undefined> {
    const user =
      await this.users.findOne({
        publicId: id,
      });

    return user
      ? this.toUser(user)
      : undefined;
  }

  async getUserByUsername(
    username: string,
  ): Promise<User | undefined> {
    const user =
      await this.users.findOne({
        username: username.trim(),
      });

    return user
      ? this.toUser(user)
      : undefined;
  }

  async createUser(
    input: InsertUser & Record<string, unknown>,
  ): Promise<User> {
    const publicId =
      await this.nextId("users");

    const document = {
      ...input,
      _id: new ObjectId(),
      publicId,
      role: input.role || "user",
    } as MongoUser;

    await this.users.insertOne(document);

    return this.toUser(document);
  }

  private toLawyerProfile(lawyer: MongoUser): LawyerProfile {
    const specialization = lawyer.specialization || "General Practice";
    return {
      name: lawyer.name || lawyer.username,
      specialization,
      expertise: lawyer.expertise || [specialization],
      experience: lawyer.experience || 0,
      location: lawyer.location || "India",
      fee: lawyer.fee ?? null,
      languages: lawyer.languages || [],
      availability: lawyer.availability || [],
    };
  }

  async getLawyerProfile(userId: number): Promise<LawyerProfile | undefined> {
    const lawyer = await this.users.findOne({ publicId: userId, role: "lawyer" });
    return lawyer ? this.toLawyerProfile(lawyer) : undefined;
  }

  async saveLawyerProfile(userId: number, profile: LawyerProfile): Promise<LawyerProfile | undefined> {
    const result = await this.users.updateOne(
      { publicId: userId, role: "lawyer" },
      { $set: profile },
    );
    if (result.matchedCount !== 1) return undefined;
    return this.getLawyerProfile(userId);
  }

  async getLawyers(): Promise<LawyerListing[]> {
    const documents =
      await this.users
        .find({
          role: "lawyer",
        })
        .sort({
          username: 1,
        })
        .toArray();

    return documents.map((lawyer) => ({
      id: String(lawyer.publicId),
      ...this.toLawyerProfile(lawyer),
      image: lawyer.image || "",
    }));
  }

  async createQuestion(
    input: Omit<
      LegalQuestion,
      "id" | "createdAt" | "response" | "status" | "answeredAt"
    >,
  ): Promise<LegalQuestion> {
    const question: LegalQuestion = {
      ...input,
      id: new ObjectId().toHexString(),
      response: null,
      status: "pending",
      createdAt: new Date().toISOString(),
      answeredAt: null,
    };

    await this.questions.insertOne(
      question,
    );

    return question;
  }

  async getQuestionsForLawyer(
    lawyerId: number,
  ): Promise<LegalQuestion[]> {
    return this.questions
      .find({
        lawyerId,
      })
      .sort({
        createdAt: -1,
      })
      .toArray();
  }

  async getQuestionsForUser(
    userId: number,
  ): Promise<LegalQuestion[]> {
    return this.questions
      .find({
        userId,
        lawyerId: {
          $ne: null,
        },
      })
      .sort({
        createdAt: -1,
      })
      .toArray();
  }

  async getChatQuestionsForUser(
    userId: number,
  ): Promise<LegalQuestion[]> {
    return this.questions
      .find({
        userId,
        lawyerId: null,
      })
      .sort({
        createdAt: -1,
      })
      .toArray();
  }

  async deleteChatQuestion(
    userId: number,
    questionId: string,
  ): Promise<boolean> {
    const result = await this.questions.deleteOne({
      id: questionId,
      userId,
      lawyerId: null,
    });
    return result.deletedCount === 1;
  }

  async answerQuestion(
    id: string,
    lawyerId: number,
    response: string,
  ): Promise<
    LegalQuestion | undefined
  > {
    const answeredAt =
      new Date().toISOString();

    const result =
      await this.questions.findOneAndUpdate(
        {
          id,
          lawyerId,
        },
        {
          $set: {
            response,
            status: "answered",
            answeredAt,
          },
        },
        {
          returnDocument: "after",
        },
      );

    return (
      (result as unknown as
        | LegalQuestion
        | null) || undefined
    );
  }

  async createAppointment(
    input: Omit<
      Appointment,
      "id" | "status" | "updatedAt"
    >,
  ): Promise<Appointment> {
    const appointment: Appointment = {
      ...input,
      id: new ObjectId().toHexString(),
      status: "pending",
      updatedAt:
        new Date().toISOString(),
    };

    await this.appointments.insertOne(
      appointment,
    );

    return appointment;
  }

  async getAppointmentsForUser(
    userId: number,
  ): Promise<Appointment[]> {
    return this.appointments
      .find({
        userId,
      })
      .sort({
        date: 1,
        time: 1,
      })
      .toArray();
  }

  async getAppointmentsForLawyer(
    lawyerId: number,
  ): Promise<Appointment[]> {
    return this.appointments
      .find({
        lawyerId,
      })
      .sort({
        date: 1,
        time: 1,
      })
      .toArray();
  }

  async updateAppointment(
    id: string,
    lawyerId: number,
    update: {
      status: AppointmentStatus;
      date?: string;
      time?: string;
    },
  ): Promise<
    Appointment | undefined
  > {
    const set: Partial<Appointment> = {
      status: update.status,
      updatedAt:
        new Date().toISOString(),
    };

    if (update.date) {
      set.date = update.date;
    }

    if (update.time) {
      set.time = update.time;
    }

    const result =
      await this.appointments.findOneAndUpdate(
        {
          id,
          lawyerId,
        },
        {
          $set: set,
        },
        {
          returnDocument: "after",
        },
      );

    return (
      (result as unknown as
        | Appointment
        | null) || undefined
    );
  }

  async getSettings(
    userId: number,
  ): Promise<UserSettings> {
    const document =
      await this.settings.findOne({
        userId,
      });

    return document?.values || {};
  }

  async saveSettings(
    userId: number,
    values: UserSettings,
  ): Promise<UserSettings> {
    await this.settings.updateOne(
      {
        userId,
      },
      {
        $set: {
          userId,
          values,
          updatedAt: new Date().toISOString(),
        },
      },
      {
        upsert: true,
      },
    );

    return values;
  }

  async addLoginHistory(entry: LoginHistoryEntry): Promise<void> {
    await this.loginHistory.insertOne(entry);
  }

  async getLoginHistory(userId: number): Promise<LoginHistoryEntry[]> {
    return this.loginHistory
      .find({ userId }, { projection: { _id: 0, userId: 0 } })
      .sort({ timestamp: -1 })
      .limit(50)
      .toArray();
  }
}

export const storage =
  new MongoStorage();