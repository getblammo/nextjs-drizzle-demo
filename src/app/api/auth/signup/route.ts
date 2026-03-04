import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { eq } from "drizzle-orm";
import { db, users, ensureDB } from "@/lib/db";

export async function POST(req: Request) {
  await ensureDB();
  const { name, email, password } = await req.json();

  if (!name || !email || !password) {
    return NextResponse.json({ error: "All fields required" }, { status: 400 });
  }

  const existing = await db
    .select()
    .from(users)
    .where(eq(users.email, email))
    .limit(1);

  if (existing.length > 0) {
    return NextResponse.json(
      { error: "Email already registered" },
      { status: 409 }
    );
  }

  const hashed = await bcrypt.hash(password, 10);

  await db.insert(users).values({
    name,
    email,
    password: hashed,
  });

  return NextResponse.json({ ok: true });
}
