import { prisma } from "@/lib/db";
import { json } from "@/lib/api";
import { createCustomerSession } from "@/lib/customer";
import { hashPassword } from "@/lib/password";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { registerSchema } from "@/lib/validation";

export const runtime = "nodejs";

export async function POST(req: Request) {
  if (!rateLimit(`register:${clientIp(req)}`, 5, 60 * 60_000)) return json({ error: "rate_limited" }, 429);

  const parsed = registerSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    const weak = parsed.error.issues.some((i) => i.path[0] === "password");
    return json({ error: weak ? "weak_password" : "invalid_request" }, 400);
  }
  if (parsed.data.website) return json({ error: "invalid_request" }, 400);
  const { name, email, password } = parsed.data;

  try {
    const customer = await prisma.customer.create({
      data: { name, email, passwordHash: await hashPassword(password) },
      select: { id: true, name: true, email: true },
    });
    await createCustomerSession(customer.id);
    return json({ customer }, 201);
  } catch (error) {
    if ((error as { code?: string })?.code === "P2002") return json({ error: "email_taken" }, 409);
    console.error("[register]", error);
    return json({ error: "generic" }, 500);
  }
}
