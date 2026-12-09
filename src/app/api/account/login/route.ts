import { prisma } from "@/lib/db";
import { json } from "@/lib/api";
import { createCustomerSession } from "@/lib/customer";
import { hashPassword, verifyPassword } from "@/lib/password";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { customerLoginSchema } from "@/lib/validation";

export const runtime = "nodejs";

// Used when the email is unknown, so the response time does not reveal which emails have accounts.
let dummyHash: Promise<string> | null = null;

export async function POST(req: Request) {
  const parsed = customerLoginSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return json({ error: "invalid_request" }, 400);
  const { email, password } = parsed.data;

  if (
    !rateLimit(`clogin-ip:${clientIp(req)}`, 15, 15 * 60_000) ||
    !rateLimit(`clogin-mail:${email}`, 8, 15 * 60_000)
  ) {
    return json({ error: "rate_limited" }, 429);
  }

  try {
    const customer = await prisma.customer.findUnique({ where: { email } });
    dummyHash ??= hashPassword("not-a-real-password");
    const ok = await verifyPassword(password, customer?.passwordHash ?? (await dummyHash));
    if (!customer || !ok) return json({ error: "invalid_credentials" }, 401);
    await createCustomerSession(customer.id);
    return json({ customer: { id: customer.id, name: customer.name, email: customer.email } });
  } catch (error) {
    console.error("[customer login]", error);
    return json({ error: "generic" }, 500);
  }
}
