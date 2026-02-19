// Re-export Prisma types for frontend use
export type {
  User,
  Booking,
  Payment,
  ServiceCategory,
  ServiceItem,
  WalletTransaction,
} from "@prisma/client"

export type { BookingStatus, UserRole, PaymentStatus, ExperienceLevel, TransactionType } from "@prisma/client"
