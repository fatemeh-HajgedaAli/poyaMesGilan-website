import "server-only";

import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";

import { NextResponse } from "next/server";

import { requireAdmin } from "@/lib/auth/require-admin";
import { UnauthorizedError } from "@/lib/auth/errors";

export const runtime = "nodejs";

const MAX_FILE_SIZE = 5 * 1024 * 1024;

const UPLOAD_DIRECTORY = path.join(process.cwd(), "public", "uploads", "news");

function detectImageType(buffer) {
  // JPEG
  if (
    buffer.length >= 3 &&
    buffer[0] === 0xff &&
    buffer[1] === 0xd8 &&
    buffer[2] === 0xff
  ) {
    return "jpg";
  }

  // PNG
  if (
    buffer.length >= 8 &&
    buffer
      .subarray(0, 8)
      .equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))
  ) {
    return "png";
  }

  // WebP
  if (
    buffer.length >= 12 &&
    buffer.toString("ascii", 0, 4) === "RIFF" &&
    buffer.toString("ascii", 8, 12) === "WEBP"
  ) {
    return "webp";
  }

  return null;
}

export async function POST(request) {
  try {
    // Authentication
    await requireAdmin();

    // Read form data
    const formData = await request.formData();
    const file = formData.get("file");

    if (!file || typeof file.arrayBuffer !== "function") {
      return NextResponse.json(
        { error: "فایل تصویر ارسال نشده است." },
        { status: 400 },
      );
    }

    // Validate file size
    if (file.size === 0) {
      return NextResponse.json(
        { error: "فایل انتخاب‌شده خالی است." },
        { status: 400 },
      );
    }

    if (file.size > MAX_FILE_SIZE) {
      return NextResponse.json(
        { error: "حجم تصویر نباید بیشتر از ۵ مگابایت باشد." },
        { status: 413 },
      );
    }

    // Read and inspect actual file content
    const buffer = Buffer.from(await file.arrayBuffer());
    const extension = detectImageType(buffer);

    if (!extension) {
      return NextResponse.json(
        { error: "فرمت فایل معتبر نیست. فقط JPG، PNG و WebP مجاز هستند." },
        { status: 415 },
      );
    }

    // Generate a unique filename
    const filename = `${randomUUID()}.${extension}`;

    // Create directory if it does not exist
    await mkdir(UPLOAD_DIRECTORY, { recursive: true });

    // Save image on server
    const filePath = path.join(UPLOAD_DIRECTORY, filename);

    await writeFile(filePath, buffer, { flag: "wx" });

    // Return public URL
    const imageUrl = `/uploads/news/${filename}`;

    return NextResponse.json(
      {
        success: true,
        message: "تصویر با موفقیت آپلود شد.",
        url: imageUrl,
        filename,
      },
      { status: 201 },
    );
  } catch (error) {
    if (error instanceof UnauthorizedError) {
      return NextResponse.json(
        { error: "برای آپلود تصویر باید وارد حساب مدیریت شوید." },
        { status: 401 },
      );
    }

    console.error("News image upload failed:", error);

    return NextResponse.json(
      { error: "در آپلود تصویر خطایی رخ داد." },
      { status: 500 },
    );
  }
}
