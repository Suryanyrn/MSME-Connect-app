import { NextRequest, NextResponse } from "next/server"
import { createBooking, getBookingById, getCustomerBookings, updateBookingStatus } from "@/lib/db/booking"
import { createPayment } from "@/lib/db/payment"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const {
      customer_id,
      service_id,
      scheduled_date,
      location,
      description,
      notes,
    } = body

    // Validate input
    if (!customer_id || !service_id || !scheduled_date || !location) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      )
    }

    // Create booking
    const booking = await createBooking({
      customer_id,
      service_id,
      scheduled_date: new Date(scheduled_date),
      location,
      description,
      notes,
      amount: 1000, // This should come from service pricing
      platform_fee: 100,
    })

    // Create payment record
    await createPayment({
      user_id: customer_id,
      booking_id: booking.id,
      amount: booking.total_amount,
      payment_method: "razorpay",
    })

    return NextResponse.json(
      {
        message: "Booking created successfully",
        booking,
      },
      { status: 201 }
    )
  } catch (error) {
    console.error("Booking creation error:", error)
    return NextResponse.json(
      { error: "Failed to create booking" },
      { status: 500 }
    )
  }
}
