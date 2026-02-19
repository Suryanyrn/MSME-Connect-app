"use client"

import React, { createContext, useContext, useState, useCallback } from "react"
import type { Language } from "./i18n"

// --- Types ---
export type UserRole = "customer" | "provider" | "admin"
export type BookingStatus = "pending" | "accepted" | "en_route" | "in_progress" | "completed"

export interface User {
  id: string
  role: UserRole
  name: string
  phone: string
  language: Language
  kyc_verified: boolean
  wallet_balance: number
  location: string
  skillSet?: string
  experience?: "beginner" | "intermediate" | "expert"
  kycDocument?: string
  isOnline?: boolean
}

export interface ServiceCategory {
  id: string
  name: string
  icon: string
  items: ServiceItem[]
}

export interface ServiceItem {
  id: string
  name: string
  price: number
  duration: string
}

export interface Booking {
  id: string
  customer_id: string
  provider_id: string | null
  service_category: string
  service_name: string
  status: BookingStatus
  otp: string
  amount: number
  platform_fee: number
  payment_method: string
  date: string
  time: string
  lat_long: { lat: number; lng: number }
  created_at: string
}

// --- Seed Data ---
const SEED_USERS: User[] = [
  {
    id: "c1",
    role: "customer",
    name: "Priya Sharma",
    phone: "9876543210",
    language: "en",
    kyc_verified: true,
    wallet_balance: 2500,
    location: "Indore, MP",
  },
  {
    id: "p1",
    role: "provider",
    name: "Rajesh Kumar",
    phone: "9876543211",
    language: "hi",
    kyc_verified: true,
    wallet_balance: 8500,
    location: "Indore, MP",
    skillSet: "Electrician",
    experience: "expert",
    isOnline: true,
  },
  {
    id: "p2",
    role: "provider",
    name: "Anita Devi",
    phone: "9876543212",
    language: "hi",
    kyc_verified: false,
    wallet_balance: 3200,
    location: "Bhopal, MP",
    skillSet: "Cleaning",
    experience: "intermediate",
    isOnline: false,
  },
  {
    id: "p3",
    role: "provider",
    name: "Suresh Patel",
    phone: "9876543213",
    language: "en",
    kyc_verified: false,
    wallet_balance: 1500,
    location: "Indore, MP",
    skillSet: "Plumbing",
    experience: "beginner",
    kycDocument: "aadhaar_suresh.pdf",
    isOnline: true,
  },
  {
    id: "a1",
    role: "admin",
    name: "Admin User",
    phone: "9999999999",
    language: "en",
    kyc_verified: true,
    wallet_balance: 0,
    location: "HQ",
  },
]

