import { mkdir, writeFile } from "node:fs/promises";
import { extname, join } from "node:path";
import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { mediaAssets } from "@/lib/db/schema";
import { getSession } from "@/lib/session";

const ALLOWED_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
  "image/svg+xml",
]);

const MAX_SIZE = 10 * 1024 * 1024; // 10 MB

export async function POST(req: NextRequest) {
  const session = await getSession();
  if (!session?.adminId) {
    return NextResponse.json(
      { ok: false, error: "UNAUTHORIZED" },
      { status: 401 },
    );
  }

  let formData: FormData;
  try {
    formData = await req.formData();
  } catch {
    return NextResponse.json(
      { ok: false, error: "INVALID_FORM" },
      { status: 400 },
    );
  }

  const file = formData.get("file");
  if (!(file instanceof File)) {
    return NextResponse.json({ ok: false, error: "NO_FILE" }, { status: 400 });
  }

  if (!ALLOWED_TYPES.has(file.type)) {
    return NextResponse.json(
      { ok: false, error: "INVALID_TYPE", allowed: [...ALLOWED_TYPES] },
      { status: 400 },
    );
  }

  if (file.size > MAX_SIZE) {
    return NextResponse.json(
      { ok: false, error: "FILE_TOO_LARGE" },
      { status: 400 },
    );
  }

  const altText = String(formData.get("altText") ?? "")
    .trim()
    .slice(0, 300);

  // Build a unique filename
  const ext = extname(file.name).toLowerCase() || ".bin";
  const safeName = file.name
    .replace(/\.[^.]+$/, "")
    .replace(/[^a-z0-9-]/gi, "-")
    .toLowerCase()
    .slice(0, 60);
  const filename = `${Date.now()}-${safeName}${ext}`;
  const storageKey = `/uploads/${filename}`;

  // Write to public/uploads/
  const uploadsDir = join(process.cwd(), "public", "uploads");
  await mkdir(uploadsDir, { recursive: true });
  const buffer = Buffer.from(await file.arrayBuffer());
  await writeFile(join(uploadsDir, filename), buffer);

  const [inserted] = await db
    .insert(mediaAssets)
    .values({
      storageKey,
      altText,
      mimeType: file.type,
      sizeBytes: file.size,
    })
    .$returningId();

  return NextResponse.json(
    { ok: true, id: inserted.id, storageKey },
    { status: 201 },
  );
}
