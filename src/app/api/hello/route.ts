import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET() {
  try {
    const greeting = await prisma.greeting.findUnique({ where: { id: 1 } });
    if (!greeting) {
      return NextResponse.json({ error: "Greeting not found" }, { status: 404 });
    }
    return NextResponse.json({ message: greeting.message });
  } catch {
    return NextResponse.json({ error: "Failed to load greeting from database" }, { status: 500 });
  }
}
