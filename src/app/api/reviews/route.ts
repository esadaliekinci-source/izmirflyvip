import { prisma } from "@/lib/db";
import { json } from "@/lib/api";
import { getCurrentCustomer, publicName } from "@/lib/customer";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { reviewSchema } from "@/lib/validation";

export const runtime = "nodejs";

/** Logged-in customers send a review. It stays hidden until the owner approves it in /admin. */
export async function POST(req: Request) {
  const customer = await getCurrentCustomer();
  if (!customer) return json({ error: "unauthorized" }, 401);
  if (!rateLimit(`review:${customer.id}:${clientIp(req)}`, 3, 60 * 60_000)) return json({ error: "rate_limited" }, 429);

  const parsed = reviewSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return json({ error: "invalid_request" }, 400);
  if (parsed.data.website) return json({ error: "invalid_request" }, 400);

  const waiting = await prisma.review.count({ where: { customerId: customer.id, status: "PENDING" } });
  if (waiting > 0) return json({ error: "has_pending" }, 409);

  await prisma.review.create({
    data: {
      customerId: customer.id,
      authorName: publicName(customer.name),
      rating: parsed.data.rating,
      text: parsed.data.text,
      locale: parsed.data.locale,
    },
  });
  return json({ ok: true }, 201);
}
