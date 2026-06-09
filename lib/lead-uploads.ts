import "server-only";
import { randomUUID } from "node:crypto";
import { mkdir, readFile, stat, writeFile } from "node:fs/promises";
import { basename, join, normalize } from "node:path";

const LEAD_UPLOADS_DIR = join(
  process.cwd(),
  "private_uploads",
  "lead-attachments",
);

export const LEAD_UPLOAD_MAX_FILES = 6;
const LEAD_UPLOAD_MAX_SIZE = 8 * 1024 * 1024;

const LEAD_UPLOAD_ALLOWED_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
]);

export type SavedLeadUpload = {
  storageKey: string;
  originalFilename: string;
  mimeType: string;
  sizeBytes: number;
};

function extensionFor(file: File) {
  const fromName = file.name.match(/\.[a-z0-9]+$/i)?.[0]?.toLowerCase();
  if (fromName && [".jpg", ".jpeg", ".png", ".webp"].includes(fromName)) {
    return fromName;
  }

  if (file.type === "image/png") return ".png";
  if (file.type === "image/webp") return ".webp";
  return ".jpg";
}

export function validateLeadUpload(file: File) {
  if (!LEAD_UPLOAD_ALLOWED_TYPES.has(file.type)) {
    return "TYPE";
  }

  if (file.size > LEAD_UPLOAD_MAX_SIZE) {
    return "SIZE";
  }

  return null;
}

export async function saveLeadUpload(file: File): Promise<SavedLeadUpload> {
  await mkdir(LEAD_UPLOADS_DIR, { recursive: true });

  const filename = `${Date.now()}-${randomUUID()}${extensionFor(file)}`;
  const storageKey = `lead-attachments/${filename}`;
  const buffer = Buffer.from(await file.arrayBuffer());

  await writeFile(join(LEAD_UPLOADS_DIR, filename), buffer);

  return {
    storageKey,
    originalFilename: basename(file.name).slice(0, 255) || filename,
    mimeType: file.type,
    sizeBytes: file.size,
  };
}

export async function readLeadUpload(storageKey: string) {
  if (!storageKey.startsWith("lead-attachments/")) {
    throw new Error("Invalid storage key");
  }

  const filename = basename(storageKey);
  const filePath = normalize(join(LEAD_UPLOADS_DIR, filename));

  if (!filePath.startsWith(LEAD_UPLOADS_DIR)) {
    throw new Error("Invalid storage key");
  }

  const [buffer, meta] = await Promise.all([
    readFile(filePath),
    stat(filePath),
  ]);
  return { buffer, size: meta.size };
}
