import { eq } from "drizzle-orm";
import bcrypt from "bcryptjs";
import { db } from "../db";
import { users } from "../db/schema";

export async function registerUser(data: {
  name: string;
  email: string;
  password: string;
}) {
  // Cek apakah email sudah terdaftar
  const existing = await db
    .select()
    .from(users)
    .where(eq(users.email, data.email))
    .limit(1);

  if (existing.length > 0) {
    throw new Error("Email sudah terdaftar");
  }

  // Hash password dengan bcrypt (salt rounds: 10)
  const hashedPassword = await bcrypt.hash(data.password, 10);

  // Simpan user baru ke database
  await db.insert(users).values({
    name: data.name,
    email: data.email,
    password: hashedPassword,
  });

  // Ambil user yang baru dibuat
  const newUser = await db
    .select({
      id: users.id,
      name: users.name,
      email: users.email,
      createdAt: users.createdAt,
    })
    .from(users)
    .where(eq(users.email, data.email))
    .limit(1);

  return newUser[0];
}
