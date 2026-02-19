import { NextRequest, NextResponse } from "next/server"
import { getCustomerBookings } from "@/lib/db/booking"

export async function GET(request: NextRequest, { params }: { params: { customerId: string } }) {
  try {
    const bookings = await getCustomerBookings(params.customerId)

    return NextResponse.json(
      {
        bookings,
        count: bookings.length,
      },
      { status: 200 }
    )
  } catch (error) {
    console.error("Error fetching bookings:", error)
    return NextResponse.json(
      { error: "Failed to fetch bookings" },
      { status: 500 }
    )
  }
}
