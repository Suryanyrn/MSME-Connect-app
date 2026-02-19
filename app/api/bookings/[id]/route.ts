import { NextRequest, NextResponse } from "next/server"
import { getBookingById, updateBookingStatus, assignProviderToBooking } from "@/lib/db/booking"

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const booking = await getBookingById(params.id)

    if (!booking) {
      return NextResponse.json(
        { error: "Booking not found" },
        { status: 404 }
      )
    }

    return NextResponse.json(booking)
  } catch (error) {
    console.error("Error fetching booking:", error)
    return NextResponse.json(
      { error: "Failed to fetch booking" },
      { status: 500 }
    )
  }
}

export async function PATCH(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const body = await request.json()
    const { status, provider_id } = body

    if (provider_id) {
      const booking = await assignProviderToBooking(params.id, provider_id)
      return NextResponse.json({
        message: "Provider assigned successfully",
        booking,
      })
    }

    if (status) {
      const booking = await updateBookingStatus(params.id, status)
      return NextResponse.json({
        message: "Booking status updated",
        booking,
      })
    }

    return NextResponse.json(
      { error: "No update provided" },
      { status: 400 }
    )
  } catch (error) {
    console.error("Error updating booking:", error)
    return NextResponse.json(
      { error: "Failed to update booking" },
      { status: 500 }
    )
  }
}
