import { NextResponse } from "next/server";
import { mockDb } from "@/lib/mock-db";

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    // 1. Fetch all sessions from Mock DB
    const sessions = await mockDb.sessions.find();

    // 2. Format data for the frontend
    const formattedSessions = sessions.map((session: any) => ({
      id: session.id,
      email: session.email,
      role: session.role,
      time: session.loginTime ? new Date(session.loginTime).toLocaleString() : "Unknown",
      status: session.status,
    }));

    return NextResponse.json(
      { sessions: formattedSessions },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("Failed to fetch sessions:", error);
    return NextResponse.json(
      { message: "An internal server error occurred" },
      { status: 500 }
    );
  }
}