const SEED_SERVICES: ServiceCategory[] = [
  {
    id: "cat1",
    name: "healthcare",
    icon: "Stethoscope",
    items: [
      { id: "s1", name: "generalCheckup", price: 500, duration: "30 min" },
      { id: "s1b", name: "physiotherapy", price: 800, duration: "45 min" },
      { id: "s1c", name: "nursing", price: 1000, duration: "2 hrs" },
    ],
  },
  {
    id: "cat2",
    name: "grooming",
    icon: "Scissors",
    items: [
      { id: "s2", name: "haircut", price: 300, duration: "45 min" },
      { id: "s3", name: "fullBodyMassage", price: 1200, duration: "90 min" },
      { id: "s3b", name: "facialTreatment", price: 600, duration: "45 min" },
      { id: "s3c", name: "manicurePedicure", price: 500, duration: "1 hr" },
    ],
  },
  {
    id: "cat3",
    name: "nutrition",
    icon: "UtensilsCrossed",
    items: [
      { id: "s4", name: "cooking", price: 800, duration: "2 hrs" },
      { id: "s4b", name: "dietConsultation", price: 600, duration: "45 min" },
      { id: "s4c", name: "mealPrep", price: 1200, duration: "3 hrs" },
    ],
  },
  {
    id: "cat4",
    name: "utility",
    icon: "Wrench",
    items: [
      { id: "s5", name: "acRepair", price: 700, duration: "1 hr" },
      { id: "s6", name: "electrician", price: 400, duration: "1 hr" },
      { id: "s7", name: "plumbing", price: 500, duration: "1 hr" },
      { id: "s7b", name: "applianceRepair", price: 600, duration: "1 hr" },
    ],
  },
  {
    id: "cat5",
    name: "cleaning",
    icon: "SprayCan",
    items: [
      { id: "s8", name: "homeCleaning", price: 600, duration: "2 hrs" },
      { id: "s8b", name: "deepCleaning", price: 1500, duration: "4 hrs" },
      { id: "s8c", name: "sofaCleaning", price: 800, duration: "1.5 hrs" },
    ],
  },
  {
    id: "cat6",
    name: "education",
    icon: "GraduationCap",
    items: [
      { id: "s9", name: "mathsTutor", price: 400, duration: "1 hr" },
      { id: "s9b", name: "scienceTutor", price: 400, duration: "1 hr" },
      { id: "s9c", name: "languageTutor", price: 350, duration: "1 hr" },
    ],
  },
  {
    id: "cat7",
    name: "painting",
    icon: "Paintbrush",
    items: [
      { id: "s10", name: "wallPainting", price: 2000, duration: "1 day" },
      { id: "s10b", name: "texturePainting", price: 3500, duration: "1 day" },
      { id: "s10c", name: "waterproofing", price: 2500, duration: "1 day" },
    ],
  },
  {
    id: "cat8",
    name: "carpentry",
    icon: "Hammer",
    items: [
      { id: "s11", name: "furnitureRepair", price: 800, duration: "2 hrs" },
      { id: "s11b", name: "customFurniture", price: 5000, duration: "3 days" },
      { id: "s11c", name: "doorInstallation", price: 1200, duration: "3 hrs" },
    ],
  },
  {
    id: "cat9",
    name: "pestControl",
    icon: "Bug",
    items: [
      { id: "s12", name: "generalPestControl", price: 1000, duration: "2 hrs" },
      { id: "s12b", name: "termiteControl", price: 2500, duration: "4 hrs" },
      { id: "s12c", name: "cockroachControl", price: 800, duration: "1.5 hrs" },
    ],
  },
  {
    id: "cat10",
    name: "fitness",
    icon: "Dumbbell",
    items: [
      { id: "s13", name: "personalTrainer", price: 700, duration: "1 hr" },
      { id: "s13b", name: "yogaInstructor", price: 500, duration: "1 hr" },
      { id: "s13c", name: "zumbaClass", price: 400, duration: "45 min" },
    ],
  },
  {
    id: "cat11",
    name: "photography",
    icon: "Camera",
    items: [
      { id: "s14", name: "eventPhotography", price: 5000, duration: "4 hrs" },
      { id: "s14b", name: "portraitSession", price: 2000, duration: "1.5 hrs" },
      { id: "s14c", name: "productShoot", price: 3000, duration: "2 hrs" },
    ],
  },
  {
    id: "cat12",
    name: "catering",
    icon: "ChefHat",
    items: [
      { id: "s15", name: "partyCatering", price: 8000, duration: "6 hrs" },
      { id: "s15b", name: "tiffinService", price: 3000, duration: "Monthly" },
      { id: "s15c", name: "liveCounter", price: 5000, duration: "4 hrs" },
    ],
  },
  {
    id: "cat13",
    name: "interiorDesign",
    icon: "Palette",
    items: [
      { id: "s16", name: "roomMakeover", price: 10000, duration: "3 days" },
      { id: "s16b", name: "kitchenRemodel", price: 25000, duration: "7 days" },
      { id: "s16c", name: "spaceConsultation", price: 2000, duration: "2 hrs" },
    ],
  },
  {
    id: "cat14",
    name: "gardening",
    icon: "Flower2",
    items: [
      { id: "s17", name: "gardenMaintenance", price: 600, duration: "2 hrs" },
      { id: "s17b", name: "landscaping", price: 5000, duration: "1 day" },
      { id: "s17c", name: "plantCare", price: 400, duration: "1 hr" },
    ],
  },
  {
    id: "cat15",
    name: "itSupport",
    icon: "Monitor",
    items: [
      { id: "s18", name: "laptopRepair", price: 500, duration: "1 hr" },
      { id: "s18b", name: "wifiSetup", price: 400, duration: "45 min" },
      { id: "s18c", name: "dataRecovery", price: 1500, duration: "2 hrs" },
    ],
  },
  {
    id: "cat16",
    name: "automobile",
    icon: "Car",
    items: [
      { id: "s19", name: "carWash", price: 500, duration: "1 hr" },
      { id: "s19b", name: "bikeService", price: 800, duration: "2 hrs" },
      { id: "s19c", name: "dentingPainting", price: 3000, duration: "1 day" },
    ],
  },
  {
    id: "cat17",
    name: "legal",
    icon: "Scale",
    items: [
      { id: "s20", name: "legalConsultation", price: 1500, duration: "1 hr" },
      { id: "s20b", name: "documentDrafting", price: 2000, duration: "2 hrs" },
      { id: "s20c", name: "taxFiling", price: 1000, duration: "1 hr" },
    ],
  },
  {
    id: "cat18",
    name: "eventPlanning",
    icon: "PartyPopper",
    items: [
      { id: "s21", name: "birthdayPlanning", price: 5000, duration: "1 day" },
      { id: "s21b", name: "weddingDecor", price: 25000, duration: "2 days" },
      { id: "s21c", name: "corporateEvent", price: 15000, duration: "1 day" },
    ],
  },
  {
    id: "cat19",
    name: "security",
    icon: "ShieldCheck",
    items: [
      { id: "s22", name: "cctvInstallation", price: 3000, duration: "3 hrs" },
      { id: "s22b", name: "securityGuard", price: 1500, duration: "12 hrs" },
      { id: "s22c", name: "alarmSystem", price: 5000, duration: "4 hrs" },
    ],
  },
  {
    id: "cat20",
    name: "petCare",
    icon: "Dog",
    items: [
      { id: "s23", name: "petGrooming", price: 800, duration: "1.5 hrs" },
      { id: "s23b", name: "dogWalking", price: 300, duration: "1 hr" },
      { id: "s23c", name: "vetVisit", price: 1000, duration: "30 min" },
    ],
  },
  {
    id: "cat21",
    name: "logistics",
    icon: "Truck",
    items: [
      { id: "s24", name: "packers", price: 5000, duration: "1 day" },
      { id: "s24b", name: "courierService", price: 200, duration: "1 hr" },
      { id: "s24c", name: "storageService", price: 2000, duration: "Monthly" },
    ],
  },
  {
    id: "cat22",
    name: "tailoring",
    icon: "Shirt",
    items: [
      { id: "s25", name: "alterations", price: 300, duration: "1 day" },
      { id: "s25b", name: "customStitching", price: 1500, duration: "3 days" },
      { id: "s25c", name: "embroidery", price: 800, duration: "2 days" },
    ],
  },
  {
    id: "cat23",
    name: "financialServices",
    icon: "IndianRupee",
    items: [
      { id: "s26", name: "accounting", price: 2000, duration: "3 hrs" },
      { id: "s26b", name: "gstFiling", price: 1500, duration: "2 hrs" },
      { id: "s26c", name: "investmentAdvice", price: 1000, duration: "1 hr" },
    ],
  },
  {
    id: "cat24",
    name: "wellness",
    icon: "Heart",
    items: [
      { id: "s27", name: "meditation", price: 500, duration: "1 hr" },
      { id: "s27b", name: "aromatherapy", price: 800, duration: "1 hr" },
      { id: "s27c", name: "acupuncture", price: 1200, duration: "45 min" },
    ],
  },
]

