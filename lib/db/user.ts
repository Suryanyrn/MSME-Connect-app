import { prisma } from "./prisma"
import bcryptjs from "bcryptjs"

export async function createUser(data: {
  email: string
  phone: string
  password: string
  name: string
  role?: "CUSTOMER" | "PROVIDER" | "ADMIN"
  language?: string
}) {
  const hashedPassword = await bcryptjs.hash(data.password, 10)

  return prisma.user.create({
    data: {
      ...data,
      password: hashedPassword,
    },
  })
}

export async function getUserByEmail(email: string) {
  return prisma.user.findUnique({
    where: { email },
  })
}

export async function getUserById(id: string) {
  return prisma.user.findUnique({
    where: { id },
  })
}

export async function verifyPassword(password: string, hashedPassword: string) {
  return bcryptjs.compare(password, hashedPassword)
}

export async function updateUserKYC(userId: string, kycDocument: string) {
  return prisma.user.update({
    where: { id: userId },
    data: {
      kyc_verified: true,
      kycDocument,
    },
  })
}

export async function getAvailableProviders(serviceId: string, location: string) {
  return prisma.user.findMany({
    where: {
      role: "PROVIDER",
      isOnline: true,
      location: {
        contains: location,
        mode: "insensitive",
      },
    },
    select: {
      id: true,
      name: true,
      phone: true,
      skillSet: true,
      experience: true,
      location: true,
      wallet_balance: true,
    },
  })
}

export async function updateWalletBalance(userId: string, amount: number) {
  return prisma.user.update({
    where: { id: userId },
    data: {
      wallet_balance: {
        increment: amount,
      },
    },
  })
}

export async function recordWalletTransaction(
  userId: string,
  data: {
    type: "CREDIT" | "DEBIT" | "REFUND" | "EARNING"
    amount: number
    description: string
  }
) {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { wallet_balance: true },
  })

  if (!user) throw new Error("User not found")

  const balanceBefore = user.wallet_balance
  const balanceAfter = balanceBefore + (data.type === "DEBIT" ? -data.amount : data.amount)

  return prisma.walletTransaction.create({
    data: {
      user_id: userId,
      ...data,
      balance_before: balanceBefore,
      balance_after: balanceAfter,
    },
  })
}
