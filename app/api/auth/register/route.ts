import { NextRequest, NextResponse } from "next/server"
import { createUser, getUserByEmail, verifyPassword } from "@/lib/db/user"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { email, phone, password, name, language, role } = body

    // Validate input
    if (!email || !phone || !password || !name) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      )
    }

    // Check if user exists
    const existingUser = await getUserByEmail(email)
    if (existingUser) {
      return NextResponse.json(
        { error: "Email already registered" },
        { status: 409 }
      )
    }

    // Create user
    const user = await createUser({
      email,
      phone,
      password,
      name,
      language,
      role: role || "CUSTOMER",
    })

    return NextResponse.json(
      {
        message: "User registered successfully",
        user: {
          id: user.id,
          email: user.email,
          name: user.name,
          role: user.role,
        },
      },
      { status: 201 }
    )
  } catch (error) {
    console.error("Registration error:", error)
    return NextResponse.json(
      { error: "Registration failed" },
      { status: 500 }
    )
  }
}
