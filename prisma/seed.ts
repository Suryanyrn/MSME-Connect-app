import { PrismaClient } from "@prisma/client"
import bcryptjs from "bcryptjs"

const prisma = new PrismaClient()

async function main() {
  console.log("🌱 Seeding database...")

  // Create service categories
  const plumbing = await prisma.serviceCategory.create({
    data: {
      name: "Plumbing",
      icon: "🔧",
    },
  })

  const electrical = await prisma.serviceCategory.create({
    data: {
      name: "Electrical",
      icon: "⚡",
    },
  })

  const cleaning = await prisma.serviceCategory.create({
    data: {
      name: "Cleaning",
      icon: "🧹",
    },
  })

  const carpentry = await prisma.serviceCategory.create({
    data: {
      name: "Carpentry",
      icon: "🪵",
    },
  })

  // Create service items
  await prisma.serviceItem.createMany({
    data: [
      {
        name: "Pipe Repair",
        price: 500,
        duration: "1 hour",
        categoryId: plumbing.id,
      },
      {
        name: "Installation",
        price: 1000,
        duration: "2 hours",
        categoryId: plumbing.id,
      },
      {
        name: "Wiring",
        price: 1500,
        duration: "3 hours",
        categoryId: electrical.id,
      },
      {
        name: "Light Installation",
        price: 500,
        duration: "1 hour",
        categoryId: electrical.id,
      },
      {
        name: "Home Cleaning",
        price: 800,
        duration: "2 hours",
        categoryId: cleaning.id,
      },
      {
        name: "Office Cleaning",
        price: 1500,
        duration: "3 hours",
        categoryId: cleaning.id,
      },
      {
        name: "Furniture Repair",
        price: 600,
        duration: "1.5 hours",
        categoryId: carpentry.id,
      },
      {
        name: "Custom Cabinet",
        price: 5000,
        duration: "1 day",
        categoryId: carpentry.id,
      },
    ],
  })

  // Create sample admin user
  const adminPassword = await bcryptjs.hash("admin123", 10)
  await prisma.user.create({
    data: {
      email: "admin@msmeconnect.com",
      phone: "+919999999999",
      password: adminPassword,
      name: "Admin User",
      role: "ADMIN",
      kyc_verified: true,
      isOnline: true,
    },
  })

  // Create sample provider
  const providerPassword = await bcryptjs.hash("provider123", 10)
  await prisma.user.create({
    data: {
      email: "provider@msmeconnect.com",
      phone: "+918888888888",
      password: providerPassword,
      name: "Rajesh Sharma",
      role: "PROVIDER",
      location: "Mumbai, India",
      skillSet: "Plumbing & Electrical",
      experience: "EXPERT",
      kyc_verified: true,
      wallet_balance: 5000,
      isOnline: true,
    },
  })

  // Create sample customer
  const customerPassword = await bcryptjs.hash("customer123", 10)
  await prisma.user.create({
    data: {
      email: "customer@msmeconnect.com",
      phone: "+917777777777",
      password: customerPassword,
      name: "Priya Gupta",
      role: "CUSTOMER",
      location: "Mumbai, India",
      kyc_verified: true,
      wallet_balance: 10000,
      isOnline: true,
    },
  })

  console.log("✅ Database seeded successfully!")
  console.log("\n📝 Demo Credentials:")
  console.log("Admin: admin@msmeconnect.com / admin123")
  console.log("Provider: provider@msmeconnect.com / provider123")
  console.log("Customer: customer@msmeconnect.com / customer123")
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error("❌ Seeding failed:", e)
    await prisma.$disconnect()
    process.exit(1)
  })
