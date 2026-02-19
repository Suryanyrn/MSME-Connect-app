import { prisma } from "./prisma"

export async function createBooking(data: {
  customer_id: string
  service_id: string
  scheduled_date: Date
  location: string
  amount: number
  platform_fee: number
  description?: string
  notes?: string
}) {
  const serviceItem = await prisma.serviceItem.findUnique({
    where: { id: data.service_id },
  })

  if (!serviceItem) throw new Error("Service not found")

  return prisma.booking.create({
    data: {
      ...data,
      total_amount: data.amount + data.platform_fee,
    },
  })
}

export async function getBookingById(id: string) {
  return prisma.booking.findUnique({
    where: { id },
    include: {
      customer: true,
      provider: true,
      service: true,
      payment: true,
    },
  })
}

export async function getCustomerBookings(customerId: string) {
  return prisma.booking.findMany({
    where: { customer_id: customerId },
    include: {
      service: true,
      provider: true,
      payment: true,
    },
    orderBy: { createdAt: "desc" },
  })
}

export async function getProviderBookings(providerId: string) {
  return prisma.booking.findMany({
    where: { provider_id: providerId },
    include: {
      customer: true,
      service: true,
      payment: true,
    },
    orderBy: { createdAt: "desc" },
  })
}

export async function updateBookingStatus(
  bookingId: string,
  status: "PENDING" | "ACCEPTED" | "EN_ROUTE" | "IN_PROGRESS" | "COMPLETED" | "CANCELLED" | "REJECTED"
) {
  return prisma.booking.update({
    where: { id: bookingId },
    data: { status },
  })
}

export async function assignProviderToBooking(bookingId: string, providerId: string) {
  return prisma.booking.update({
    where: { id: bookingId },
    data: {
      provider_id: providerId,
      status: "ACCEPTED",
    },
  })
}

export async function generateOTP() {
  return Math.floor(100000 + Math.random() * 900000).toString()
}

export async function updateBookingOTP(bookingId: string, otp: string) {
  return prisma.booking.update({
    where: { id: bookingId },
    data: { otp },
  })
}

export async function completeBooking(bookingId: string) {
  return prisma.booking.update({
    where: { id: bookingId },
    data: {
      status: "COMPLETED",
      completedAt: new Date(),
    },
  })
}
