import { NextResponse } from "next/server"
import { createPrototypeFromZip, listPrototypes } from "@/lib/store"

export const runtime = "nodejs"

export async function GET() {
  const prototypes = await listPrototypes()
  return NextResponse.json({ data: prototypes })
}

export async function POST(request: Request) {
  try {
    const formData = await request.formData()
    const name = `${formData.get("name") ?? ""}`
    const description = `${formData.get("description") ?? ""}`
    const file = formData.get("file")

    if (!(file instanceof File)) {
      return NextResponse.json({ error: "请上传 ZIP 文件" }, { status: 400 })
    }

    const buffer = Buffer.from(await file.arrayBuffer())
    const created = await createPrototypeFromZip({
      name,
      description,
      zipBuffer: buffer,
      zipFileName: file.name,
    })

    return NextResponse.json({ data: created }, { status: 201 })
  } catch (error) {
    const message = error instanceof Error ? error.message : "上传失败"
    const status =
      message.includes("为空") ||
      message.includes("不") ||
      message.includes("非法") ||
      message.includes("过大") ||
      message.includes("未找到")
        ? 400
        : 500

    return NextResponse.json({ error: message }, { status })
  }
}
