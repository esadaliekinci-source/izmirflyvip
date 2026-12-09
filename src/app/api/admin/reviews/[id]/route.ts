import { revalidateTag } from "next/cache";
import { prisma } from "@/lib/db";
import { json, requireAdmin } from "@/lib/api";
import { REVIEWS_TAG } from "@/lib/vehicles";
import { reviewStatusSchema } from "@/lib/validation";

export const runtime = "nodejs";

type Ctx = { params: Promise<{ id: string }> };

export async function PATCH(req: Request, { params }: Ctx) {
  const denied = await requireAdmin();
  if (denied) return denied;
  const { id } = await params;
  const parsed = reviewStatusSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return json({ error: "invalid_request" }, 400);
  try {
    await prisma.review.update({ where: { id }, data: { status: parsed.data.status } });
  } catch (error) {
    if ((error as { code?: string })?.code === "P2025") return json({ error: "not_found" }, 404);
    throw error;
  }
  revalidateTag(REVIEWS_TAG);
  return json({ ok: true });
}

export async function DELETE(_req: Request, { params }: Ctx) {
  const denied = await requireAdmin();
  if (denied) return denied;
  const { id } = await params;
  try {
    await prisma.review.delete({ where: { id } });
  } catch (error) {
    if ((error as { code?: string })?.code === "P2025") return json({ error: "not_found" }, 404);
    throw error;
  }
  revalidateTag(REVIEWS_TAG);
  return json({ ok: true });
}
