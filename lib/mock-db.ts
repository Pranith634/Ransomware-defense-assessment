/**
 * Mock Database Layer for RansomAware
 * This replaces MongoDB/Mongoose with in-memory storage.
 */

interface User {
  id: string;
  email: string;
  password?: string;
  role: string;
}

interface Assessment {
  id: string;
  userId: string | null;
  email: string | null;
  overallScore: number;
  riskLevel: "low" | "medium" | "high";
  categoryScores: Record<string, number>;
  answers: Record<string, string>;
  createdAt: string;
}

interface Session {
  id: string;
  userId: string;
  email: string;
  role: string;
  status: "Active" | "Ended";
  loginTime: string;
}

// Global state to persist data across requests in development
// Note: This will reset when the server restarts.
declare global {
  var mockDb: {
    users: User[];
    assessments: Assessment[];
    sessions: Session[];
  } | undefined;
}

if (!global.mockDb) {
  global.mockDb = {
    users: [
      // Admin accounts — only these two are authorized for admin access
      {
        id: "1",
        email: "satheeshkumar.ec22@bitsathy.ac.in",
        password: "Satheesh@2024",
        role: "Administrator",
      },
      {
        id: "2",
        email: "pranith.al22@bitsathy.ac.in",
        password: "Pranith@2024",
        role: "Administrator",
      },
    ],
    assessments: [],
    sessions: [],
  };
}

const db = global.mockDb;

export const mockDb = {
  // Users
  users: {
    find: async () => db.users,
    findOne: async (filter: Partial<User>) => 
      db.users.find(u => Object.entries(filter).every(([k, v]) => (u as any)[k] === v)),
    create: async (data: Omit<User, "id">) => {
      const newUser = { id: Date.now().toString(), ...data };
      db.users.push(newUser);
      return newUser;
    },
  },

  // Assessments
  assessments: {
    find: async () => db.assessments,
    create: async (data: Omit<Assessment, "id" | "createdAt">) => {
      const newAssessment = { 
        id: Date.now().toString(), 
        createdAt: new Date().toISOString(), 
        ...data 
      };
      db.assessments.push(newAssessment as Assessment);
      return newAssessment;
    },
  },

  // Sessions
  sessions: {
    find: async () => db.sessions,
    create: async (data: Omit<Session, "id">) => {
      const newSession = { id: Date.now().toString(), ...data };
      db.sessions.push(newSession as Session);
      return newSession;
    },
  },
};
