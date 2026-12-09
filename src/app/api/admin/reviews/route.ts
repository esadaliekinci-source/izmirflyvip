import { prisma } from "@/lib/db";
import { json, requireAdmin } from "@/lib/api";

export const runtime = "nodejs";

export async function GET() {
  const denied = await requireAdmin();
  if (denied) return denied;
  const rows = await prisma.review.findMany({
    orderBy: [{ createdAt: "desc" }],
    take: 200,
    include: { customer: { select: { email: true } } },
  });
  return json({
    reviews: rows.map((r) => ({
      id: r.id,
      authorName: r.authorName,
      email: r.customer.email,
      rating: r.rating,
      text: r.text,
      locale: r.locale,
      status: r.status,
      createdAt: r.createdAt.toISOString(),
    })),
  });
}
