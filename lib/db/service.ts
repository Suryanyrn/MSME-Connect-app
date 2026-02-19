import { prisma } from "./prisma"

export async function getAllServiceCategories() {
  return prisma.serviceCategory.findMany({
    include: {
      items: true,
    },
  })
}

export async function getServiceCategory(categoryId: string) {
  return prisma.serviceCategory.findUnique({
    where: { id: categoryId },
    include: {
      items: true,
    },
  })
}

export async function createServiceCategory(data: {
  name: string
  icon: string
}) {
  return prisma.serviceCategory.create({
    data,
  })
}

export async function createServiceItem(data: {
  name: string
  price: number
  duration: string
  categoryId: string
}) {
  return prisma.serviceItem.create({
    data,
  })
}
