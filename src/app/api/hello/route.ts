import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET() {
  try {
    const greeting = await prisma.greeting.findUnique({ where: { id: 1 } });
    if (!greeting) {
      return NextResponse.json({ message: "Hello world" });
    }
    return NextResponse.json({ message: greeting.message });
  } catch {
    return NextResponse.json({ message: "Hello world", error: "db unavailable" }, { status: 500 });
  }
}
