import { NextResponse } from "next/server"
import { deletePrototype } from "@/lib/store"

export const runtime = "nodejs"

interface RouteContext {
  params: Promise<{
    id: string
  }>
}

export async function DELETE(_request: Request, context: RouteContext) {
  const { id } = await context.params
  const deleted = await deletePrototype(id)

  if (!deleted) {
    return NextResponse.json({ error: "原型不存在" }, { status: 404 })
  }

  return NextResponse.json({ ok: true })
}
