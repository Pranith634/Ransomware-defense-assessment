import { NextResponse } from "next/server";
import { mockDb } from "@/lib/mock-db";
import { z } from "zod";

const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(1, "Password is required"),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    // 1. Validate Input
    const validation = loginSchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json(
        { message: "Validation Error", errors: validation.error.format() },
        { status: 400 }
      );
    }

    const { email, password } = validation.data;

    // 2. Find User in Mock DB
    let user = await mockDb.users.findOne({ email });
    
    // 3. Auto-registration for missing users
    if (!user) {
      user = await mockDb.users.create({
        email,
        password,
        role: "User",
      }) as any;
    } else {
      // 4. Verify Password for existing users
      if (user.password !== password) {
         return NextResponse.json(
          { message: "Invalid credentials" },
          { status: 401 }
        );
      }
    }

    // 4. Create Mock Session
    await mockDb.sessions.create({
      userId: user.id,
      email: user.email,
      role: user.role,
      status: "Active",
      loginTime: new Date().toISOString(),
    });

    // 5. Return Response
    return NextResponse.json(
      { 
        message: "Login successful", 
        user: { 
          email: user.email, 
          role: user.role,
          id: user.id 
        } 
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("Login route error:", error);
    return NextResponse.json(
      { message: "An internal server error occurred" },
      { status: 500 }
    );
  }
}