// --- Context Type ---
interface DataContextType {
  users: User[]
  services: ServiceCategory[]
  bookings: Booking[]
  currentUser: User | null
  language: Language
  setLanguage: (lang: Language) => void
  login: (phone: string) => boolean
  logout: () => void
  signupCustomer: (data: { name: string; phone: string; location: string }) => void
  signupProvider: (data: {
    name: string
    phone: string
    skillSet: string
    experience: "beginner" | "intermediate" | "expert"
    kycDocument: string
    location: string
  }) => void
  createBooking: (data: {
    service_category: string
    service_name: string
    amount: number
    payment_method: string
    date: string
    time: string
  }) => Booking
  acceptBooking: (bookingId: string) => void
  updateBookingStatus: (bookingId: string, status: BookingStatus) => void
  verifyOtp: (bookingId: string, otp: string) => boolean
  completeBooking: (bookingId: string) => void
  approveKyc: (userId: string) => void
  rejectKyc: (userId: string) => void
  toggleProviderOnline: () => void
  setCurrentUserById: (id: string) => void
}

const DataContext = createContext<DataContextType | undefined>(undefined)

export function DataProvider({ children }: { children: React.ReactNode }) {
  const [users, setUsers] = useState<User[]>(SEED_USERS)
  const [services] = useState<ServiceCategory[]>(SEED_SERVICES)
  const [bookings, setBookings] = useState<Booking[]>([])
  const [currentUser, setCurrentUser] = useState<User | null>(null)
  const [language, setLanguage] = useState<Language>("en")

  const login = useCallback(
    (phone: string) => {
      const user = users.find((u) => u.phone === phone)
      if (user) {
        setCurrentUser(user)
        setLanguage(user.language)
        return true
      }
      return false
    },
    [users]
  )

  const logout = useCallback(() => {
    setCurrentUser(null)
  }, [])

  const signupCustomer = useCallback(
    (data: { name: string; phone: string; location: string }) => {
      const newUser: User = {
        id: `c${Date.now()}`,
        role: "customer",
        name: data.name,
        phone: data.phone,
        language,
        kyc_verified: true,
        wallet_balance: 1000,
        location: data.location,
      }
      setUsers((prev) => [...prev, newUser])
      setCurrentUser(newUser)
    },
    [language]
  )

  const signupProvider = useCallback(
    (data: {
      name: string
      phone: string
      skillSet: string
      experience: "beginner" | "intermediate" | "expert"
      kycDocument: string
      location: string
    }) => {
      const newUser: User = {
        id: `p${Date.now()}`,
        role: "provider",
        name: data.name,
        phone: data.phone,
        language,
        kyc_verified: false,
        wallet_balance: 0,
        location: data.location,
        skillSet: data.skillSet,
        experience: data.experience,
        kycDocument: data.kycDocument,
        isOnline: false,
      }
      setUsers((prev) => [...prev, newUser])
      setCurrentUser(newUser)
    },
    [language]
  )

  const createBooking = useCallback(
    (data: {
      service_category: string
      service_name: string
      amount: number
      payment_method: string
      date: string
      time: string
    }) => {
      const otp = String(Math.floor(1000 + Math.random() * 9000))
      const newBooking: Booking = {
        id: `b${Date.now()}`,
        customer_id: currentUser!.id,
        provider_id: null,
        service_category: data.service_category,
        service_name: data.service_name,
        status: "pending",
        otp,
        amount: data.amount,
        platform_fee: Math.round(data.amount * 0.1),
        payment_method: data.payment_method,
        date: data.date,
        time: data.time,
        lat_long: { lat: 22.7196, lng: 75.8577 },
        created_at: new Date().toISOString(),
      }
      setBookings((prev) => [...prev, newBooking])
      return newBooking
    },
    [currentUser]
  )

  const acceptBooking = useCallback(
    (bookingId: string) => {
      setBookings((prev) =>
        prev.map((b) =>
          b.id === bookingId
            ? { ...b, status: "accepted" as BookingStatus, provider_id: currentUser!.id }
            : b
        )
      )
    },
    [currentUser]
  )

  const updateBookingStatus = useCallback(
    (bookingId: string, status: BookingStatus) => {
      setBookings((prev) =>
        prev.map((b) => (b.id === bookingId ? { ...b, status } : b))
      )
    },
    []
  )

  const verifyOtp = useCallback(
    (bookingId: string, otp: string) => {
      const booking = bookings.find((b) => b.id === bookingId)
      if (booking && booking.otp === otp) {
        setBookings((prev) =>
          prev.map((b) =>
            b.id === bookingId ? { ...b, status: "in_progress" as BookingStatus } : b
          )
        )
        return true
      }
      return false
    },
    [bookings]
  )

  const completeBooking = useCallback(
    (bookingId: string) => {
      setBookings((prev) =>
        prev.map((b) => {
          if (b.id === bookingId) {
            return { ...b, status: "completed" as BookingStatus }
          }
          return b
        })
      )
      const booking = bookings.find((b) => b.id === bookingId)
      if (booking && booking.provider_id) {
        setUsers((prev) =>
          prev.map((u) =>
            u.id === booking.provider_id
              ? { ...u, wallet_balance: u.wallet_balance + booking.amount }
              : u
          )
        )
      }
    },
    [bookings]
  )

  const approveKyc = useCallback((userId: string) => {
    setUsers((prev) =>
      prev.map((u) => (u.id === userId ? { ...u, kyc_verified: true } : u))
    )
  }, [])

  const rejectKyc = useCallback((userId: string) => {
    setUsers((prev) => prev.filter((u) => u.id !== userId))
  }, [])

  const toggleProviderOnline = useCallback(() => {
    if (!currentUser || currentUser.role !== "provider") return
    const updated = { ...currentUser, isOnline: !currentUser.isOnline }
    setCurrentUser(updated)
    setUsers((prev) =>
      prev.map((u) => (u.id === currentUser.id ? updated : u))
    )
  }, [currentUser])

  const setCurrentUserById = useCallback(
    (id: string) => {
      const user = users.find((u) => u.id === id)
      if (user) {
        setCurrentUser(user)
        setLanguage(user.language)
      }
    },
    [users]
  )

  return (
    <DataContext.Provider
      value={{
        users,
        services,
        bookings,
        currentUser,
        language,
        setLanguage,
        login,
        logout,
        signupCustomer,
        signupProvider,
        createBooking,
        acceptBooking,
        updateBookingStatus,
        verifyOtp,
        completeBooking,
        approveKyc,
        rejectKyc,
        toggleProviderOnline,
        setCurrentUserById,
      }}
    >
      {children}
    </DataContext.Provider>
  )
}

export function useData() {
  const context = useContext(DataContext)
  if (!context) throw new Error("useData must be used within DataProvider")
  return context
}
