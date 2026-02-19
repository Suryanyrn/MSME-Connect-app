import { NextRequest, NextResponse } from "next/server"
import { getAvailableProviders } from "@/lib/db/user"

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const serviceId = searchParams.get("serviceId")
    const location = searchParams.get("location")

    if (!serviceId || !location) {
      return NextResponse.json(
        { error: "serviceId and location required" },
        { status: 400 }
      )
    }

    const providers = await getAvailableProviders(serviceId, location)

    return NextResponse.json(
      {
        providers,
        count: providers.length,
      },
      { status: 200 }
    )
  } catch (error) {
    console.error("Error fetching providers:", error)
    return NextResponse.json(
      { error: "Failed to fetch providers" },
      { status: 500 }
    )
  }
}
