import { NextResponse } from "next/server";
import { mockDb } from "@/lib/mock-db";
import { z } from "zod";

const assessmentSchema = z.object({
  email: z.string().email().optional().nullable(),
  overallScore: z.number().min(0).max(100),
  riskLevel: z.enum(["low", "medium", "high"]),
  categoryScores: z.record(z.string(), z.number()),
  answers: z.record(z.string(), z.string()),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    // 1. Validate Input
    const validation = assessmentSchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json(
        { message: "Validation Error", errors: validation.error.format() },
        { status: 400 }
      );
    }

    const { email, overallScore, riskLevel, categoryScores, answers } = validation.data;

    // 2. Link to User if email provided in Mock DB
    let userId = null;
    if (email) {
      const user = await mockDb.users.findOne({ email });
      if (user) {
        userId = user.id;
      }
    }

    // 3. Create Mock Assessment
    const assessment = await mockDb.assessments.create({
      userId,
      email: email ?? null,
      overallScore,
      riskLevel,
      categoryScores,
      answers,
    });

    return NextResponse.json(
      { message: "Assessment saved successfully", id: assessment.id },
      { status: 201 }
    );
  } catch (error: any) {
    console.error("Failed to save assessment:", error);
    return NextResponse.json(
      { message: "An internal server error occurred" },
      { status: 500 }
    );
  }
}
