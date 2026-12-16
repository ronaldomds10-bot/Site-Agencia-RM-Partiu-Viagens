import { readFile } from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

async function serve(head = false) {
  const html = await readFile(
    path.join(process.cwd(), "pacotes-de-viagem.html"),
    "utf-8",
  );
  return new NextResponse(head ? null : html, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}

export async function GET() {
  return serve();
}

export async function HEAD() {
  return serve(true);
}
