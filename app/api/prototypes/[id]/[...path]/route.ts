import { NextResponse } from "next/server"
import { readPrototypeFile } from "@/lib/store"

export const runtime = "nodejs"

interface RouteContext {
  params: Promise<{
    id: string
    path?: string[]
  }>
}

function decodePathSegments(segments: string[] = []) {
  return segments.map((segment) => decodeURIComponent(segment)).join("/")
}

export async function GET(_request: Request, context: RouteContext) {
  const { id, path } = await context.params
  const relativePath = decodePathSegments(path)

  const file = await readPrototypeFile(id, relativePath || undefined)

  if (!file) {
    return NextResponse.json({ error: "文件不存在" }, { status: 404 })
  }

  return new NextResponse(file.content, {
    headers: {
      "content-type": file.mimeType,
      "content-length": String(file.size),
      "last-modified": file.lastModified,
      "cache-control": "no-store",
      "x-content-type-options": "nosniff",
    },
  })
}
