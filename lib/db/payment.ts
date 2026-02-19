import { prisma } from "./prisma"

export async function createPayment(data: {
  user_id: string
  booking_id: string
  amount: number
  payment_method: string
}) {
  return prisma.payment.create({
    data: {
      ...data,
      status: "PENDING",
    },
  })
}

export async function updatePaymentStatus(
  paymentId: string,
  status: "PENDING" | "PROCESSING" | "COMPLETED" | "FAILED" | "REFUNDED",
  razorpayData?: {
    razorpay_payment_id?: string
    razorpay_order_id?: string
    razorpay_signature?: string
  }
) {
  return prisma.payment.update({
    where: { id: paymentId },
    data: {
      status,
      ...razorpayData,
    },
  })
}

export async function getPaymentByBookingId(bookingId: string) {
  return prisma.payment.findUnique({
    where: { booking_id: bookingId },
  })
}

export async function getPaymentsByUserId(userId: string) {
  return prisma.payment.findMany({
    where: { user_id: userId },
    include: {
      booking: true,
    },
    orderBy: { createdAt: "desc" },
  })
}
