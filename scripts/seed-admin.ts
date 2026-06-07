import bcrypt from "bcryptjs";
import { drizzle } from "drizzle-orm/mysql2";
import mysql from "mysql2/promise";
import * as schema from "../lib/db/schema";

async function main() {
  const adminEmail = process.env.ADMIN_EMAIL ?? "admin@demo.ch";
  const adminPassword = process.env.ADMIN_PASSWORD ?? "admin123";

  const pool = mysql.createPool({
    host: process.env.DB_HOST ?? "localhost",
    port: Number(process.env.DB_PORT ?? "3306"),
    user: process.env.DB_USER ?? "root",
    password: process.env.DB_PASSWORD || undefined,
    database: process.env.DB_NAME ?? "diag_dev",
  });

  const db = drizzle(pool, { schema, mode: "default" });
  const hash = await bcrypt.hash(adminPassword, 12);

  await db
    .insert(schema.admins)
    .values({ email: adminEmail, passwordHash: hash, role: "admin" })
    .onDuplicateKeyUpdate({ set: { passwordHash: hash } });

  console.log(`✓ Admin upserted: ${adminEmail}`);
  console.log(`  Password:        ${adminPassword}`);
  console.log("  ⚠  Change this password after first login!");

  await pool.end();
}

main().catch(console.error);
