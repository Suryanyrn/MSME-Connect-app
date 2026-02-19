import { NextRequest, NextResponse } from "next/server"
import { getUserById, updateUserKYC, getAvailableProviders } from "@/lib/db/user"

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const user = await getUserById(params.id)

    if (!user) {
      return NextResponse.json(
        { error: "User not found" },
        { status: 404 }
      )
    }

    // Remove password from response
    const { password, ...userWithoutPassword } = user
    return NextResponse.json(userWithoutPassword)
  } catch (error) {
    console.error("Error fetching user:", error)
    return NextResponse.json(
      { error: "Failed to fetch user" },
      { status: 500 }
    )
  }
}

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const body = await request.json()
    const { kycDocument } = body

    if (!kycDocument) {
      return NextResponse.json(
        { error: "KYC document required" },
        { status: 400 }
      )
    }

    const user = await updateUserKYC(params.id, kycDocument)
    const { password, ...userWithoutPassword } = user

    return NextResponse.json({
      message: "KYC updated successfully",
      user: userWithoutPassword,
    })
  } catch (error) {
    console.error("Error updating KYC:", error)
    return NextResponse.json(
      { error: "Failed to update KYC" },
      { status: 500 }
    )
  }
}
